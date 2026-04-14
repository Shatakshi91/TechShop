// wishlistRoutes.js
const express = require('express');
const r = express.Router();
const { getWishlist, toggleWishlist } = require('../controllers/wishlistController');
const { protect, buyerOnly } = require('../middleware/auth');
r.get('/', protect, buyerOnly, getWishlist);
r.post('/toggle', protect, buyerOnly, toggleWishlist);
module.exports = r;
