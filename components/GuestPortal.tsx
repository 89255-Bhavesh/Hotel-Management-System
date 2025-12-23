
import React, { useState } from 'react';
import { Search, Calendar, MapPin, Star, Sparkles, Send, Bot } from 'lucide-react';
import { MOCK_ROOMS } from '../constants';
import { getConciergeResponse } from '../services/geminiService';

const GuestPortal: React.FC = () => {
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleAiChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    
    setIsAiLoading(true);
    const context = { roomType: 'Deluxe Suite', checkOut: '2024-06-05' };
    const response = await getConciergeResponse(aiQuery, context);
    setAiResponse(response);
    setAiQuery('');
    setIsAiLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      {/* Hero Search */}
      <section className="relative h-[400px] rounded-3xl overflow-hidden flex items-center justify-center text-center">
        <img 
          src="https://picsum.photos/seed/hotelhero/1600/800" 
          className="absolute inset-0 w-full h-full object-cover brightness-50"
          alt="Hotel Lobby"
        />
        <div className="relative z-10 text-white space-y-6 max-w-2xl px-6">
          <h2 className="text-4xl md:text-5xl font-bold">Discover Luxury Redefined</h2>
          <p className="text-lg text-slate-200">Book your escape to paradise at GrandHorizon Resort & Spa</p>
          
          <div className="bg-white p-4 rounded-2xl shadow-xl grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <div className="flex flex-col text-left px-4 border-r border-slate-100">
              <label className="text-xs text-slate-500 font-semibold uppercase">Destination</label>
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <MapPin size={16} /> Maldives
              </div>
            </div>
            <div className="flex flex-col text-left px-4 border-r border-slate-100">
              <label className="text-xs text-slate-500 font-semibold uppercase">Check In</label>
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <Calendar size={16} /> May 25, 2024
              </div>
            </div>
            <div className="flex flex-col text-left px-4 border-r border-slate-100">
              <label className="text-xs text-slate-500 font-semibold uppercase">Guests</label>
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                2 Adults, 1 Child
              </div>
            </div>
            <button className="bg-indigo-600 text-white h-full rounded-xl flex items-center justify-center gap-2 font-semibold hover:bg-indigo-700 transition-colors py-3 md:py-0">
              <Search size={20} /> Search
            </button>
          </div>
        </div>
      </section>

      {/* Room Categories */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-3xl font-bold">Featured Accommodations</h3>
            <p className="text-slate-500 mt-2">Explore our hand-picked rooms for your perfect stay</p>
          </div>
          <button className="text-indigo-600 font-semibold hover:underline">View All Rooms</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_ROOMS.slice(0, 3).map((room) => (
            <div key={room.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden group hover:shadow-lg transition-all duration-300">
              <div className="relative h-64">
                <img src={room.imageUrl} alt={room.type} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-indigo-600 uppercase">
                  {room.type}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-bold">Room {room.number}</h4>
                  <div className="flex items-center text-amber-500 gap-1 text-sm font-semibold">
                    <Star size={16} fill="currentColor" /> 4.9
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {room.amenities.map(a => (
                    <span key={a} className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-md">{a}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-slate-900">${room.price}</span>
                    <span className="text-slate-500 text-sm"> / night</span>
                  </div>
                  <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-indigo-700 transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Concierge Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-white w-80 md:w-96 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
          <div className="bg-indigo-600 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg">
                <Bot size={20} />
              </div>
              <div>
                <p className="font-bold leading-none">Smart Concierge</p>
                <p className="text-xs text-indigo-100 mt-1">AI Assistant • Online</p>
              </div>
            </div>
            <Sparkles size={18} className="animate-pulse" />
          </div>
          
          <div className="p-4 h-64 overflow-y-auto bg-slate-50 space-y-4">
            {aiResponse ? (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 text-indigo-600">
                  <Bot size={16} />
                </div>
                <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-200 text-sm shadow-sm">
                  {aiResponse}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-slate-400 text-sm italic">Ask me about room service, local attractions, or check-out details!</p>
              </div>
            )}
            {isAiLoading && (
              <div className="flex gap-2">
                <div className="bg-slate-200 h-2 w-2 rounded-full animate-bounce"></div>
                <div className="bg-slate-200 h-2 w-2 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="bg-slate-200 h-2 w-2 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            )}
          </div>

          <form onSubmit={handleAiChat} className="p-3 border-t border-slate-200 flex gap-2">
            <input 
              type="text" 
              placeholder="How can I help you?"
              className="flex-1 text-sm bg-slate-100 border-none focus:ring-2 focus:ring-indigo-500 rounded-xl px-4 py-2 outline-none"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
            />
            <button 
              disabled={isAiLoading}
              className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default GuestPortal;
