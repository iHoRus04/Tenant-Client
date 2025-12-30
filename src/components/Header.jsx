import React, { useState, useEffect } from 'react';
import { Home, Menu, X, LayoutDashboard, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Header({ user }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // 1. State lưu mục đang active (Mặc định là 'Trang chủ')
  const [activeNav, setActiveNav] = useState('Trang chủ');

  // Xử lý hiệu ứng scroll navbar
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Danh sách menu (Bỏ thuộc tính active cứng)
  const navItems = [
    { name: 'Trang chủ', href: '#' },
    { name: 'Tìm phòng', href: '#listing-section' },
    { name: 'Tin tức', href: '#news' },
    { name: 'Liên hệ', href: '#footer' }, // Giả sử footer có id="footer"
  ];

  // 2. Hàm xử lý khi click vào menu
  const handleNavClick = (e, item) => {
    e.preventDefault(); // Ngăn chặn hành vi nhảy trang mặc định
    setActiveNav(item.name);
    setMobileMenuOpen(false); // Đóng menu mobile nếu đang mở

    // Xử lý Smooth Scroll đến section
    const targetId = item.href.replace('#', '');
    if (targetId === '') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled 
          ? 'bg-teal-900/95 backdrop-blur-md shadow-lg py-3' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* LOGO */}
          <div 
            className="flex items-center gap-2 z-20 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className={`p-2 rounded-xl backdrop-blur-sm border transition-all duration-300 ${isScrolled ? 'bg-white/10 border-white/10' : 'bg-white/10 border-white/20 group-hover:bg-white/20'}`}>
              <Home className="w-6 h-6 text-emerald-400" />
            </div>
            <Link to="/" className="text-xl font-bold text-white tracking-tight flex flex-col leading-none">
              <span>Dream</span>
              <span className="text-emerald-400 text-xl font-extrabold tracking-widest">Houses</span>
            </Link>
          </div>

          {/* CENTER NAV (DESKTOP) */}
          <nav className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className={`flex items-center gap-1 px-1.5 py-1.5 rounded-full border transition-all duration-500 ${isScrolled ? 'bg-white/10 border-white/10 shadow-lg backdrop-blur-md' : 'bg-black/20 border-white/20 backdrop-blur-md shadow-2xl'}`}>
              {navItems.map((item, index) => {
                // Kiểm tra xem item này có đang active không
                const isActive = activeNav === item.name;

                return (
                  <a 
                    key={index} 
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`
                      px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer select-none
                      ${isActive 
                        ? 'bg-white text-emerald-900 shadow-md font-bold scale-105' // Style khi Active
                        : 'text-white/90 hover:text-white hover:bg-white/10' // Style khi Inactive
                      }
                    `}
                  >
                    {item.name}
                  </a>
                );
              })}
            </div>
          </nav>

          {/* RIGHT: AUTH BUTTONS */}
          <div className="hidden md:flex items-center gap-4 z-20">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-white/80 text-sm font-medium">
                  Xin chào, <strong className="text-white">{user.name}</strong>
                </span>
                <a 
                  href="http://127.0.0.1:8000" 
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all transform hover:-translate-y-0.5 ${isScrolled ? 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg' : 'bg-white text-emerald-900 hover:bg-emerald-50 shadow-lg'}`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </a>
              </div>
            ) : (
              <>
                <a href="http://127.0.0.1:8000/login" className="text-white hover:text-emerald-300 font-bold text-sm transition-colors">
                  Đăng nhập
                </a>
                <a href="http://127.0.0.1:8000/register" className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all transform hover:-translate-y-0.5 ${isScrolled ? 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg' : 'bg-white text-emerald-900 hover:bg-emerald-50 shadow-lg'}`}>
                  Đăng ký ngay
                </a>
              </>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors z-20" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* MOBILE MENU OVERLAY */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 mx-4 p-4 bg-teal-900/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl animate-fade-in md:hidden ring-1 ring-white/10">
            <nav className="flex flex-col gap-2">
              {navItems.map((item, index) => {
                 const isActive = activeNav === item.name;
                 return (
                    <a 
                      key={index} 
                      href={item.href} 
                      onClick={(e) => handleNavClick(e, item)}
                      className={`
                        px-4 py-3.5 rounded-xl font-medium flex items-center gap-3 transition-colors
                        ${isActive 
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                            : 'text-white hover:bg-white/5'
                        }
                      `}
                    >
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>}
                      {item.name}
                    </a>
                 );
              })}
              
              <div className="h-px bg-white/10 my-2"></div>
              
              {user ? (
                <div className="flex flex-col gap-2">
                  <div className="px-4 py-2 text-white/60 text-sm">
                    Đang đăng nhập: <strong className="text-white">{user.name}</strong>
                  </div>
                  <a href="http://127.0.0.1:8000" className="text-center py-3 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-400 shadow-lg flex items-center justify-center gap-2">
                    <LayoutDashboard className="w-4 h-4" /> Truy cập Dashboard
                  </a>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <a href="http://127.0.0.1:8000/login" className="text-center py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 font-bold">
                    Đăng nhập
                  </a>
                  <a href="http://127.0.0.1:8000/register" className="text-center py-3 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-400 shadow-lg">
                    Đăng ký
                  </a>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}