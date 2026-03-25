'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const heroProducts = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    desc: 'Titanium tinh khiết. Siêu việt trong tay.',
    image: 'https://images.unsplash.com/photo-1720357632099-6d84cd7ee044?auto=format&fit=crop&q=80&w=1000',
    color: 'from-zinc-100 to-zinc-300'
  },
  {
    id: 2,
    name: 'iPad Pro M4',
    desc: 'Sức mạnh không tưởng. Mỏng không thể tin.',
    image: 'https://images.unsplash.com/photo-1759820941220-fed6a1010146?auto=format&fit=crop&q=80&w=1000',
    color: 'from-blue-50 to-blue-100'
  },
  {
    id: 3,
    name: 'iPhone 14 Pro',
    desc: 'Đỉnh cao nhiếp ảnh. Thiết kế thời thượng.',
    image: 'https://images.unsplash.com/photo-1664478546384-d57ffe74a78c?auto=format&fit=crop&q=80&w=1000',
    color: 'from-purple-50 to-purple-100'
  }
];

const featuredProducts = [
  { id: 101, name: 'iPhone 15 Pro Max', category: 'iPhone', price: '29.990.000', image: 'https://images.unsplash.com/photo-1720357632099-6d84cd7ee044?auto=format&fit=crop&w=600&q=80' },
  { id: 102, name: 'iPhone 15 Pro', category: 'iPhone', price: '24.590.000', image: 'https://images.unsplash.com/photo-1720357632099-6d84cd7ee044?auto=format&fit=crop&w=600&q=80' },
  { id: 103, name: 'iPhone 14 Pro Max', category: 'iPhone', price: '22.190.000', image: 'https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?auto=format&fit=crop&w=600&q=80' },
  { id: 104, name: 'iPhone 13', category: 'iPhone', price: '13.590.000', image: 'https://images.unsplash.com/photo-1548092372-0d1bd40894a3?auto=format&fit=crop&w=600&q=80' },
  { id: 105, name: 'iPad Pro 12.9" M2', category: 'iPad', price: '25.990.000', image: 'https://images.unsplash.com/photo-1587033411391-5d9e51cce126?auto=format&fit=crop&w=600&q=80' },
  { id: 106, name: 'iPad Air 5', category: 'iPad', price: '14.490.000', image: 'https://images.unsplash.com/photo-1759820941220-fed6a1010146?auto=format&fit=crop&w=600&q=80' },
  { id: 107, name: 'iPhone 15', category: 'iPhone', price: '19.990.000', image: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone_15_hero.png' },
  { id: 108, name: 'iPhone 12 Pro Max', category: 'iPhone', price: '11.890.000', image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=600&q=80' },
  { id: 109, name: 'iPad Mini 6', category: 'iPad', price: '11.490.000', image: 'https://images.unsplash.com/photo-1765376140165-6a7a97d222d8?auto=format&fit=crop&w=600&q=80' },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === heroProducts.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col w-full h-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full h-[85vh] md:h-[90vh] overflow-hidden flex items-center justify-center bg-white shadow-sm mt-4 md:mt-8 mx-0 md:mx-6 md:w-auto rounded-none md:rounded-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
            className={`absolute inset-0 flex flex-col md:flex-row items-center justify-center bg-gradient-to-br ${heroProducts[currentSlide].color}`}
          >
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left px-8 z-10 pt-10 md:pt-0">
              <motion.h2 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight"
              >
                {heroProducts[currentSlide].name}
              </motion.h2>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                className="mt-4 text-lg md:text-2xl text-gray-700 max-w-lg font-medium"
              >
                {heroProducts[currentSlide].desc}
              </motion.p>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                className="mt-8 flex gap-4"
              >
                <Link href={`/product/${heroProducts[currentSlide].id}`} className="px-8 py-4 bg-black text-white rounded-full font-semibold text-lg hover:bg-gray-800 transition-colors shadow-xl hover:shadow-2xl hover:scale-105 transform active:scale-95 duration-200">
                  Mua Ngay
                </Link>
                <Link href={`/${heroProducts[currentSlide].name.toLowerCase().includes('ipad') ? 'ipad' : 'iphone'}`} className="px-8 py-4 bg-white text-black rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors border border-gray-200">
                  Tìm hiểu thêm
                </Link>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring", bounce: 0.4 }}
              className="w-full md:w-1/2 h-[50vh] md:h-full relative mt-8 md:mt-0"
            >
              <Image 
                src={heroProducts[currentSlide].image}
                alt={heroProducts[currentSlide].name}
                fill
                className="object-cover md:object-contain p-4 md:p-12 drop-shadow-2xl"
                priority
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        
        {/* Slider Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {heroProducts.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === index ? 'bg-black w-8' : 'bg-black/30'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Marketplace Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="flex justify-between items-end mb-10">
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">Sản phẩm nổi bật.</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 80 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="text-sm font-semibold text-blue-600 mb-2">{product.category}</div>
              <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">{product.name}</h4>
              <div className="relative w-full h-56 mb-6">
                <Image 
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-lg"
                />
              </div>
              <div className="mt-auto w-full pt-4 border-t border-gray-50 flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Giá từ</div>
                  <div className="text-lg font-bold text-gray-900">{product.price} VNĐ</div>
                </div>
                <button className="bg-black/5 hover:bg-black hover:text-white text-black p-3 rounded-full transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
