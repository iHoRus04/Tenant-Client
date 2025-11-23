export default function HouseCard({ house }) {
  // Kiểm tra house có tồn tại không
  if (!house) {
    return null;
  }

  return (
    <div className="p-4 border rounded-xl shadow hover:shadow-lg transition">
      {/* Placeholder khi không có ảnh */}
      <div className="w-full h-40 bg-gray-200 rounded-md flex items-center justify-center">
        <span className="text-gray-500">No Image</span>
      </div>
      <h2 className="mt-3 text-xl font-semibold">{house.name || "Unnamed House"}</h2>
      <p className="text-gray-600">{house.address || "No address"}</p>
    </div>
  );
}