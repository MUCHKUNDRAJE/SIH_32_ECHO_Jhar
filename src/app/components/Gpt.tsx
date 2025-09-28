"use client"
import React, { useState } from 'react';
import { Home, Search, Users, Settings, MessageCircle, Image, Code, FileText, Plus, Send, Mic, Carrot } from 'lucide-react';

export default function AI_Planner() {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Message sent:', message);
      setMessage('');
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left Sidebar */}
      <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 space-y-6">
        {/* Logo */}
       
        
        {/* Navigation Icons */}
       
        
        {/* Bottom Avatar */}
        <div className="mt-auto">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"></div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <h1 className="text-lg font-semibold text-gray-900">Tour Planner</h1>
              <span className="text-sm text-gray-500">▼</span>
            </div>
            <div className="flex items-center space-x-10">
              <button className="p-2 rounded-lg mt-[10px]  hover:bg-gray-100 transition-colors">
                <Search className="w-5 h-5 text-gray-600 " />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
               
              </button>
            </div>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          {/* Gradient Circle */}
          <div className=' w-40 flex items-center justify-center  -ml-10 scale-300'>
           <img src="/Eco-planner.png" className='h-full w-full object-cover' alt="" />
          </div>
          {/* Welcome Text */}
          <p className="text-gray-600 text-sm mb-2">Welcome!</p>
          
          {/* Main Heading */}
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12 max-w-lg leading-tight">
            What Plan Should I Create ?
          </h2>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
              <Image className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Create a plan to Jarkhand </span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
              <FileText className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Tips </span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
              <Carrot className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Good Food places</span>
            </button>
          </div>
        </div>

        {/* Input Area */}
        <div className="px-6 pb-6 ">
          <div className="relative">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
              <div className="flex items-center px-4 py-3">
                <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors mr-2">
                  <Plus className="w-4 h-4 text-gray-600" />
                </button>
                <input
                  type="text"
                  placeholder="What should I do here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSubmit(e)}
                  className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400 text-sm"
                />
                <div className="flex items-center space-x-2 ml-2">
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Search className="w-4 h-4 text-gray-600" />
                  </button>
             
                  <button 
                    onClick={handleSubmit}
                    className="p-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors disabled:opacity-50"
                    disabled={!message.trim()}
                  >
                    <Send className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Footer Text */}
          <footer className='h-20'>

          </footer>
        
        </div>
      </div>
    </div>
  );
}