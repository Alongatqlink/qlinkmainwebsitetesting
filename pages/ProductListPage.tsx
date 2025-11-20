import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { ProductCategory } from '../types';
import { Filter } from 'lucide-react';

const ProductListPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('cat');
  const [activeCategory, setActiveCategory] = useState<string>(categoryParam || 'All');

  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam);
    }
  }, [categoryParam]);

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setSearchParams(cat === 'All' ? {} : { cat });
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-black text-qlink-dark mb-4">OUR MOTORCYCLES</h1>
          <p className="text-gray-500 max-w-2xl">Discover the perfect ride for your needs. From agile city commuters to heavy-duty rugged machines.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filter */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24">
            <div className="flex items-center gap-2 mb-4 text-gray-800 font-bold pb-2 border-b">
              <Filter size={18} /> Filter Category
            </div>
            <div className="space-y-2">
              <button 
                onClick={() => handleCategoryChange('All')}
                className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${activeCategory === 'All' ? 'bg-qlink-red text-white font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                All Models
              </button>
              {Object.values(ProductCategory).map((cat) => (
                <button 
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${activeCategory === cat ? 'bg-qlink-red text-white font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="flex-grow">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Link to={`/products/${product.id}`} key={product.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 flex flex-col">
                <div className="aspect-[4/3] bg-gray-200 relative overflow-hidden">
                   <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5 flex-grow flex flex-col">
                  <div className="text-xs font-bold text-qlink-red uppercase mb-1">{product.category}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-4 flex-grow">{product.tagline}</p>
                  <div className="border-t pt-4 mt-auto flex justify-between items-center">
                     <span className="text-xs font-semibold bg-gray-100 px-2 py-1 rounded text-gray-600">{product.specs.displacement}</span>
                     <span className="text-sm font-bold text-qlink-dark group-hover:text-qlink-red">Learn More &rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {filteredProducts.length === 0 && (
             <div className="text-center py-20">
                <p className="text-gray-400">No products found in this category.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductListPage;