'use client';
import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2, MapPin, Shield, Battery, Cpu, MemoryStick as Ram, Smartphone } from 'lucide-react';

export default function ProductDetail({ params }: { params: { id: string } }) {
  const [activeImage, setActiveImage] = useState('https://images.unsplash.com/photo-1605236453806-6ff3685289b4?auto=format&fit=crop&q=80&w=1200');

  const images = [
    'https://images.unsplash.com/photo-1605236453806-6ff3685289b4?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1603794052892-751bd6f66bd3?auto=format&fit=crop&q=80&w=1200',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24 min-h-screen">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Left Khung: Product Images & Specs */}
        <div className="w-full lg:w-3/5 space-y-8">
          {/* Main Image */}
          <div className="bg-white rounded-3xl p-8 flex items-center justify-center h-[500px] border border-gray-100 shadow-sm relative group">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="relative w-full h-full"
            >
              <Image src={activeImage} alt="Product" fill className="object-contain drop-shadow-2xl" />
            </motion.div>
          </div>

          {/* Carousel Thumbnail */}
          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
            {images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveImage(img)}
                className={`flex-shrink-0 w-24 h-24 bg-white rounded-xl border-2 overflow-hidden relative cursor-pointer ${activeImage === img ? 'border-black' : 'border-transparent'}`}
              >
                <Image src={img} alt={`Thumb ${idx}`} fill className="object-cover p-2" />
              </button>
            ))}
          </div>

          {/* Specs Bento Box */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Thông số kỹ thuật</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-2">
                <Cpu className="text-gray-400 w-6 h-6" />
                <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Chipset</div>
                <div className="font-bold text-gray-900">Apple A17 Pro</div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-2">
                <Ram className="text-gray-400 w-6 h-6" />
                <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">RAM</div>
                <div className="font-bold text-gray-900">8 GB</div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-2">
                <Battery className="text-gray-400 w-6 h-6" />
                <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Pin</div>
                <div className="font-bold text-gray-900">4422 mAh</div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-2">
                <Smartphone className="text-gray-400 w-6 h-6" />
                <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Màn hình</div>
                <div className="font-bold text-gray-900">6.7 inch, 120Hz</div>
              </div>
              <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-4 flex flex-col gap-2">
                <Shield className="text-blue-500 w-6 h-6" />
                <div className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Tình trạng</div>
                <div className="font-bold text-blue-900">Likenew 99%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Khung: Sales Info (Sticky) */}
        <div className="w-full lg:w-2/5 relative">
          <div className="sticky top-28 bg-white rounded-3xl p-8 shadow-lg border border-gray-100 flex flex-col">
            <div className="text-sm font-bold text-orange-500 uppercase tracking-widest mb-2">HOT SALE</div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-2">
              iPhone 15 Pro Max <br/> 256GB
            </h1>
            <p className="text-lg text-gray-500 mb-6">Màu: Titan Tự Nhiên</p>
            
            <div className="flex items-end gap-4 mb-6">
              <span className="text-4xl font-extrabold text-gray-900">29.990.000₫</span>
              <span className="text-xl text-gray-400 line-through mb-1">34.990.000₫</span>
            </div>

            <div className="flex flex-col gap-3 py-6 border-y border-gray-100 mb-8">
              <div className="flex items-center gap-3 text-green-600">
                <CheckCircle2 className="w-5 h-5 bg-green-100 rounded-full p-0.5" />
                <span className="font-semibold">Còn hàng (Sẵn 5 máy)</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <MapPin className="w-5 h-5 text-gray-400" />
                <span>Có sẵn tại: 10 Tôn Đức Thắng, Quận 1</span>
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-auto">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', bounce: 0.5 }}
                className="w-full py-4 bg-black text-white rounded-2xl font-bold text-lg shadow-[0_10px_20px_rgba(0,0,0,0.1)] hover:bg-gray-800 transition-colors"
              >
                MUA NGAY
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', bounce: 0.5 }}
                className="w-full py-4 bg-blue-50 text-blue-600 rounded-2xl font-bold text-lg hover:bg-blue-100 transition-colors"
              >
                THÊM VÀO GIỎ HÀNG
              </motion.button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
