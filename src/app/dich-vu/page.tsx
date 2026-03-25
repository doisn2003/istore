'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Droplet, ScanFace, BatteryCharging, ChevronRight, CheckCircle2, ShieldAlert } from 'lucide-react';

const services = [
  { id: 1, title: 'Thay Pin Chính Hãng', desc: 'Pin mới 100%, bảo hành 12 tháng.', price: 'Từ 800.000₫', icon: BatteryCharging, color: 'text-orange-500', bg: 'bg-orange-50' },
  { id: 2, title: 'Ép Kính Lấy Ngay', desc: 'Công nghệ chân không hiện đại.', price: 'Từ 600.000₫', icon: Droplet, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 3, title: 'Sửa lỗi FaceID', desc: 'Fix triệt để lỗi TrueDepth.', price: 'Từ 1.200.000₫', icon: ScanFace, color: 'text-purple-500', bg: 'bg-purple-50' },
  { id: 4, title: 'Vệ Sinh Máy Tiêu Chuẩn', desc: 'Bảo dưỡng toàn diện, lấy sạch bụi.', price: 'Miễn Phí', icon: Settings, color: 'text-green-500', bg: 'bg-green-50' },
];

export default function ServicesPage() {
  const [imei, setImei] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', service: 'Thay Pin', date: '' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24 min-h-screen">
      
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Bảo hành & Sửa chữa<br/><span className="text-blue-600">chuyên nghiệp</span>
        </h1>
        <p className="mt-6 text-lg text-gray-500 leading-relaxed font-medium">
          Dịch vụ uy tín, tận tâm, cam kết linh kiện loại 1. Bảo hành dài hạn và hỗ trợ trọn đời.
        </p>
      </div>

      {/* Tra cứu IMEI */}
      <div className="relative z-10 -ml-4 -mr-4 md:m-0 mb-20 bg-black text-white p-8 md:p-12 md:rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row items-center gap-8 justify-between">
        <div className="z-10 w-full md:w-1/2">
          <h2 className="text-2xl font-bold mb-2 tracking-tight">Tra cứu thời hạn bảo hành</h2>
          <p className="text-gray-400 text-sm mb-6">Nhập số IMEI hoặc Serial để kiểm tra thông tin.</p>
          <div className="flex bg-white/10 p-2 rounded-2xl backdrop-blur-md border border-white/20 focus-within:ring-2 ring-blue-500 transition-all">
             <input 
               type="text" 
               placeholder="Nhập IMEI/Serial..." 
               className="flex-1 bg-transparent border-none text-white placeholder-gray-400 focus:outline-none px-4"
               value={imei}
               onChange={(e) => setImei(e.target.value)}
             />
             <button className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors uppercase text-sm tracking-wide">
               Tra Cứu
             </button>
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-blue-600/20 to-transparent pointer-events-none hidden md:block"></div>
        <ShieldAlert className="absolute right-8 top-1/2 -translate-y-1/2 w-48 h-48 opacity-5 hidden md:block" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Services Grid */}
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Bảng giá tham khảo</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((svc, idx) => (
              <motion.div 
                key={svc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className={`w-14 h-14 ${svc.bg} ${svc.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <svc.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{svc.title}</h3>
                <p className="text-sm text-gray-500 mb-6">{svc.desc}</p>
                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{svc.price}</span>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Booking Form */}
        <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 sticky top-28">
           <h2 className="text-2xl font-bold mb-8 text-gray-900 flex items-center gap-3">
             <span className="bg-blue-100 text-blue-600 p-2 rounded-xl"><CheckCircle2 className="w-6 h-6"/></span>
             Đặt lịch sửa chữa
           </h2>
           
           <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
             <div>
               <label className="block text-sm font-semibold text-gray-700 mb-2">Họ và Tên</label>
               <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition" placeholder="Nguyễn Văn A" />
             </div>
             
             <div>
               <label className="block text-sm font-semibold text-gray-700 mb-2">Số Điện Thoại</label>
               <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition" placeholder="0901234567" />
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-2">Dịch Vụ</label>
                 <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition appearance-none cursor-pointer">
                   <option>Thay Pin</option>
                   <option>Ép Kính</option>
                   <option>Sửa Lỗi</option>
                   <option>Vệ Sinh</option>
                 </select>
               </div>
               
               <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-2">Ngày Hẹn</label>
                 <input type="date" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition cursor-pointer" />
               </div>
             </div>

             <motion.button 
               whileHover={{ scale: 1.01 }}
               whileTap={{ scale: 0.98 }}
               className="w-full py-4 mt-4 bg-black text-white rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl"
             >
               Xác nhận đặt lịch
             </motion.button>
           </form>
        </div>

      </div>
    </div>
  );
}
