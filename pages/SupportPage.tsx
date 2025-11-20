import React, { useState } from 'react';
import { FAQS } from '../constants';
import { ChevronDown, ChevronUp, Shield, CheckCircle, Wrench, AlertCircle } from 'lucide-react';

const SupportPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'warranty' | 'registration' | 'faq'>('warranty');
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    vin: '',
    dealer: '',
    date: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setFormSubmitted(true), 1000);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white shadow-sm py-12 border-b">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-black text-qlink-dark mb-2">CUSTOMER SUPPORT</h1>
          <div className="flex space-x-6 mt-6 overflow-x-auto">
            <button onClick={() => setActiveTab('warranty')} className={`pb-2 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${activeTab === 'warranty' ? 'border-qlink-red text-qlink-red' : 'border-transparent text-gray-500'}`}>AFTER-SALES & WARRANTY</button>
            <button onClick={() => setActiveTab('registration')} className={`pb-2 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${activeTab === 'registration' ? 'border-qlink-red text-qlink-red' : 'border-transparent text-gray-500'}`}>WARRANTY REGISTRATION</button>
            <button onClick={() => setActiveTab('faq')} className={`pb-2 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${activeTab === 'faq' ? 'border-qlink-red text-qlink-red' : 'border-transparent text-gray-500'}`}>FAQ</button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        
        {/* Warranty & Service Content */}
        {activeTab === 'warranty' && (
          <div className="max-w-4xl mx-auto space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><Shield className="text-qlink-red"/> Warranty Policy</h2>
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <p className="text-gray-600 mb-4">QLINK Nigeria is committed to quality. All new motorcycles purchased from authorized dealers come with a Limited Warranty.</p>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li><strong>Duration:</strong> 12 Months or 10,000 KM (whichever comes first).</li>
                  <li><strong>Coverage:</strong> Engine components, Frame structural integrity.</li>
                  <li><strong>Exclusions:</strong> Wear and tear items (tyres, brake pads, clutch plates), aesthetic damage, or damage due to misuse/accidents.</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><Wrench className="text-qlink-red"/> Maintenance Tips</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500">
                   <h3 className="font-bold mb-2">Oil Change</h3>
                   <p className="text-sm text-gray-600">Change engine oil every 1,500km using recommended SAE 20W-50 oil.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500">
                   <h3 className="font-bold mb-2">Chain Lubrication</h3>
                   <p className="text-sm text-gray-600">Clean and lubricate the drive chain every 500km, especially in rainy season.</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Registration Form */}
        {activeTab === 'registration' && (
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
            {!formSubmitted ? (
              <>
                <h2 className="text-2xl font-bold mb-6">Register Your Bike</h2>
                <p className="text-gray-500 text-sm mb-8">Registering your motorcycle ensures valid warranty coverage and helps us recover it in case of theft.</p>
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                      <input required type="text" className="w-full border p-3 rounded focus:border-qlink-red outline-none" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                      <input required type="tel" className="w-full border p-3 rounded focus:border-qlink-red outline-none" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Vehicle Identification Number (VIN)</label>
                    <input required type="text" placeholder="Found on chassis" className="w-full border p-3 rounded focus:border-qlink-red outline-none uppercase" value={formData.vin} onChange={e => setFormData({...formData, vin: e.target.value})} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Purchased From</label>
                      <input required type="text" className="w-full border p-3 rounded focus:border-qlink-red outline-none" value={formData.dealer} onChange={e => setFormData({...formData, dealer: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Purchase Date</label>
                      <input required type="date" className="w-full border p-3 rounded focus:border-qlink-red outline-none" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                    </div>
                  </div>

                  <button type="submit" className="w-full bg-qlink-red text-white font-bold py-4 rounded hover:bg-red-700 transition-colors">SUBMIT REGISTRATION</button>
                </form>
              </>
            ) : (
              <div className="text-center py-12">
                <div className="inline-block p-4 bg-green-100 text-green-600 rounded-full mb-4">
                   <CheckCircle size={48} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Registration Successful!</h3>
                <p className="text-gray-500">Thank you for registering your QLINK motorcycle. A confirmation SMS has been sent to your phone.</p>
                <button onClick={() => setFormSubmitted(false)} className="mt-6 text-qlink-red font-bold underline">Register another bike</button>
              </div>
            )}
          </div>
        )}

        {/* FAQ */}
        {activeTab === 'faq' && (
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <button 
                    onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                    className="w-full flex justify-between items-center p-5 text-left bg-white hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold text-gray-800">{faq.question}</span>
                    {faqOpen === idx ? <ChevronUp size={20} className="text-gray-400"/> : <ChevronDown size={20} className="text-gray-400"/>}
                  </button>
                  {faqOpen === idx && (
                    <div className="p-5 bg-gray-50 text-gray-600 text-sm border-t border-gray-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-12 p-6 bg-blue-50 rounded border border-blue-100 flex gap-4 items-start">
              <AlertCircle className="text-blue-500 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-blue-800">Still have questions?</h4>
                <p className="text-blue-600 text-sm mt-1">Our support team is available on WhatsApp to assist you with specific technical queries.</p>
                <a href="#" className="inline-block mt-3 text-blue-800 font-bold text-sm underline">Chat on WhatsApp</a>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default SupportPage;