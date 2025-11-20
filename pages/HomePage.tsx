import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Wrench, ThumbsUp, MapPin } from 'lucide-react';
import { PRODUCTS } from '../constants';

const HomePage: React.FC = () => {
  const topSellers = PRODUCTS.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[600px] bg-zinc-900 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
            <img 
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c3d?auto=format&fit=crop&w=1600&q=80" 
                className="w-full h-full object-cover opacity-40"
                alt="Motorcycle on road"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              BUILT FOR <span className="text-qlink-red">NIGERIA</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 font-light">
              Durability, Power, and Reliability. Experience the road like never before with QLINK.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products" className="bg-qlink-red hover:bg-red-700 text-white px-8 py-4 rounded font-bold text-lg text-center transition-transform transform hover:scale-105">
                VIEW MODELS
              </Link>
              <Link to="/dealers" className="bg-white hover:bg-gray-100 text-qlink-dark px-8 py-4 rounded font-bold text-lg text-center flex items-center justify-center gap-2 transition-colors">
                <MapPin size={20} /> FIND A DEALER
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-qlink-dark mb-4 uppercase">Our Lineup</h2>
            <div className="h-1 w-20 bg-qlink-red mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {['200cc Series', '150cc Series', '125cc Series', '110cc Series', 'Tricycles'].map((cat, idx) => (
              <Link to={`/products?cat=${cat}`} key={idx} className="group relative h-48 bg-white shadow-md rounded-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all">
                 <div className="absolute inset-0 bg-gray-100 group-hover:bg-gray-200 transition-colors flex items-center justify-center">
                    {/* Placeholder for category icon/image */}
                    <span className="text-gray-400 font-bold text-5xl opacity-20">{cat.split(' ')[0]}</span>
                 </div>
                 <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <h3 className="text-white font-bold text-lg">{cat}</h3>
                    <p className="text-xs text-gray-300 group-hover:text-white flex items-center gap-1">Explore <ArrowRight size={10} /></p>
                 </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top Sellers */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-black text-qlink-dark mb-2">TOP SELLERS</h2>
              <p className="text-gray-500">The most trusted choices across the nation.</p>
            </div>
            <Link to="/products" className="hidden md:flex items-center gap-2 text-qlink-red font-bold hover:underline">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topSellers.map((product) => (
              <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 group">
                <div className="h-64 overflow-hidden relative">
                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-qlink-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                    Best Seller
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-gray-500 font-semibold mb-1">{product.category}</div>
                  <h3 className="text-xl font-bold text-qlink-dark mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-6 bg-gray-50 p-3 rounded">
                    <div>
                       <span className="block font-bold text-gray-700">Engine</span> {product.specs.displacement}
                    </div>
                    <div>
                       <span className="block font-bold text-gray-700">Tank</span> {product.specs.fuelCapacity}
                    </div>
                  </div>

                  <Link to={`/products/${product.id}`} className="block w-full bg-qlink-dark text-white text-center py-3 rounded font-bold hover:bg-qlink-red transition-colors">
                    VIEW DETAILS
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why QLINK */}
      <section className="py-20 bg-qlink-dark text-white">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-black mb-6">WHY CHOOSE QLINK?</h2>
                    <p className="text-gray-400 mb-8 text-lg">
                        For over a decade, we have powered Nigeria's movement. Our commitment goes beyond selling motorcycles; we provide a partnership for your journey.
                    </p>
                    
                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="bg-red-900/30 p-3 rounded h-fit text-qlink-red"><ShieldCheck size={24} /></div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">Unmatched Durability</h4>
                                <p className="text-gray-400 text-sm">Reinforced chassis and suspension systems designed specifically for Nigerian road conditions.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-red-900/30 p-3 rounded h-fit text-qlink-red"><Wrench size={24} /></div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">Easy Maintenance</h4>
                                <p className="text-gray-400 text-sm">Simple engineering means local mechanics can service your bike easily. Parts are available nationwide.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-red-900/30 p-3 rounded h-fit text-qlink-red"><ThumbsUp size={24} /></div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">Fuel Efficiency</h4>
                                <p className="text-gray-400 text-sm">Our engines are tuned to squeeze every kilometer out of every liter, saving you money daily.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="relative h-96 rounded-2xl overflow-hidden border-4 border-gray-800">
                    <img src="https://images.unsplash.com/photo-1625043484555-47841a752840?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="Mechanic working" />
                </div>
            </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-qlink-red py-16">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6">READY TO RIDE?</h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">Find your nearest authorized dealer today and schedule a test drive.</p>
            <Link to="/dealers" className="inline-block bg-white text-qlink-red px-10 py-4 rounded font-black text-lg hover:bg-gray-100 shadow-lg transition-colors">
                LOCATE DEALER
            </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;