const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const Order   = require('../models/Order');

const getDashboard = asyncHandler(async (req, res) => {
  const sellerId = req.user._id;
  const [products, orders] = await Promise.all([
    Product.find({ seller: sellerId, isActive: true }),
    Order.find({ 'items.seller': sellerId }).populate('buyer','name email'),
  ]);

  const revenue = orders.reduce((sum, o) => {
    const s = o.items.filter(i => i.seller?.toString() === sellerId.toString());
    return sum + s.reduce((a, i) => a + i.price * i.quantity, 0);
  }, 0);

  const sixMonthsAgo = new Date(); sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  const monthlyRevenue = {};
  orders.filter(o => o.createdAt >= sixMonthsAgo).forEach(o => {
    const month = o.createdAt.toLocaleString('default', { month: 'short', year: '2-digit' });
    const t = o.items.filter(i => i.seller?.toString() === sellerId.toString()).reduce((a,i)=>a+i.price*i.quantity,0);
    monthlyRevenue[month] = (monthlyRevenue[month] || 0) + t;
  });

  const catDist = products.reduce((acc, p) => { acc[p.category] = (acc[p.category]||0)+1; return acc; }, {});
  const lowStock = products.filter(p => p.stock <= 5);
  const recentOrders = orders.sort((a,b) => b.createdAt - a.createdAt).slice(0,10);

  res.json({
    success: true,
    stats: { revenue, totalOrders: orders.length, totalProducts: products.length, lowStockCount: lowStock.length },
    recentOrders, lowStockProducts: lowStock, monthlyRevenue, categoryDistribution: catDist,
  });
});

const getSellerProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ seller: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, products });
});

module.exports = { getDashboard, getSellerProducts };
