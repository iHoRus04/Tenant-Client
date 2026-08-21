import React from 'react';
import { useNavigate } from 'react-router-dom';
import { STORAGE_BASE_URL } from '../config';

export default function HouseCard({ house }) {
  const navigate = useNavigate();
  // Kiểm tra house có tồn tại không
  if (!house) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer border border-gray-100">
      {/* Image or Placeholder */}
      <div className="relative h-48 overflow-hidden">
        {house.image ? (
          <img 
            src={`${STORAGE_BASE_URL}/${house.image}`} 
            alt={house.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <span className="text-gray-500 text-lg font-medium">No Image</span>
          </div>
        )}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow-md">
          Nhà nguyên căn
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-blue-600 transition-colors">
          {house.name || "Unnamed House"}
        </h3>
        
        <div className="flex items-center gap-2 text-gray-600 mb-4">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-sm truncate">{house.address || "No address"}</span>
        </div>

        
        <div>
          <div className="text-sm text-gray-500">
            Mô tả: {house.description || "Chưa có mô tả"}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
         
          <button     onClick={(e) => {
                                        e.stopPropagation();
                                        navigate(`/houses/${house.id}`);
                                    }} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2.5 rounded-lg hover:shadow-lg transition-all duration-300 text-sm font-bold">
            Xem chi tiết
          </button>
        </div>
      </div>
    </div>
  );
}