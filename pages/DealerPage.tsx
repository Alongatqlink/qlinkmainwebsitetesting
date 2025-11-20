import React, { useState } from 'react';
import { DEALERS } from '../constants';
import { MapPin, Phone, Tool } from 'lucide-react';

const DealerPage: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('');
  
  // Get unique states
  const states = Array.from(new Set(DEALERS.map(d => d.state))).sort();

  const filteredDealers = selectedState 
    ? DEALERS.filter(d => d.state === selectedState)
    : DEALERS;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-black text-qlink-dark mb-4">FIND A DEALER</h1>
          <p className="text-gray-500 max-w-xl mx-auto">Locate your nearest authorized QLINK showroom or service center.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Controls */}
          <div className="w-full md:w-1/3 space-y-6">
             <div className="bg-white p-6 rounded-lg shadow-sm">
                <label className="block text-sm font-bold text-gray-700 mb-2">Select State</label>
                <select 
                  className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-qlink-red outline-none"
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                >
                  <option value="">All States</option>
                  {states.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
             </div>
             
             <div className="bg-qlink-dark text-white p-6 rounded-lg">
                <h3 className="font-bold mb-2 text-qlink-red">Become a Dealer</h3>
                <p className="text-sm text-gray-400 mb-4">Interested in partnering with Nigeria's fastest growing motorcycle brand?</p>
                <button className="w-full bg-white text-qlink-dark py-2 rounded font-bold text-sm hover:bg-gray-200">Apply Now</button>
             </div>
          </div>

          {/* Results List */}
          <div className="w-full md:w-2/3">
             <h2 className="text-xl font-bold mb-6">{filteredDealers.length} Locations Found</h2>
             <div className="space-y-4">
                {filteredDealers.map(dealer => (
                  <div key={dealer.id} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-qlink-red hover:shadow-md transition-shadow">
                     <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-lg text-gray-900">{dealer.name}</h3>
                            <p className="text-gray-600 text-sm mt-1 flex items-center gap-2"><MapPin size={14}/> {dealer.address}</p>
                            <p className="text-gray-600 text-sm mt-1 flex items-center gap-2"><Phone size={14}/> {dealer.phone}</p>
                            
                            <div className="mt-4 flex flex-wrap gap-2">
                               {dealer.services.map(s => (
                                 <span key={s} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded font-medium uppercase">
                                   {s}
                                 </span>
                               ))}
                            </div>
                        </div>
                        <a 
                          href={`https://www.google.com/maps/search/?api=1&query=${dealer.lat},${dealer.lng}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="hidden sm:flex items-center gap-1 text-qlink-red font-bold text-sm hover:underline"
                        >
                          Get Directions <MapPin size={14} />
                        </a>
                     </div>
                  </div>
                ))}
                {filteredDealers.length === 0 && (
                    <div className="bg-white p-8 text-center rounded-lg text-gray-500">
                        No dealers found in this area. Please contact our hotline.
                    </div>
                )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealerPage;