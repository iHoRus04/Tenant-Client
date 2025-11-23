import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HouseCard from "../components/HouseCard";

export default function Houses() {
  const navigate = useNavigate();
  const [houses, setHouses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/houses")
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
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Danh sách nhà</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {houses.map((house) => (
          <div 
            key={house.id} 
            onClick={() => navigate(`/houses/${house.id}`)}
            className="cursor-pointer"
          >
            <HouseCard house={house} />
          </div>
        ))}
      </div>
    </div>
  );
}