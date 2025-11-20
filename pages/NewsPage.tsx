import React from 'react';
import { NEWS_ITEMS } from '../constants';
import { Calendar } from 'lucide-react';

const NewsPage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-black text-qlink-dark mb-8 border-l-4 border-qlink-red pl-4">NEWS & EVENTS</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {NEWS_ITEMS.map(news => (
             <div key={news.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gray-200">
                   <img src={news.imageUrl} className="w-full h-full object-cover" alt={news.title} />
                </div>
                <div className="p-6">
                   <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-white bg-qlink-red px-2 py-1 rounded uppercase">{news.category}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><Calendar size={10}/> {news.date}</span>
                   </div>
                   <h3 className="text-xl font-bold text-gray-900 mb-3">{news.title}</h3>
                   <p className="text-gray-600 text-sm mb-4">{news.summary}</p>
                   <button className="text-qlink-dark font-bold text-sm hover:text-qlink-red hover:underline">READ MORE</button>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default NewsPage;