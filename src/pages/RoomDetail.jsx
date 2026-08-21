import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, Home, Maximize, CheckCircle, ArrowLeft, Send, User, Phone, Mail, Calendar, Info, Map as MapIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function RoomDetail() {
    const { id } = useParams();
    const navigate = useNavigate();


    // --- STATE ---
    const [room, setRoom] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);

    // Slideshow State
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [fadeOpacity, setFadeOpacity] = useState(1); // State để làm mượt ảnh

    // Form State
    const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "", room_id: "" });
    const [formLoading, setFormLoading] = useState(false);
    const [formSuccess, setFormSuccess] = useState(false);
    const [formError, setFormError] = useState("");

    // --- 1. FETCH DATA ---
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [authRes, roomRes] = await Promise.all([
                    fetch('http://localhost:8000/api/authenticated'),
                    fetch(`http://localhost:8000/api/rooms/${id}`)
                ]);

                if (authRes.ok) {
                    const authData = await authRes.json();
                    if (authData.authenticated) setCurrentUser(authData.user);
                }

                if (!roomRes.ok) throw new Error(`HTTP error! status: ${roomRes.status}`);
                const roomDataWrap = await roomRes.json();

                if (roomDataWrap.success && roomDataWrap.data) {
                    const rData = roomDataWrap.data;

                    let imagesArray = [];
                    if (rData.images) {
                        try {
                            const parsed = JSON.parse(rData.images);
                            if (Array.isArray(parsed) && parsed.length > 0) {
                                imagesArray = parsed.map(p => `http://localhost:8000/storage/${p}`);
                            }
                        } catch (e) {
                            if (typeof rData.images === 'string' && rData.images.length > 0) {
                                imagesArray = [`http://localhost:8000/storage/${rData.images}`];
                            }
                        }
                    }
                    if (imagesArray.length === 0 && rData.house?.image) {
                        imagesArray = [`http://localhost:8000/storage/${rData.house.image}`];
                    }

                    rData.imagesArray = imagesArray;
                    rData.priceNumber = rData.price ? Number(rData.price) : null;

                    setRoom(rData);
                    setActiveImageIndex(0);

                    setFormData(prev => ({
                        ...prev,
                        room_id: rData.id,
                        message: `Tôi quan tâm đến phòng ${rData.name} tại ${rData.house?.name || 'nhà trọ'}. Vui lòng tư vấn thêm.`
                    }));

                } else {
                    throw new Error("Không tìm thấy phòng");
                }

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchData();
    }, [id]);

    // --- 2. SLIDESHOW LOGIC (SMOOTH TRANSITION) ---

    // Hàm chuyển ảnh có hiệu ứng fade
    const changeSlide = (newIndex) => {
        setFadeOpacity(0); // Mờ đi
        setTimeout(() => {
            setActiveImageIndex(newIndex);
            setFadeOpacity(1); // Hiện lại
        }, 300); // Thời gian khớp với CSS transition duration
    };

    useEffect(() => {
        if (!room?.imagesArray || room.imagesArray.length <= 1 || isHovered) return;

        const interval = setInterval(() => {
            const nextIndex = activeImageIndex === room.imagesArray.length - 1 ? 0 : activeImageIndex + 1;
            changeSlide(nextIndex);
        }, 4000); // 4 giây chuyển 1 lần

        return () => clearInterval(interval);
    }, [room, isHovered, activeImageIndex]);

    const handleNext = (e) => {
        e.stopPropagation();
        const next = activeImageIndex === room?.imagesArray.length - 1 ? 0 : activeImageIndex + 1;
        changeSlide(next);
    };

    const handlePrev = (e) => {
        e.stopPropagation();
        const prev = activeImageIndex === 0 ? room?.imagesArray.length - 1 : activeImageIndex - 1;
        changeSlide(prev);
    };

    // --- 3. FORM HANDLERS ---
    const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormLoading(true);
        setFormError("");
        setFormSuccess(false);
        try {
            //kiểm tra số điện thoại bắt đầu 09 hoặc 03
            const phoneRegex = /^(09|03)[0-9]{8}$/;
            if (formData.phone && !phoneRegex.test(formData.phone)) {
                setFormError("Số điện thoại không hợp lệ, phải bắt đầu bằng 09 hoặc 03 và có 10 số");
                setFormLoading(false);
                return;
            }
            //kiểm tra định dạng email ending with @gmail.com
            const emailRegex = /^[a-zA-Z0-9._-]+@gmail\.com$/;
            if (formData.email && !emailRegex.test(formData.email)) {
                setFormError("Email không hợp lệ, phải là @gmail.com");
                setFormLoading(false);
                return;
            }

            const response = await fetch("http://localhost:8000/api/renter-request", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });
            const data = await response.json();
            if (data.success) {
                setFormSuccess(true);
                setFormData(prev => ({ name: "", phone: "", email: "", message: "", room_id: prev.room_id }));
            } else {
                setFormError(data.message || "Có lỗi xảy ra");
            }
        } catch (error) {
            setFormError("Lỗi kết nối server.");
        } finally {
            setFormLoading(false);
        }
    };

    // --- 4. RENDER ---
    if (loading) return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Header user={currentUser} />
            <div className="flex-grow flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-emerald-200 border-t-emerald-600"></div>
            </div>
            <Footer />
        </div>
    );

    if (error || !room) return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Header user={currentUser} />
            <div className="flex-grow flex items-center justify-center">
                <div className="text-center p-8 bg-white rounded-2xl shadow-sm">
                    <div className="text-red-500 text-xl font-bold mb-2">Lỗi</div>
                    <p className="text-slate-600 mb-4">{error || "Không tìm thấy phòng"}</p>
                    <button onClick={() => navigate(-1)} className="px-6 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg font-medium transition">Quay lại</button>
                </div>
            </div>
            <Footer />
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800">

            {/* CSS Animation Styles */}
            <style>{`
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-enter { animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .smooth-image { transition: opacity 0.3s ease-in-out; }
      `}</style>

            <Header user={currentUser} />

            {/* Top Banner */}
            <div className="bg-emerald-900 text-white py-12 pt-28 animate-enter">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-emerald-200 hover:text-white mb-6 transition-colors group">
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Quay lại danh sách
                    </button>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold mb-2">{room.name}</h1>
                            <div className="flex items-center gap-2 text-emerald-100/80 text-sm md:text-base">
                                <MapPin className="w-4 h-4" />
                                <span>{room.house?.address || "Đang cập nhật địa chỉ"}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                            <div className={`w-2.5 h-2.5 rounded-full ${room.status === 'available' ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`}></div>
                            <span className="font-medium text-sm">{room.status === 'available' ? 'Đang còn trống' : 'Đã cho thuê'}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* --- LEFT COLUMN --- */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Gallery Slider (Smooth) */}
                        <div className="bg-white p-2 rounded-2xl shadow-lg shadow-black/5 animate-enter delay-100">
                            <div
                                className="aspect-video bg-slate-100 rounded-xl overflow-hidden relative group"
                                onMouseEnter={() => setIsHovered(true)}
                                onMouseLeave={() => setIsHovered(false)}
                            >
                                {room.imagesArray && room.imagesArray.length > 0 ? (
                                    <>
                                        <img
                                            src={room.imagesArray[activeImageIndex]}
                                            alt={room.name}
                                            className="w-full h-full object-cover smooth-image"
                                            style={{ opacity: fadeOpacity }} // Apply fade effect
                                        />

                                        {/* Navigation */}
                                        {room.imagesArray.length > 1 && (
                                            <>
                                                <button onClick={handlePrev} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all backdrop-blur-md">
                                                    <ChevronLeft className="w-6 h-6" />
                                                </button>
                                                <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all backdrop-blur-md">
                                                    <ChevronRight className="w-6 h-6" />
                                                </button>
                                                {/* Dots */}
                                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                                                    {room.imagesArray.map((_, idx) => (
                                                        <div key={idx} className={`h-1.5 rounded-full transition-all duration-300 ${idx === activeImageIndex ? 'bg-white w-6' : 'bg-white/40 w-1.5'}`} />
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                    </>
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-400 flex-col gap-2">
                                        <Home className="w-12 h-12 opacity-20" />
                                        <span>Chưa có hình ảnh</span>
                                    </div>
                                )}
                            </div>

                            {/* Thumbnails */}
                            {room.imagesArray && room.imagesArray.length > 1 && (
                                <div className="grid grid-cols-6 gap-2 mt-2">
                                    {room.imagesArray.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => changeSlide(idx)}
                                            className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${idx === activeImageIndex ? 'border-emerald-500 ring-2 ring-emerald-100 opacity-100' : 'border-transparent hover:border-emerald-200 opacity-60 hover:opacity-100'}`}
                                        >
                                            <img src={img} alt={`thumb-${idx}`} className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Overview Stats */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-6 animate-enter delay-200">
                            <div className="space-y-1 text-center md:text-left border-r border-slate-100 last:border-0">
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Diện tích</span>
                                <div className="flex items-center justify-center md:justify-start gap-2 font-bold text-slate-800 text-lg">
                                    <Maximize className="w-5 h-5 text-emerald-500" />
                                    {room.area ? `${room.area} m²` : "---"}
                                </div>
                            </div>
                            <div className="space-y-1 text-center md:text-left border-r border-slate-100 last:border-0">
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Loại nhà</span>
                                <div className="flex items-center justify-center md:justify-start gap-2 font-bold text-slate-800 text-lg">
                                    <Home className="w-5 h-5 text-emerald-500" />
                                    {room.house?.type || "Phòng trọ"}
                                </div>
                            </div>
                            <div className="space-y-1 text-center md:text-left border-r border-slate-100 last:border-0">
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Vị trí</span>
                                <div className="flex items-center justify-center md:justify-start gap-2 font-bold text-slate-800 text-lg">
                                    <div className="w-5 h-5 rounded flex items-center justify-center bg-emerald-100 text-emerald-600 text-xs">T</div>
                                    {room.floor ? `Tầng ${room.floor}` : "---"}
                                </div>
                            </div>
                            <div className="space-y-1 text-center md:text-left">
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tiện nghi</span>
                                <div className="flex items-center justify-center md:justify-start gap-2 font-bold text-slate-800 text-lg">
                                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                                    Đầy đủ
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 animate-enter delay-200">
                            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <Info className="w-5 h-5 text-emerald-500" /> Mô tả chi tiết
                            </h3>
                            <div className="prose prose-emerald max-w-none text-slate-600 leading-relaxed whitespace-pre-line">
                                {room.description || room.house?.description || room.service_price.map((service) => (
                                    <div key={service.id} className="flex items-center gap-2">
                                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                                        <span>{service.name}</span>
                                        <span>{Math.round(service.default_price)} VNĐ</span>
                                    </div>
                                )) || "Chưa có mô tả chi tiết cho phòng này. Vui lòng liên hệ chủ nhà để biết thêm thông tin."}
                            </div>

                        </div>

                        {/* Map Section */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 animate-enter delay-300">
                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <MapIcon className="w-5 h-5 text-emerald-500" /> Vị trí trên bản đồ
                            </h3>
                            <div className="w-full h-80 bg-slate-100 rounded-xl overflow-hidden relative border border-slate-200">
                                {room.house?.address ? (
                                    <iframe
                                        title="Room Location"
                                        width="100%"
                                        height="100%"
                                        frameBorder="0"
                                        scrolling="no"
                                        marginHeight="0"
                                        marginWidth="0"
                                        src={`https://maps.google.com/maps?q=${encodeURIComponent(room.house.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                                        className="absolute inset-0 filter grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                                    ></iframe>
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-2">
                                        <MapPin className="w-8 h-8 opacity-30" />
                                        <span>Chưa có địa chỉ cụ thể để hiển thị bản đồ</span>
                                    </div>
                                )}
                            </div>
                            {room.house?.address && (
                                <div className="mt-4 flex justify-end">
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(room.house.address)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm font-medium text-emerald-600 hover:text-emerald-700 hover:underline flex items-center gap-1"
                                    >
                                        Xem trên Google Maps <ArrowLeft className="w-3 h-3 rotate-180" />
                                    </a>
                                </div>
                            )}
                        </div>

                    </div>

                    {/* --- RIGHT COLUMN: STICKY SIDEBAR --- */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-28 space-y-6 animate-enter delay-300">

                            {/* 1. Price Card & Contact */}
                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-emerald-100 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
                                <div className="flex justify-between items-end mb-4">
                                    <div>
                                        <span className="text-sm text-slate-500 font-medium">Giá thuê tháng</span>
                                        <div className="flex items-baseline gap-1 mt-1">
                                            <span className="text-3xl font-extrabold text-emerald-600">
                                                {room.priceNumber ? new Intl.NumberFormat('vi-VN').format(room.priceNumber) : "Liên hệ"}
                                            </span>
                                            <span className="text-slate-400 font-bold text-sm">₫</span>
                                        </div>
                                    </div>
                                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center border-2 border-white shadow-sm" title="Chủ nhà">
                                        <User className="w-6 h-6 text-slate-400" />
                                    </div>
                                </div>

                                <div className="flex gap-2 mb-6">
                                    <button className="flex-1 bg-emerald-50 text-emerald-700 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-emerald-100 transition transform active:scale-95">
                                        <Phone className="w-4 h-4" /> Gọi điện
                                    </button>
                                    <button className="flex-1 bg-slate-50 text-slate-700 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition transform active:scale-95">
                                        <Mail className="w-4 h-4" /> Nhắn tin
                                    </button>
                                </div>

                                <div className="border-t border-slate-100 my-4"></div>

                                {/* 2. REQUEST FORM INTEGRATION */}
                                <div>
                                    <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-emerald-500" /> Đặt lịch xem phòng
                                    </h4>

                                    {formSuccess ? (
                                        <div className="bg-emerald-50 rounded-xl p-6 text-center border border-emerald-100 animate-fade-in">
                                            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3 text-emerald-600">
                                                <CheckCircle className="w-6 h-6" />
                                            </div>
                                            <h5 className="font-bold text-emerald-800 mb-1">Gửi thành công!</h5>
                                            <p className="text-xs text-emerald-600 mb-3">Chủ nhà sẽ sớm liên hệ lại với bạn.</p>
                                            <button onClick={() => setFormSuccess(false)} className="text-xs font-bold text-slate-500 underline hover:text-slate-800">Gửi lại</button>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-3">
                                            {formError && <div className="p-3 bg-red-50 text-red-600 text-xs rounded-lg border border-red-100">{formError}</div>}

                                            <input type="text" name="name" placeholder="Họ và tên của bạn *" required
                                                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm transition-all"
                                                value={formData.name} onChange={handleInputChange} />
                                            <input type="tel" name="phone" placeholder="Số điện thoại *" required
                                                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm transition-all"
                                                value={formData.phone} onChange={handleInputChange} />
                                            <input type="email" name="email" placeholder="Email "
                                                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm transition-all"
                                                value={formData.email} onChange={handleInputChange} />
                                            <textarea name="message" rows="3" placeholder="Lời nhắn..."
                                                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm transition-all resize-none"
                                                value={formData.message} onChange={handleInputChange}></textarea>

                                            <button type="submit" disabled={formLoading}
                                                className="w-full bg-slate-900 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-slate-900/10 hover:shadow-emerald-600/20 transition-all transform active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                                                {formLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <Send className="w-4 h-4" />}
                                                <span>Gửi yêu cầu ngay</span>
                                            </button>
                                            <p className="text-[10px] text-center text-slate-400 mt-2">Thông tin của bạn được bảo mật an toàn.</p>
                                        </form>
                                    )}
                                </div>
                            </div>

                            {/* Support Box */}
                            <div className="bg-slate-900 rounded-2xl p-6 text-center shadow-lg relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150"></div>
                                <div className="relative z-10">
                                    <h4 className="font-bold text-white mb-1">Cần hỗ trợ gấp?</h4>
                                    <p className="text-slate-400 text-xs mb-4">Đội ngũ CSKH luôn sẵn sàng 24/7</p>
                                    <a href="tel:19001234" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-emerald-300 px-6 py-2 rounded-full font-bold text-sm transition-all border border-white/5">
                                        <Phone className="w-4 h-4" /> 1900 1234
                                    </a>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>

            <Footer />
        </div>
    );
}