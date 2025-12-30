import React from 'react';
import { Home, Mail, Phone, MapPin, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-teal-950 text-white py-16 px-4 sm:px-6 lg:px-8 border-t border-teal-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl -ml-32 -mb-32 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2.5 rounded-xl shadow-lg shadow-emerald-900/50">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Thuê Trọ Online</span>
            </div>
            <p className="text-teal-100/70 leading-relaxed mb-6 text-sm">
              Nền tảng kết nối người thuê và chủ nhà uy tín, tiện lợi hàng đầu Việt Nam. Giúp việc tìm kiếm và quản lý nhà trọ trở nên đơn giản hơn bao giờ hết.
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-teal-900/50 p-2.5 rounded-xl hover:bg-emerald-600 transition-all hover:-translate-y-1">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-teal-900/50 p-2.5 rounded-xl hover:bg-emerald-600 transition-all hover:-translate-y-1">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </a>
              <a href="#" className="bg-teal-900/50 p-2.5 rounded-xl hover:bg-emerald-600 transition-all hover:-translate-y-1">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Liên Kết */}
          <div>
            <h4 className="font-bold mb-6 text-lg relative inline-block">
              <span className="text-white">Liên Kết</span>
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-emerald-500 rounded-full"></span>
            </h4>
            <ul className="space-y-3 text-teal-100/70">
              <li><Link to="/" className="hover:text-emerald-400 transition hover:translate-x-1 inline-block duration-300">Trang Chủ</Link></li>
              <li><a href="#" className="hover:text-emerald-400 transition hover:translate-x-1 inline-block duration-300">Tìm Phòng</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition hover:translate-x-1 inline-block duration-300">Đăng Tin</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition hover:translate-x-1 inline-block duration-300">Blog Chia Sẻ</a></li>
            </ul>
          </div>

          {/* Column 3: Hỗ Trợ */}
          <div>
            <h4 className="font-bold mb-6 text-lg relative inline-block">
              <span className="text-white">Hỗ Trợ</span>
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-emerald-500 rounded-full"></span>
            </h4>
            <ul className="space-y-3 text-teal-100/70">
              <li><a href="#" className="hover:text-emerald-400 transition hover:translate-x-1 inline-block duration-300">Trung Tâm Trợ Giúp</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition hover:translate-x-1 inline-block duration-300">Liên Hệ</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition hover:translate-x-1 inline-block duration-300">Chính Sách Bảo Mật</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition hover:translate-x-1 inline-block duration-300">Điều Khoản Sử Dụng</a></li>
            </ul>
          </div>

          {/* Column 4: Liên Hệ */}
          <div>
            <h4 className="font-bold mb-6 text-lg relative inline-block">
              <span className="text-white">Thông Tin</span>
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-emerald-500 rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-teal-100/70">
              <li className="flex items-start gap-3 group">
                <div className="bg-teal-900/50 p-2 rounded-lg text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="group-hover:text-white transition">info@thuetroonline.com</span>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="bg-teal-900/50 p-2 rounded-lg text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="group-hover:text-white transition">1900 1234</span>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="bg-teal-900/50 p-2 rounded-lg text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="group-hover:text-white transition leading-tight">123 Đường ABC, Phường XYZ, Quận 1, TP.HCM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-teal-900 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-teal-100/50 text-sm text-center md:text-left">&copy; 2025 Thuê Trọ Online. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-teal-100/50 hover:text-emerald-400 transition text-sm">Điều khoản</a>
              <a href="#" className="text-teal-100/50 hover:text-emerald-400 transition text-sm">Bảo mật</a>
              <a href="#" className="text-teal-100/50 hover:text-emerald-400 transition text-sm">Cookie</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}