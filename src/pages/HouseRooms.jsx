import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function HouseRooms() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [house, setHouse] = useState(null);
    const [rooms, setRooms] = useState([]);

    useEffect(() => {
        async function loadData() {
            try {
                // Lấy danh sách nhà
                const housesRes = await fetch("http://localhost:8000/api/houses");
                const housesData = await housesRes.json();
                
                // Lấy đúng object chứa nhà
                const found = housesData.data.find(h => h.id == id);
                setHouse(found);

                // Lấy danh sách phòng
                const roomsRes = await fetch(`http://localhost:8000/api/houses/${id}/rooms`);
                const roomsData = await roomsRes.json();

                // Lấy đúng array trong data
                setRooms(roomsData.data);
            } catch (error) {
                console.error("Error loading data:", error);
            }
        }

        loadData();
    }, [id]);

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="mb-6">
                <button 
                    onClick={() => navigate('/')}
                    className="flex items-center text-blue-600 hover:text-blue-800 transition"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Quay lại danh sách nhà
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Phòng trống tại {house?.name || "Nhà không xác định"}
                </h1>
                <p className="text-gray-600">{house?.address || ""}</p>
            </div>

            {rooms.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rooms.map(room => (
                        <div 
                            key={room.id} 
                            className="bg-white rounded-xl shadow-md hover:shadow-lg transition cursor-pointer border border-gray-100"
                            onClick={() => navigate(`/rooms/${room.id}`)}
                        >
                            <div className="p-6">
                                <div className="flex justify-between items-start">
                                    <h3 className="text-xl font-bold text-gray-800">{room.name}</h3>
                                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                                        Còn trống
                                    </span>
                                </div>
                                
                                <div className="mt-4 space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Giá:</span>
                                        <span className="font-semibold text-blue-600">
                                            {room.price ? new Intl.NumberFormat('vi-VN').format(room.price) : "Liên hệ"}₫/tháng
                                        </span>
                                    </div>
                                    
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Diện tích:</span>
                                        <span className="font-medium">
                                            {room.area ? `${room.area} m²` : "Không xác định"}
                                        </span>
                                    </div>
                                    
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Tầng:</span>
                                        <span className="font-medium">
                                            {room.floor ? `Tầng ${room.floor}` : "Không xác định"}
                                        </span>
                                    </div>
                                </div>
                                
                                <button 
                                    className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        navigate(`/rooms/${room.id}`);
                                    }}
                                >
                                    Xem chi tiết
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
                    <svg className="w-16 h-16 mx-auto text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <h3 className="mt-4 text-xl font-semibold text-yellow-800">Không có phòng trống</h3>
                    <p className="mt-2 text-yellow-600">
                        Hiện tại không có phòng trống nào tại nhà này. Vui lòng quay lại sau hoặc liên hệ chủ nhà để biết thêm thông tin.
                    </p>
                    <button 
                        onClick={() => navigate('/')}
                        className="mt-4 px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition"
                    >
                        Xem danh sách nhà khác
                    </button>
                </div>
            )}
        </div>
    );
}