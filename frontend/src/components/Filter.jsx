import React from 'react';

const Filter = ({ categories, selectedCategory, onCategoryChange, priceRange, onPriceChange }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6">
      <h3 className="text-lg font-semibold mb-4">Filters</h3>
      <div className="mb-6">
        <h4 className="font-medium mb-2">Category</h4>
        <select className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value={selectedCategory} onChange={(e) => onCategoryChange(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((category) => <option key={category} value={category}>{category}</option>)}
        </select>
      </div>
      <div>
        <h4 className="font-medium mb-2">Price Range</h4>
        <div className="flex items-center space-x-2">
          <input type="number" className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Min" value={priceRange.min} onChange={(e) => onPriceChange({ ...priceRange, min: e.target.value })} />
          <span>-</span>
          <input type="number" className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Max" value={priceRange.max} onChange={(e) => onPriceChange({ ...priceRange, max: e.target.value })} />
        </div>
      </div>
    </div>
  );
};

export default Filter;