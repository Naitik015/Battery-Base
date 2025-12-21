const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

// Get cart items for the logged-in user
router.get("/", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });
    res.json(cart?.items || []);
  } catch (err) {
    res.status(500).json({ message: "Fetch cart failed" });
  }
});

// Add item to cart for the logged-in user
router.post("/", auth, async (req, res) => {
  const userId = req.user.id;
  const { items } = req.body;

  try {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items });
    } else {
      cart.items = items;
    }
    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    console.error("Error saving cart", err);
    res.status(500).json({ message: "Cart save failed" });
  }
});

module.exports = router;
