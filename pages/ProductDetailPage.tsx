import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { CheckCircle, Download, MapPin, ChevronRight } from 'lucide-react';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs'>('overview');

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col">
        <h1 className="text-4xl font-bold text-gray-300 mb-4">Product Not Found</h1>
        <Link to="/products" className="text-qlink-red hover:underline">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-100 py-3">
        <div className="container mx-auto px-4 text-xs text-gray-500 flex items-center gap-2">
          <Link to="/" className="hover:text-qlink-red">Home</Link> <ChevronRight size={12} />
          <Link to="/products" className="hover:text-qlink-red">Products</Link> <ChevronRight size={12} />
          <span className="font-bold text-gray-800">{product.name}</span>
        </div>
      </div>

      {/* Top Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery Placeholder */}
          <div className="space-y-4">
            <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {/* Creating placeholders for gallery thumbnails including main image */}
              {[product.imageUrl, ...(product.gallery || [])].slice(0,4).map((img, idx) => (
                 <div key={idx} className="aspect-square rounded border cursor-pointer hover:border-qlink-red overflow-hidden">
                    <img src={img} className="w-full h-full object-cover" alt="" />
                 </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-qlink-dark mb-2">{product.name}</h1>
            <p className="text-xl text-qlink-red font-medium mb-6">{product.tagline}</p>
            
            <p className="text-gray-600 leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
               <div className="bg-gray-50 p-4 rounded border border-gray-100">
                  <span className="block text-gray-400 text-xs uppercase font-bold">Engine</span>
                  <span className="block text-xl font-bold text-gray-800">{product.specs.displacement}</span>
               </div>
               <div className="bg-gray-50 p-4 rounded border border-gray-100">
                  <span className="block text-gray-400 text-xs uppercase font-bold">Fuel Tank</span>
                  <span className="block text-xl font-bold text-gray-800">{product.specs.fuelCapacity}</span>
               </div>
            </div>

            <div className="mb-8">
              <h4 className="font-bold text-gray-800 mb-3">Available Colors</h4>
              <div className="flex space-x-3">
                {product.colors.map((color, idx) => (
                  <div key={idx} className="w-8 h-8 rounded-full border-2 border-gray-200 shadow-sm cursor-pointer hover:scale-110 transition-transform" style={{ backgroundColor: color }}></div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/dealers" className="flex-1 bg-qlink-red text-white text-center py-3 rounded font-bold hover:bg-red-700 transition-colors flex items-center justify-center gap-2">
                 <MapPin size={18} /> FIND A DEALER
              </Link>
              <button className="flex-1 border-2 border-gray-800 text-gray-800 text-center py-3 rounded font-bold hover:bg-gray-800 hover:text-white transition-colors flex items-center justify-center gap-2">
                 <Download size={18} /> DOWNLOAD BROCHURE
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="border-t border-gray-200 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8 border-b border-gray-200">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`py-4 font-bold text-sm uppercase tracking-wide border-b-2 transition-colors ${activeTab === 'overview' ? 'border-qlink-red text-qlink-red' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
            >
              Overview & Features
            </button>
            <button 
              onClick={() => setActiveTab('specs')}
              className={`py-4 font-bold text-sm uppercase tracking-wide border-b-2 transition-colors ${activeTab === 'specs' ? 'border-qlink-red text-qlink-red' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
            >
              Technical Specifications
            </button>
          </div>

          <div className="py-12">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                 <div>
                    <h3 className="text-2xl font-bold mb-6">Key Features</h3>
                    <ul className="space-y-4">
                      {product.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="text-qlink-red mt-1 flex-shrink-0" size={20} />
                          <span className="text-gray-700 text-lg">{feat}</span>
                        </li>
                      ))}
                    </ul>
                 </div>
                 <div className="bg-gray-50 p-8 rounded-lg">
                    <h3 className="text-lg font-bold mb-4">Warranty Information</h3>
                    <p className="text-gray-600 mb-4">This model comes with QLINK's standard 12-month / 10,000km engine warranty.</p>
                    <Link to="/support" className="text-qlink-red font-bold text-sm underline">Read full warranty terms</Link>
                 </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="max-w-3xl">
                <h3 className="text-2xl font-bold mb-8">Full Specifications</h3>
                <div className="grid grid-cols-1 divide-y divide-gray-100 border border-gray-100 rounded-lg overflow-hidden">
                   {Object.entries(product.specs).map(([key, value]) => (
                     <div key={key} className="grid grid-cols-2 p-4 bg-white hover:bg-gray-50">
                        <span className="text-gray-500 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <span className="text-gray-900 font-bold text-right md:text-left">{value}</span>
                     </div>
                   ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;