import React from 'react';

const Hero = () => {
  return (
    <section className="relative bg-gray-200 h-96">
      <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-blue-800 opacity-70"></div>
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="text-white max-w-lg">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Summer Trizen Sale</h1>
          <p className="text-xl mb-6">Get up to 50% off on selected items</p>
          <button className="bg-white text-blue-600 font-bold py-2 px-6 rounded-lg hover:bg-gray-100">
            Shop Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;