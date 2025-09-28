import React from 'react';
import { Users, Award, Building2, CheckCircle, X, Star } from 'lucide-react';
import {guides} from "../../../database/guideData"
import { Roboto } from 'next/font/google';



const roboto = Roboto({
  subsets: ["latin"],
  display: "swap",
});
const GuideBooklist = () => {
 

  return (
    <div className="min-h-screen bg-gray-50 p-10 overflow-auto" style={{ fontFamily: 'Roboto, sans-serif' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Users size={30} className="w-6 h-6 text-zinc-700" />
          </div>
          <h1 className={`${roboto.className} text-5xl font-extrabold text-zinc-700 `}>Guide Booklist</h1>
        </div>
       
      </div>

      <hr  className='text-zinc-300 mb-10' />

      {/* Guide List */}
      <div >
        {guides.map((guide, index) => (
          <div
            key={guide.id}
            className={`bg-white  p-6 border-b-[0.4px] border-zinc-200 transition-shadow ${
              index === 6 ? 'relative' : ''
            }`}
          >
            {/* Red notification dot for last item */}
            {index === 6 && (
              <div className="absolute -left-2 top-4 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                N
              </div>
            )}
            
            <div className="flex items-center justify-around ">
              {/* Avatar */}
              <div className='flex gap-2'>
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="w-8 h-8 text-gray-400" />
              </div>

              {/* Guide Info */}
              <div className="h-20">
                <div className="flex justify-between items-start mb-2">
                  <div className={`${roboto.className}`}>
                    <h3 className='text-xl font-semibold text-gray-800 mb-1 '>{guide.name} <div className=' flex'><Star fill='#FEE685'/>{guide.rating}</div></h3>
                    <p className="text-blue-600 text-sm mb-1">{guide.email}</p>
                    <button className="text-blue-600 text-sm hover:underline">View Profile</button>
                  </div>
                 
                </div>
                
              </div>

              </div>
   <div>
               <p className="text-gray-600 text-sm leading-relaxed mb-4 max-w-md">
                  {guide.speciality}
                </p>
                    <p className="text-lg font-semibold text-gray-800 mb-4">Price: {guide.price}</p>
                  </div>

              {/* Certifications */}
              <div className="flex gap-4 items-center " >
                <div className='flex items-center justify-center gap-3 mr-10'>

                <div className="text-center flex items-center justify-center flex-col">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2">
                    <Award className="w-6 h-6 text-gray-600" />
                  </div>
                  <p className="text-xs text-gray-600 leading-tight">School<br />Certification</p>
                </div>
                
                <div className="text-center  flex items-center justify-center flex-col">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2">
                    <Users className="w-6 h-6 text-gray-600" />
                  </div>
                  <p className="text-xs text-gray-600 leading-tight">Certification in<br />Tourism</p>
                </div>
                
                <div className="text-center  flex items-center justify-center flex-col">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2">
                    <Building2 className="w-6 h-6 text-gray-600" />
                  </div>
                  <p className="text-xs text-gray-600 leading-tight">Certification in<br />Hospitality</p>
                </div>

                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-xs text-green-600 font-medium">Verified</p>
                </div>
                
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Book Guide
                </button>
              </div>
            </div>
          </div>
        ))}
        <div className='h-40'>

        </div>
      </div>
    </div>
  );
};

export default GuideBooklist;