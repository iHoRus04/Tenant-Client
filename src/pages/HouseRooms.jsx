import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, ArrowLeft, Home, Square, ArrowRight, Building } from 'lucide-react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import { API_BASE_URL } from "../config";

export default function HouseRooms() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [house, setHouse] = useState(null);
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            setLoading(true);
            try {
                // Fetch house details
                const housesRes = await fetch(`${API_BASE_URL}/houses`);
                const housesData = await housesRes.json();
                const found = housesData.data.find(h => h.id == id);
                setHouse(found);

                // Fetch rooms for this house
                const roomsRes = await fetch(`${API_BASE_URL}/houses/${id}/rooms`);
                const roomsData = await roomsRes.json();
                setRooms(roomsData.data || []);
            } catch (error) {
                console.error("Error loading data:", error);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, [id]);

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800">
            <Header />
            
            <main className="flex-grow pt-24 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Back Button */}
                    <div className="mb-8">
                        <button 
                            onClick={() => navigate('/')}
                            className="group flex items-center text-slate-500 hover:text-emerald-600 transition-colors font-medium"
                        >
                            <div className="bg-white p-2 rounded-full shadow-sm border border-slate-200 group-hover:border-emerald-200 group-hover:bg-emerald-50 transition-all mr-3">
                                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                            </div>
                            Quay lại danh sách
                        </button>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
                            <p className="text-slate-500 font-medium">Đang tải dữ liệu...</p>
                        </div>
                    ) : (
                        <>
                            {/* House Info Card */}
                            <div className="bg-white rounded-[2rem] shadow-xl shadow-emerald-900/5 p-8 mb-12 border border-slate-100 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex flex-col md:flex-row md:items-center gap-6">
                                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20 shrink-0">
                                            <Home className="w-8 h-8 text-white" />
                                        </div>
                                        <div>
                                            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
                                                {house?.name || "Đang cập nhật tên..."}
                                            </h1>
                                            <div className="flex items-center text-slate-500 font-medium text-lg">
                                                <MapPin className="w-5 h-5 mr-2 text-emerald-500" />
                                                {house?.address || "Đang cập nhật địa chỉ..."}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {house?.description && (
                                        <div className="mt-6 pt-6 border-t border-slate-100">
                                            <p className="text-slate-600 leading-relaxed max-w-4xl">
                                                {house.description}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Rooms Grid */}
                            <div>
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                                        Danh sách phòng trống
                                        <span className="bg-emerald-100 text-emerald-700 text-sm font-bold px-3 py-1 rounded-full">
                                            {rooms.length}
                                        </span>
                                    </h2>
                                </div>

                                {rooms.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                        {rooms.map(room => (
                                            <div 
                                                key={room.id} 
                                                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-emerald-900/10 transition-all duration-300 border border-slate-100 hover:border-emerald-200 cursor-pointer flex flex-col h-full"
                                                onClick={() => navigate(`/rooms/${room.id}`)}
                                            >
                                                {/* Header */}
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className="bg-emerald-50 p-3 rounded-xl group-hover:bg-emerald-100 transition-colors">
                                                        <Building className="w-6 h-6 text-emerald-600" />
                                                    </div>
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full uppercase tracking-wide">
                                                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                                                        Sẵn sàng
                                                    </span>
                                                </div>

                                                {/* Content */}
                                                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                                                    {room.name}
                                                </h3>
                                                
                                                <div className="space-y-3 mb-6 flex-grow">
                                                    <div className="flex items-center justify-between text-sm py-2 border-b border-slate-50">
                                                        <span className="text-slate-500 flex items-center gap-2">
                                                            <Square className="w-4 h-4" /> Diện tích
                                                        </span>
                                                        <span className="font-semibold text-slate-700">
                                                            {room.area ? `${room.area} m²` : "---"}
                                                        </span>
                                                    </div>
                                                    
                                                    <div className="flex items-center justify-between text-sm py-2 border-b border-slate-50">
                                                        <span className="text-slate-500">Giá thuê</span>
                                                        <span className="font-bold text-lg text-emerald-600">
                                                            {room.price ? new Intl.NumberFormat('vi-VN').format(room.price) : "Liên hệ"} ₫
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Action */}
                                                <button className="w-full py-3 bg-white border-2 border-emerald-500 text-emerald-600 font-bold rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-all flex items-center justify-center gap-2">
                                                    Xem chi tiết <ArrowRight className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="bg-white rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center">
                                        <div className="inline-flex p-4 bg-slate-50 rounded-full mb-4">
                                            <Home className="w-8 h-8 text-slate-400" />
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Chưa có phòng trống</h3>
                                        <p className="text-slate-500 max-w-md mx-auto mb-8">
                                            Hiện tại nhà này chưa cập nhật danh sách phòng trống. Vui lòng quay lại sau hoặc liên hệ chủ nhà.
                                        </p>
                                        <button 
                                            onClick={() => navigate('/')}
                                            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-emerald-600/20"
                                        >
                                            Khám phá nhà khác
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}