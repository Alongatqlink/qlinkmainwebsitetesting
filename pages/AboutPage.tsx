import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div>
      <div className="bg-zinc-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6">ABOUT QLINK</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">Powering Nigeria's ambitions through reliable, affordable, and durable transportation solutions.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
           <div>
             <h2 className="text-3xl font-bold text-qlink-dark mb-6">Our Story</h2>
             <p className="text-gray-600 leading-relaxed mb-4">
               QLINK Motors has established itself as a household name in the Nigerian motorcycle industry. As a subsidiary of the QASA Group, our heritage is built on a simple promise: <strong>Quality that lasts.</strong>
             </p>
             <p className="text-gray-600 leading-relaxed">
               Understanding the unique terrain and demands of the Nigerian market, we don't just import motorcycles; we engineer solutions. From the bustling streets of Lagos to the rugged paths of the north, QLINK bikes are designed to withstand the toughest conditions while providing comfort and fuel efficiency.
             </p>
           </div>
           <div className="h-80 bg-gray-200 rounded-lg overflow-hidden">
             <img src="https://images.unsplash.com/photo-1572508589584-94d778209055?auto=format&fit=crop&w=800&q=80" alt="Factory or Office" className="w-full h-full object-cover" />
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="p-8 bg-gray-50 rounded-lg border-t-4 border-qlink-red text-center">
               <h3 className="text-xl font-bold mb-4">Quality</h3>
               <p className="text-gray-600 text-sm">Every component undergoes rigorous testing to ensure it meets international safety and durability standards.</p>
            </div>
            <div className="p-8 bg-gray-50 rounded-lg border-t-4 border-qlink-dark text-center">
               <h3 className="text-xl font-bold mb-4">Innovation</h3>
               <p className="text-gray-600 text-sm">Continuously improving our engines for better fuel economy and lower emissions without sacrificing power.</p>
            </div>
            <div className="p-8 bg-gray-50 rounded-lg border-t-4 border-qlink-red text-center">
               <h3 className="text-xl font-bold mb-4">Dependability</h3>
               <p className="text-gray-600 text-sm">With a vast network of spare parts and trained mechanics, a QLINK rider is never stranded.</p>
            </div>
        </div>

        <div className="bg-gray-900 text-white rounded-2xl p-12 text-center">
           <h2 className="text-3xl font-bold mb-6">Join the QLINK Family</h2>
           <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Whether you are a business owner looking for a fleet, or an individual seeking daily transport, we have the right machine for you.</p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;