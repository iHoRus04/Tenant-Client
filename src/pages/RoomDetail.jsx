import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RenterRequestForm from "../components/RenterRequestForm";

export default function RoomDetail() {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showRequestForm, setShowRequestForm] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchRoomDetail = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8000/api/rooms/${id}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success && data.data) {
          setRoom(data.data);
        } else {
          throw new Error("Không tìm thấy phòng");
        }
      } catch (error) { // eslint-disable-line no-unused-vars
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRoomDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          <p className="mt-4 text-gray-600">Đang tải thông tin phòng...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold text-red-800 mb-2">Lỗi</h2>
          <p className="text-red-600">{error}</p>
          <button 
            onClick={() => window.history.back()}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
          >
            Quay lại
          </button>
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold text-yellow-800 mb-2">Không tìm thấy phòng</h2>
          <p className="text-yellow-600">Phòng bạn đang tìm kiếm không tồn tại hoặc không khả dụng.</p>
          <button 
            onClick={() => window.history.back()}
            className="mt-4 px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition"
          >
            Quay lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <button 
          onClick={() => window.history.back()}
          className="flex items-center text-blue-600 hover:text-blue-800 transition"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Quay lại
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
          <h1 className="text-3xl font-bold">{room.name}</h1>
          <p className="mt-2 opacity-90">{room.house?.name || "Nhà không xác định"}</p>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Thông tin phòng */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Thông tin chi tiết</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-700 mb-2">Giá thuê</h3>
                  <p className="text-2xl font-bold text-blue-600">
                    {room.price ? new Intl.NumberFormat('vi-VN').format(room.price) : "Liên hệ"} đ/tháng
                  </p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-700 mb-2">Diện tích</h3>
                  <p className="text-xl font-semibold text-gray-800">
                    {room.area ? `${room.area} m²` : "Không xác định"}
                  </p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-700 mb-2">Tầng</h3>
                  <p className="text-xl font-semibold text-gray-800">
                    {room.floor ? `Tầng ${room.floor}` : "Không xác định"}
                  </p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-700 mb-2">Trạng thái</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    room.status === 'available' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {room.status === 'available' ? 'Còn trống' : 'Đã thuê'}
                  </span>
                </div>
              </div>

              {/* Mô tả */}
              {room.description && (
                <div className="mt-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Mô tả</h3>
                  <p className="text-gray-600 whitespace-pre-line">{room.description}</p>
                </div>
              )}
            </div>

            {/* Thông tin nhà và nút hành động */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Thông tin nhà</h2>
              
              {room.house && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-700">Tên nhà</h3>
                    <p className="text-gray-800">{room.house.name}</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-700">Địa chỉ</h3>
                    <p className="text-gray-800">{room.house.address}</p>
                  </div>
                  
                  {room.house.description && (
                    <div>
                      <h3 className="font-semibold text-gray-700">Mô tả</h3>
                      <p className="text-gray-800">{room.house.description}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Nút hành động */}
              <div className="mt-8 space-y-3">
                <button 
                  onClick={() => setShowRequestForm(true)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                >
                  Gửi yêu cầu thuê
                </button>
                
                <button className="w-full border border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-3 px-4 rounded-lg transition duration-300">
                  Liên hệ chủ nhà
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form gửi yêu cầu thuê - hiển thị dưới dạng modal */}
      {showRequestForm && (
        <RenterRequestForm 
          room={room} 
          onClose={() => setShowRequestForm(false)} 
        />
      )}
    </div>
  );
}