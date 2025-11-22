import React, { useState, useEffect, useRef } from 'react';
import { searchProducts } from '../services/api.jsx';
import { Menu, X } from 'lucide-react';

const Header = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef(null);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (!value.trim()) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const results = await searchProducts(value);
        setSuggestions(results);
        setShowSuggestions(true);
      } catch (error) {
        console.error(error);
      }
    }, 300);

    return () => clearTimeout(timer);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    onSearch(searchTerm);
  };

  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="bg-white text-black shadow-md">
      <div className="container mx-auto px-4 py-4">
        
        {/* Wrapper Flex — switches layout based on screen size */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          
          {/* Row 1: Title + Mobile Menu Button */}
          <div className="flex justify-between items-center order-1">
            <h1 className="text-2xl font-bold">Trizen Bazaaar</h1>
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {/* Search Bar (Mobile: moved below, Desktop: centered inline) */}
          <div 
            className="relative order-3 md:order-2 w-full md:max-w-md mx-auto"
            ref={searchRef}
          >
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={handleInputChange}
                className="border w-full px-4 py-2 rounded-lg text-gray-800 focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </form>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute z-50 bg-white shadow-lg rounded-lg w-full mt-1">
                <ul>
                  {suggestions.map((s) => (
                    <li
                      key={s.id}
                      onClick={() => { setSearchTerm(s.name); setShowSuggestions(false); onSearch(s.name); }}
                      className="px-4 py-2 hover:bg-gray-200 cursor-pointer transition"
                    >
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Desktop Only Buttons */}
          <div className="hidden md:flex items-center gap-6 order-3">
            <button className="hover:text-blue-500 transition font-medium">Account</button>
            <button className="hover:text-blue-500 transition font-medium">Cart</button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="mt-4 flex flex-col text-center gap-3 md:hidden">
            <button className="py-2 hover:bg-gray-100">Account</button>
            <button className="py-2 hover:bg-gray-100">Cart</button>
          </div>
        )}

      </div>
    </header>
  );
};

export default Header;
