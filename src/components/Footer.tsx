import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Chí Dung iStore</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Trải nghiệm các sản phẩm Apple xách tay giá rẻ, đảm bảo chất lượng.
              Châm ngôn của chúng tôi là "Sang trọng & Mạnh mẽ".
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Danh mục</h3>
            <ul className="space-y-3">
              <li><Link href="/iphone" className="text-sm text-gray-600 hover:text-blue-600">iPhone</Link></li>
              <li><Link href="/ipad" className="text-sm text-gray-600 hover:text-blue-600">iPad</Link></li>
              <li><Link href="/dich-vu" className="text-sm text-gray-600 hover:text-blue-600">Dịch vụ sửa chữa</Link></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Liên hệ</h3>
            <ul className="space-y-3">
              <li className="text-sm text-gray-600">10 Tôn Đức Thắng, Quận 1, TP Hồ Chí Minh</li>
              <li className="text-sm text-gray-600">Hotline: 0123 456 789</li>
              <li className="text-sm text-gray-600">Email: contact@chidungistore.vn</li>
            </ul>
          </div>

          {/* Map Placeholder */}
          <div className="rounded-xl overflow-hidden bg-gray-100 flex-grow h-40">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d3919.4526693897143!2d106.70327311480111!3d10.7766046923214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f46a256a4cb%3A0x6b4a3a30c51e0640!2zMTAgVMO0biDEkOG7qWMgVGjhuq9uZywgQuG6v24gTmdow6ksIFF14bqtbiAxLCBI4buTIENow60gTWluaCwgVmlldG5hbQ!5e0!3m2!1sen!2s!4v1689311654316!5m2!1sen!2s" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen={true} 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
             />
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 text-center md:text-left">
            &copy; {new Date().getFullYear()} Chí Dung iStore. Bản quyền thuộc về Chí Dung iStore.
          </p>
        </div>
      </div>
    </footer>
  );
}
