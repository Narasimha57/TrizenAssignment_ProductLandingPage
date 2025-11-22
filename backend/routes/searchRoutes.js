import express from 'express';
import Product from '../models/ProductSchema.js';

const router = express.Router();

// GET /search?q=term - Return products matching the search term
router.get('/', async (req, res) => {
  try {
    const searchTerm = req.query.q;
    
    if (!searchTerm) {
      return res.status(400).json({ message: 'Search term is required' });
    }
    
    // Case-insensitive partial match
    const products = await Product.find({
      name: { $regex: searchTerm, $options: 'i' }
    }).limit(5);
    
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;