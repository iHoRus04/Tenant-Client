import React from 'react';
import { MapPin, Square, Layers, Building } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RoomCard({ room }) {
  const navigate = useNavigate();
  if (!room) return null;

  // Format price to VND
  const formatPrice = (price) => {
    if (!price) return 'Liên hệ';
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    return new Intl.NumberFormat('vi-VN').format(numPrice);
  };

  // Get status display config
  const getStatusConfig = (status) => {
    switch(status) {
      case 'available': 
        return { label: 'Còn phòng', bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200' };
      case 'occupied': 
        return { label: 'Đã thuê', bg: 'bg-slate-100', text: 'text-slate-500', border: 'border-slate-200' };
      case 'maintenance': 
        return { label: 'Bảo trì', bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-200' };
      default: 
        return { label: 'Sắp có', bg: 'bg-teal-50', text: 'text-teal-600', border: 'border-teal-100' };
    }
  };

  const statusConfig = getStatusConfig(room.status || 'available');

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-300 border border-slate-100 hover:border-emerald-200 overflow-hidden flex flex-col h-full cursor-pointer">
      {/* Image Section */}
      <div className="relative h-52 overflow-hidden bg-slate-100">
        {room.image ? (
          <img 
            src={room.image} 
            alt={room.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-50">
            <Building className="w-12 h-12 opacity-50" />
          </div>
        )}
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {room.verified && (
            <div className="bg-white/90 backdrop-blur-sm text-emerald-600 px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
              <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
              Xác thực
            </div>
          )}
        </div>
        
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold shadow-sm border bg-white/90 backdrop-blur-sm ${statusConfig.text} ${statusConfig.border}`}>
          {statusConfig.label}
        </div>
      </div>
      
      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Title & House */}
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors line-clamp-1 mb-1">
            {room.name || "Phòng trọ chưa đặt tên"}
          </h3>
          <div className="flex items-center text-slate-500 text-sm">
            <Building className="w-3.5 h-3.5 mr-1.5" />
            <span className="truncate">{room.house?.name || "Đang cập nhật"}</span>
          </div>
        </div>
        
        {/* Address */}
        <div className="flex items-start gap-2 text-slate-500 text-sm mb-2 min-h-[40px]">
          <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-500" />
          <span className="line-clamp-2">{room.house?.address || "Địa chỉ đang cập nhật..."}</span>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-3 mb-5 py-4 border-t border-b border-slate-50 bg-slate-50/50 rounded-xl px-3">
          <div className="flex items-center gap-2 text-slate-600">
            <Square className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-medium">{room.area ? `${room.area}m²` : "---"}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Layers className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-medium">{room.floor ? `Tầng ${room.floor}` : "---"}</span>
          </div>
          
        </div>
        

        {/* Footer: Price & Action */}
        <div className="mt-auto flex items-center justify-between gap-4">
          <div>
            <div className="text-xl font-extrabold text-emerald-600">
              {formatPrice(room.price)} <span className="text-sm font-medium text-slate-400">₫</span>
            </div>
            <div className="text-xs text-slate-400 font-medium">mỗi tháng</div>
          </div>
          
          <button 
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-sm transform active:scale-95 ${
              room.status === 'available'
                ? 'bg-slate-900 text-white hover:bg-emerald-600 hover:shadow-emerald-200'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
             onClick={(e) => {
                                        e.stopPropagation();
                                        navigate(`/rooms/${room.id}`);
                                    }} 
            disabled={room.status !== 'available'}
          >
            {room.status === 'available' ? 'Xem ngay' : 'Đã thuê'}
          </button>
        </div>
      </div>
    </div>
  );
}