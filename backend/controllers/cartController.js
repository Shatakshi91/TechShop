// cartController.js
const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Product = require('../models/Product');

const parseQuantity = (quantity) => {
  const parsed = Number(quantity);
  return Number.isInteger(parsed) ? parsed : null;
};

const getCart = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('cart.product','name price image stock isActive seller');
  const cart = user.cart.filter(i => i.product && i.product.isActive);
  res.json({ success: true, cart });
});

const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const qty = parseQuantity(quantity);
  if (!qty || qty < 1) {
    return res.status(400).json({ success: false, message: 'Quantity must be at least 1' });
  }

  const product = await Product.findById(productId);
  if (!product || !product.isActive) {
    return res.status(404).json({ success: false, message: 'Product not available' });
  }

  const user = await User.findById(req.user._id);
  const idx  = user.cart.findIndex(i => i.product.toString() === productId);
  const nextQuantity = idx > -1 ? user.cart[idx].quantity + qty : qty;
  if (nextQuantity > product.stock) {
    return res.status(400).json({ success: false, message: `Only ${product.stock} in stock` });
  }

  if (idx > -1) user.cart[idx].quantity = nextQuantity;
  else user.cart.push({ product: productId, quantity: qty });
  await user.save();
  const updated = await User.findById(req.user._id).populate('cart.product','name price image stock isActive');
  res.json({ success: true, message: 'Added to cart', cart: updated.cart });
});

const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const qty = parseQuantity(quantity);
  if (qty === null) {
    return res.status(400).json({ success: false, message: 'Quantity must be a whole number' });
  }

  const user = await User.findById(req.user._id);
  const idx  = user.cart.findIndex(i => i.product.toString() === req.params.productId);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Item not in cart' });
  if (qty <= 0) user.cart.splice(idx, 1);
  else {
    const product = await Product.findById(req.params.productId);
    if (!product || !product.isActive) {
      return res.status(404).json({ success: false, message: 'Product not available' });
    }
    if (qty > product.stock) {
      return res.status(400).json({ success: false, message: `Only ${product.stock} in stock` });
    }
    user.cart[idx].quantity = qty;
  }
  await user.save();
  const updated = await User.findById(req.user._id).populate('cart.product','name price image stock isActive');
  res.json({ success: true, cart: updated.cart });
});

const removeFromCart = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { $pull: { cart: { product: req.params.productId } } });
  const updated = await User.findById(req.user._id).populate('cart.product','name price image stock isActive');
  res.json({ success: true, message: 'Removed', cart: updated.cart });
});

const clearCart = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { $set: { cart: [] } });
  res.json({ success: true, message: 'Cart cleared' });
});

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };
