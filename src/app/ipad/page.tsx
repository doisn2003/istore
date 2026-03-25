'use client';
import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';

const mockIPads = [
  { id: 1, name: 'iPad Pro M4', desc: '13-inch', price: '37.990.000', network: 'Wi-Fi + 5G', image: 'https://images.unsplash.com/photo-1759820941220-fed6a1010146?auto=format&fit=crop&q=80&w=600' },
  { id: 2, name: 'iPad Pro M4', desc: '11-inch', price: '28.990.000', network: 'Wi-Fi', image: 'https://images.unsplash.com/photo-1759820941220-fed6a1010146?auto=format&fit=crop&q=80&w=600' },
  { id: 3, name: 'iPad Air M2', desc: '13-inch', price: '21.490.000', network: 'Wi-Fi', image: 'https://images.unsplash.com/photo-1759820941220-fed6a1010146?auto=format&fit=crop&q=80&w=600' },
  { id: 4, name: 'iPad Air M2', desc: '11-inch', price: '16.990.000', network: 'Wi-Fi', image: 'https://images.unsplash.com/photo-1759820941220-fed6a1010146?auto=format&fit=crop&q=80&w=600' },
  { id: 5, name: 'iPad (Gen 10)', desc: '10.9-inch', price: '9.990.000', network: 'Wi-Fi', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600' },
  { id: 6, name: 'iPad mini 6', desc: '8.3-inch', price: '11.490.000', network: 'Wi-Fi + 5G', image: 'https://images.unsplash.com/photo-1765376140165-6a7a97d222d8?auto=format&fit=crop&q=80&w=600' },
];

const filters = {
  models: ['Pro', 'Air', 'mini', 'Gen'],
  screenSizes: ['13-inch', '12.9-inch', '11-inch', '10.9-inch', '8.3-inch'],
  networks: ['Wi-Fi', 'Wi-Fi + 5G']
};

export default function IPadPage() {
  const [search, setSearch] = useState('');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-gray-200 pb-8 gap-6 md:gap-0">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">Mua iPad</h1>
          <p className="text-lg text-gray-500 mt-2">Màn hình lớn. Đột phá mọi giới hạn.</p>
        </div>
        
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-4 border-none bg-white rounded-2xl shadow-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            placeholder="Tìm kiếm dòng máy..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Desktop Sidebar Filter */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <div className="sticky top-28 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Filter className="w-5 h-5"/> Lọc kết quả
            </h3>
            
            <div className="space-y-8">
              <div>
                <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Dòng máy</h4>
                <div className="space-y-3">
                  {filters.models.map(model => (
                    <label key={model} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black cursor-pointer" />
                      <span className="text-gray-600 group-hover:text-black transition-colors">{model}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Kích thước</h4>
                <div className="space-y-3">
                  {filters.screenSizes.map(size => (
                    <label key={size} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black cursor-pointer" />
                      <span className="text-gray-600 flex-1 group-hover:text-black transition-colors">{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Kết nối</h4>
                <div className="grid grid-cols-1 gap-2">
                  {filters.networks.map(net => (
                    <button key={net} className="border border-gray-200 rounded-lg py-2 text-sm text-gray-600 hover:border-black hover:text-black transition-colors active:bg-gray-50 text-center w-full block">
                      {net}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockIPads.map((ipad, idx) => (
              <motion.div
                key={ipad.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center border border-gray-100 cursor-pointer group"
              >
                <div className="w-full h-56 relative mb-6 p-2">
                  <Image src={ipad.image} alt={ipad.name} fill className="object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-md" />
                </div>
                
                <div className="w-full text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">{ipad.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{ipad.desc} - {ipad.network}</p>
                </div>

                <div className="mt-auto w-full pt-4 border-t border-gray-100 flex flex-col gap-4">
                  <div className="text-center">
                    <span className="text-xs text-gray-500 block mb-1">Giá từ</span>
                    <span className="text-xl font-bold text-gray-900">{ipad.price} VNĐ</span>
                  </div>
                  <button className="w-full py-3 bg-gray-50 hover:bg-black hover:text-white text-black font-semibold rounded-xl transition-colors duration-300 text-sm">
                    Mua Ngay
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
