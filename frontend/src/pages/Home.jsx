import React, { useState, useEffect } from 'react';
import Header from '../components/Header.jsx';
import Hero from '../components/Hero.jsx';
import Filter from '../components/Filter.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import { getProducts } from '../services/api.jsx';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
        setFilteredProducts(data);
        setCategories([...new Set(data.map(p => p.category))]);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = [...products];
    if (searchQuery) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    if (selectedCategory) filtered = filtered.filter(p => p.category === selectedCategory);
    if (priceRange.min) filtered = filtered.filter(p => p.price >= parseFloat(priceRange.min));
    if (priceRange.max) filtered = filtered.filter(p => p.price <= parseFloat(priceRange.max));
    setFilteredProducts(filtered);
  }, [products, searchQuery, selectedCategory, priceRange]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onSearch={setSearchQuery} />
      <Hero />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-6">
          <aside className="w-full md:w-1/4">
            <Filter categories={categories} selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} priceRange={priceRange} onPriceChange={setPriceRange} />
          </aside>
          <main className="w-full md:w-3/4">
            {loading ? <div className="text-center py-8"><p className="text-gray-500 text-lg">Loading...</p></div> : <><h2 className="text-2xl font-bold mb-6">Products</h2><ProductGrid products={filteredProducts} /></>}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Home;