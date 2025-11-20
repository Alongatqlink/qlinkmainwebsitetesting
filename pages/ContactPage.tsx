import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="bg-qlink-dark text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-4">GET IN TOUCH</h1>
          <p className="text-gray-400">We are here to help you.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-8 rounded shadow-lg text-center">
             <div className="w-12 h-12 bg-red-100 text-qlink-red rounded-full flex items-center justify-center mx-auto mb-4"><Phone /></div>
             <h3 className="font-bold text-lg mb-2">Call Us</h3>
             <p className="text-gray-500 text-sm">+234 800 QLINK NG</p>
             <p className="text-gray-500 text-sm">+234 123 456 7890</p>
          </div>
          <div className="bg-white p-8 rounded shadow-lg text-center">
             <div className="w-12 h-12 bg-red-100 text-qlink-red rounded-full flex items-center justify-center mx-auto mb-4"><Mail /></div>
             <h3 className="font-bold text-lg mb-2">Email Us</h3>
             <p className="text-gray-500 text-sm">sales@qlink.com.ng</p>
             <p className="text-gray-500 text-sm">support@qlink.com.ng</p>
          </div>
          <div className="bg-white p-8 rounded shadow-lg text-center">
             <div className="w-12 h-12 bg-red-100 text-qlink-red rounded-full flex items-center justify-center mx-auto mb-4"><MessageCircle /></div>
             <h3 className="font-bold text-lg mb-2">WhatsApp</h3>
             <p className="text-gray-500 text-sm">Chat with Support</p>
             <button className="mt-3 text-qlink-red font-bold text-sm border border-qlink-red px-4 py-1 rounded hover:bg-qlink-red hover:text-white transition-colors">Start Chat</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           <div>
              <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
              <form className="space-y-4">
                 <input type="text" placeholder="Your Name" className="w-full p-3 bg-gray-50 border border-gray-200 rounded outline-none focus:border-qlink-red" />
                 <input type="email" placeholder="Email Address" className="w-full p-3 bg-gray-50 border border-gray-200 rounded outline-none focus:border-qlink-red" />
                 <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded outline-none focus:border-qlink-red text-gray-500">
                    <option>I want to buy a bike</option>
                    <option>I need spare parts</option>
                    <option>Become a dealer</option>
                    <option>Other inquiry</option>
                 </select>
                 <textarea rows={5} placeholder="Message" className="w-full p-3 bg-gray-50 border border-gray-200 rounded outline-none focus:border-qlink-red"></textarea>
                 <button className="bg-qlink-dark text-white px-8 py-3 rounded font-bold hover:bg-gray-800">SEND MESSAGE</button>
              </form>
           </div>
           <div>
              <h2 className="text-2xl font-bold mb-6">Head Office</h2>
              <div className="bg-gray-200 h-64 w-full rounded mb-4 flex items-center justify-center text-gray-500">
                 {/* Map Placeholder */}
                 <MapPin size={48} className="opacity-50" />
              </div>
              <div className="space-y-2 text-gray-600">
                 <p className="font-bold text-black">QASA / QLINK Nigeria HQ</p>
                 <p>Plot 12, Industrial Avenue, Ilupeju</p>
                 <p>Lagos, Nigeria</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;