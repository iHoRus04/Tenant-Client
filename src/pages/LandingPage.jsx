import React, { useState, useEffect, useMemo } from 'react';
import { Search, Shield, Clock, Star, MapPin, Phone, Mail, ArrowRight, ChevronRight, CheckCircle, Filter, SlidersHorizontal, Check } from 'lucide-react';
import RoomCard from '../components/RoomCard';
import Header from '../components/Header';
import Footer from '../components/Footer';

// --- CUSTOM HOOK: SCROLL REVEAL ---
const useScrollReveal = (dependency = null) => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    // Đợi DOM render xong
    setTimeout(() => {
      const elements = document.querySelectorAll('.reveal-on-scroll');
      elements.forEach((el) => observer.observe(el));
    }, 100);

    return () => observer.disconnect();
  }, [dependency]); // Chạy lại khi dependency thay đổi (ví dụ: chuyển trang)
};

export default function LandingPage() {
  const [availableRooms, setAvailableRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // --- 1. FILTER STATE (KHÔI PHỤC LẠI) ---
  const houseTypes = ['Chung cư', 'Nhà nguyên căn', 'Phòng trọ', 'Penthouse', 'Resort'];

  const [filters, setFilters] = useState({
    location: 'Tất cả',
    type: '',
    priceMax: 100000000,
    areaMax: 100,
    showAvailableOnly: true,
    amenities: []
  });

  // Bộ lọc đang áp dụng (áp dụng ngay khi `filters` thay đổi)
  const [activeFilters, setActiveFilters] = useState(filters);

  // Đồng bộ `activeFilters` mỗi khi người dùng thay đổi `filters` (lọc ngay lập tức)
  useEffect(() => { setActiveFilters(filters); setCurrentPage(1); }, [filters]);

  const formatPrice = (v) => {
    const n = Number(v || 0);
    if (!isFinite(n)) return '—';
    return new Intl.NumberFormat('vi-VN').format(n) + ' ₫';
  };

  const toggleType = (t) => setFilters(f => ({ ...f, type: f.type === t ? '' : t }));
  const toggleAmenity = (a) => setFilters(f => ({
    ...f,
    amenities: f.amenities.includes(a) ? f.amenities.filter(x => x !== a) : [...f.amenities, a]
  }));

  // applyFilters removed: filters are applied immediately via useEffect above

  const clearFilters = () => {
    const defaults = { location: 'Tất cả', type: '', priceMax: 100000000, areaMax: 100, showAvailableOnly: true, amenities: [] };
    setFilters(defaults);
    setActiveFilters(defaults);
    setCurrentPage(1);
  };

  // --- 2. FILTER LOGIC (USEMEMO) ---
  const availableFiltered = useMemo(() => {
    let list = (availableRooms || []).slice();

    // Lọc theo trạng thái "Còn phòng"
    if (activeFilters?.showAvailableOnly) {
      list = list.filter(r => r.isAvailable);
    }

    if (!activeFilters) return list;

    // Location
    if (activeFilters.location && activeFilters.location !== 'Tất cả') {
      const loc = activeFilters.location.toLowerCase();
      list = list.filter(r => (r.address || '').toLowerCase().includes(loc));
    }

    // Type
    if (activeFilters.type) {
      const t = activeFilters.type.toLowerCase();
      list = list.filter(r => ((r.house && r.house.type) || r.houseName || '').toString().toLowerCase().includes(t));
    }

    // Price
    if (activeFilters.priceMax) {
      list = list.filter(r => (Number(r.price) || 0) <= activeFilters.priceMax);
    }

    // Area
    if (activeFilters.areaMax) {
      list = list.filter(r => (Number(r.area) || 0) <= activeFilters.areaMax);
    }

    // Amenities (Mô phỏng: tìm trong description)
    if (activeFilters.amenities && activeFilters.amenities.length > 0) {
      const fullKeywords = ['full', 'đầy đủ', 'tiện nghi'];
      list = list.filter(r => {
        const desc = ((r.description || '') + ' ' + (r.house?.description || '')).toLowerCase();
        const isFull = fullKeywords.some(k => desc.includes(k));
        if (isFull) return true;
        return activeFilters.amenities.every(a => desc.includes(a.toLowerCase()));
      });
    }

    return list;
  }, [availableRooms, activeFilters]);

  // --- 3. ANIMATION HOOK ---
  // Gọi lại animation mỗi khi danh sách đã lọc (availableFiltered) hoặc trang (currentPage) thay đổi
  useScrollReveal([availableFiltered, currentPage]);

  // --- 4. DATA FETCHING ---
  useEffect(() => {
    const fetchAvailableRooms = async () => {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:8000/api/rooms');
        const result = await response.json();
        
        if (result.success && result.data) {
          const transformedRooms = result.data.map(room => {
            let displayImage = '';
            if (room.images) {
                try {
                    const images = JSON.parse(room.images);
                    if (Array.isArray(images) && images.length > 0) displayImage = `http://localhost:8000/storage/${images[0]}`;
                } catch (e) {
                    console.error('Error parsing room images:', e);
                    if (typeof room.images === 'string' && room.images.length > 0) displayImage = `http://localhost:8000/storage/${room.images}`;
                }
            }
            if (!displayImage && room.house?.image) displayImage = `http://localhost:8000/storage/${room.house.image}`;

            return {
                ...room,
                image: displayImage, 
                address: room.house?.address || room.address || 'Chưa cập nhật',
                description: room.description || room.house?.description,
                houseName: room.house?.name,
                isAvailable: room.status === 'available'
            };
          });
          setAvailableRooms(transformedRooms);
        }
      } catch (error) {
        console.error('Lỗi tải dữ liệu:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAvailableRooms();
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('http://127.0.0.1:8000/api/authenticated')
        const data = await res.json();
        if (data && data.authenticated) setUser(data.user);
      } catch (err) {
        console.error('Error checking auth:', err);
      }
    };
    checkAuth();
  }, []);

    const steps = [

    {

      id: "01",

      title: "Mơ ước & Khám phá",

      desc: "Duyệt qua danh sách các phòng trọ được tuyển chọn và tìm nơi phù hợp với trái tim bạn. Lưu lại mục yêu thích và nhận thông báo mới nhất."

    },

    {

      id: "02",

      title: "Thông tin minh bạch",

      desc: "Xem đầy đủ thông tin về giá cả, diện tích, tiện ích và vị trí. Mọi thứ đều được công khai để bạn dễ dàng so sánh và ra quyết định."

    },

    {

      id: "03",

      title: "Đặt lịch xem phòng",

      desc: "Lên lịch xem phòng trực tiếp hoặc trực tuyến vào thời gian thuận tiện. Trải nghiệm không gian thực tế trước khi quyết định thuê."

    },

    {

      id: "04",

      title: "Thương lượng & Đặt cọc",

      desc: "Trao đổi trực tiếp với chủ nhà về các điều khoản. Quy trình đặt cọc an toàn, đảm bảo quyền lợi cho cả hai bên."

    },

    {

      id: "05",

      title: "Ký hợp đồng",

      desc: "Hoàn tất thủ tục thuê phòng với hợp đồng rõ ràng, minh bạch. Chúng tôi hỗ trợ các mẫu hợp đồng chuẩn để bạn yên tâm."

    },

    {

      id: "06",

      title: "Dọn vào ở ngay!",

      desc: "Chào mừng bạn đến với ngôi nhà mới! Bắt đầu cuộc sống tiện nghi và thoải mái tại không gian bạn đã chọn."

    }

  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      
      {/* CSS Animation */}
      <style>{`
        .reveal-on-scroll { opacity: 0; transform: translateY(30px); transition: all 0.8s cubic-bezier(0.5, 0, 0, 1); }
        .reveal-visible { opacity: 1; transform: translateY(0); }
        .reveal-delay-100 { transition-delay: 0.1s; }
        .reveal-delay-200 { transition-delay: 0.2s; }
        .reveal-delay-300 { transition-delay: 0.3s; }
      `}</style>

      <Header user={user} />

        {/* --- 1. HERO SECTION --- */}

      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">

        {/* Background Image */}

        <div className="absolute inset-0 z-0">

          <img

            src="../../public/bg_landing_page.png"

            alt="Nền Hero"

            className="w-full h-full object-cover"

          />

          {/* Dark Overlay gradient */}

          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>

        </div>



        {/* Content */}

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto mt-16">

          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-4 py-1 mb-6">

            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>

            <span className="text-sm font-medium tracking-wide">Hàng ngàn phòng trọ mới mỗi ngày</span>

          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">

            Nơi an cư lý tưởng <br />

            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">

              Đang chờ đón bạn

            </span>

          </h1>

          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto font-light">

            Tại DreamHouse, chúng tôi kết nối bạn với những không gian sống tiện nghi, giá cả hợp lý và an ninh đảm bảo. Khám phá ngay hôm nay!

          </p>

         

          <button onClick={() => document.getElementById('listing-section').scrollIntoView({ behavior: 'smooth' })} className="bg-white text-slate-900 hover:bg-emerald-50 px-8 py-3.5 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg flex items-center gap-2 mx-auto">

            Tìm phòng ngay <ArrowRight className="w-5 h-5" />

          </button>

        </div>

      </section>

      {/* STEPS SECTION */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 reveal-on-scroll">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Quy Trình Đơn Giản</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, idx) => (
              <div key={step.id} className={`reveal-on-scroll reveal-delay-${(idx % 3 + 1) * 100}`}>
                <div className="text-sm font-bold text-slate-900 mb-3">{step.id}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-500 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LISTING SECTION (CÓ FILTER + PAGINATION + ANIMATION) */}
      <section id="listing-section" className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center reveal-on-scroll">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Khám Phá Căn Phòng Phù Hợp</h2>
            <p className="text-slate-500 mt-2">Kết quả: tìm thấy <strong className="text-emerald-600">{availableFiltered.length}</strong> phòng</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* SIDEBAR BỘ LỌC (ĐÃ KHÔI PHỤC) */}
            <aside className="lg:w-72 flex-shrink-0 reveal-on-scroll">
              <div className="bg-white p-6 rounded-xl border border-slate-200 sticky top-24 shadow-sm">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <h3 className="font-bold text-lg text-slate-900">Bộ lọc</h3>
                  <button onClick={clearFilters} className="text-xs text-slate-400 hover:text-emerald-600">Đặt lại</button>
                </div>

                <div className="space-y-6">
                  {/* Location */}
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-2">Khu vực</label>
                    <div className="relative">
                      <select 
                        value={filters.location} 
                        onChange={(e) => setFilters(prev => ({...prev, location: e.target.value}))}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                      >
                        <option>Tất cả</option><option>Hà Nội</option><option>Hồ Chí Minh</option><option>Đà Nẵng</option><option>Cần Thơ</option>
                      </select>
                    </div>
                  </div>

                  {/* Type */}
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-2">Loại phòng</label>
                    <div className="grid grid-cols-2 gap-2">
                      {houseTypes.map(ht => (
                        <button 
                          key={ht} 
                          onClick={() => toggleType(ht)}
                          className={`px-2 py-2 text-xs font-medium rounded-md transition-colors ${filters.type === ht ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-500'}`}
                        >
                          {ht}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-2">Giá tối đa</label>
                    <input type="range" min={1000000} max={100000000} step={500000} value={filters.priceMax} onChange={(e) => setFilters(prev => ({...prev, priceMax: Number(e.target.value)}))} className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600" />
                    <div className="text-xs text-emerald-600 font-bold mt-1 text-right">{formatPrice(filters.priceMax)}</div>
                  </div>

                  {/* Area */}
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-2">Diện tích tối đa</label>
                    <input type="range" min={15} max={100} step={5} value={filters.areaMax} onChange={(e) => setFilters(prev => ({...prev, areaMax: Number(e.target.value)}))} className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600" />
                    <div className="text-xs text-emerald-600 font-bold mt-1 text-right">{filters.areaMax} m²</div>
                  </div>

                  {/* Amenities */}
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-2">Tiện ích</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Máy lạnh', 'Wifi', 'Chỗ để xe', 'Máy giặt'].map(amenity => (
                        <button 
                          key={amenity} 
                          onClick={() => toggleAmenity(amenity)}
                          className={`px-2 py-2 text-xs font-medium rounded-md transition-colors ${filters.amenities.includes(amenity) ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-500'}`}
                        >
                          {amenity}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Apply button removed — filters apply immediately when changed */}
                </div>
              </div>
            </aside>

            {/* --- RIGHT CONTENT: GRID --- */}
            <div className="lg:flex-1">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-20 h-96">
                  <div className="w-10 h-10 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mb-3"></div>
                  <p className="text-slate-400 text-sm">Đang tải...</p>
                </div>
              ) : (
                (() => {
                  if (availableFiltered.length === 0) {
                    return (
                      <div className="text-center py-24 bg-white rounded-2xl border border-slate-100 reveal-on-scroll">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Search className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-700">Không tìm thấy phòng nào</h3>
                        <p className="text-slate-500 text-sm mt-1">Hãy thử điều chỉnh bộ lọc.</p>
                      </div>
                    );
                  }

                  // Pagination Logic
                  const totalItems = availableFiltered.length;
                  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
                  const page = Math.min(Math.max(1, currentPage), totalPages);
                  const start = (page - 1) * itemsPerPage;
                  const paginated = availableFiltered.slice(start, start + itemsPerPage);

                  return (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {paginated.map((room, index) => (
                          <div key={room.id} className={`reveal-on-scroll reveal-delay-${(index % 3 + 1) * 100} h-full`}>
                             <RoomCard room={room} />
                          </div>
                        ))}
                      </div>

                      {/* PAGINATION: Chỉ hiện khi > 10 items */}
                      {totalItems > itemsPerPage && (
                        <div className="mt-12 flex justify-center items-center gap-2 reveal-on-scroll">
                          <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-8 h-8 flex items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:border-emerald-500 transition-colors disabled:opacity-50">
                            <ChevronRight className="w-4 h-4 rotate-180" />
                          </button>
                          {Array.from({ length: totalPages }).map((_, i) => (
                            <button key={i} onClick={() => setCurrentPage(i + 1)} className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${page === i + 1 ? 'bg-slate-900 text-white' : 'border border-slate-200 text-slate-500 hover:border-emerald-500'}`}>
                              {i + 1}
                            </button>
                          ))}
                          <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="w-8 h-8 flex items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:border-emerald-500 transition-colors disabled:opacity-50">
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </>
                  );
                })()
              )}
            </div>
          </div>
        </div>
      </section>

        {/* --- 4. CTA FOOTER SECTION --- */}

      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden reveal-on-scroll">

        {/* Background Image with Parallax effect */}

        <div className="absolute inset-0 z-0">

          <img

            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2670&auto=format&fit=crop"

            alt="Nền CTA"

            className="w-full h-full object-cover object-center"

          />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40"></div>

        </div>



        <div className="relative z-10 max-w-7xl mx-auto text-white">

          <div className="max-w-2xl reveal-on-scroll reveal-delay-100">
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight reveal-on-scroll reveal-delay-200">

              Tìm Phòng Nhanh Hơn Cùng DreamHouse

            </h2>

            <p className="text-lg text-slate-200 mb-10 font-light leading-relaxed reveal-on-scroll reveal-delay-300">

              Trải nghiệm sự tiện lợi và thoải mái khi chúng tôi kết nối bạn với những căn phòng tốt nhất, được cá nhân hóa theo sở thích của bạn.

            </p>

            <button className="bg-white text-slate-900 px-8 py-3.5 rounded-full font-bold text-sm hover:bg-emerald-50 transition-all transform hover:-translate-y-1 shadow-xl reveal-on-scroll reveal-delay-400">

              Bắt đầu ngay

            </button>

          </div>

        </div>

      </section>

      <Footer />
    </div>
  );
}