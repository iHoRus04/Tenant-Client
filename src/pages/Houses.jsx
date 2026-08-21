import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HouseCard from "../components/HouseCard";
import { Search, MapPin, DollarSign } from 'lucide-react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import { API_BASE_URL } from "../config";


export default function Houses() {
  const navigate = useNavigate();
  const [houses, setHouses] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/houses`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("API Response:", data); // Thêm log để kiểm tra response
        // Kiểm tra nếu data.success là true và data.data là mảng
        if (data.success && Array.isArray(data.data)) {
          setHouses(data.data);
        } else {
          // Nếu không phải mảng, set houses là mảng rỗng
          setHouses([]);
        }
      })
      .catch((error) => {
        console.error("Error fetching houses:", error);
        // Trong trường hợp lỗi, set houses là mảng rỗng
        setHouses([]);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-6 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Danh sách nhà
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Khám phá hàng ngàn phòng trọ chất lượng, giá cả phải chăng đang chờ bạn
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 max-w-4xl mx-auto border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Tìm kiếm nhà trọ</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <MapPin className="w-5 h-5" />
              </div>
              <input 
                type="text" 
                placeholder="Chọn quận/huyện" 
                className="w-full pl-10 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm hover:shadow-md"
              />
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <DollarSign className="w-5 h-5" />
              </div>
              <select className="w-full pl-10 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm hover:shadow-md appearance-none bg-white">
                <option>Mức giá</option>
                <option>Dưới 2 triệu</option>
                <option>2 - 4 triệu</option>
                <option>4 - 6 triệu</option>
                <option>Trên 6 triệu</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            <button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-4 rounded-xl hover:shadow-xl transition-all duration-300 font-bold flex items-center justify-center gap-2 transform hover:scale-[1.02] shadow-lg">
              <Search className="w-5 h-5" />
              Tìm kiếm
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {houses.map((house) => (
            <div 
              key={house.id} 
              onClick={() => navigate(`/houses/${house.id}`)}
              className="transform transition-all duration-300 hover:scale-[1.02]"
            >
              <HouseCard house={house} />
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}