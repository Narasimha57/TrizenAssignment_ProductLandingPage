import express from 'express';
import Product from '../models/ProductSchema.js';

const router = express.Router();

// GET /products - Return all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;