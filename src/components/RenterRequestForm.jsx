// import { useState } from "react";
// import { useParams } from "react-router-dom";

// export default function RenterRequestForm({ room, onClose }) {
//   const { id } = useParams();
//   const [formData, setFormData] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     message: "",
//     room_id: id || room?.id || ""
//   });
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setSuccess(false);

//     try {
//       const response = await fetch("http://localhost:8000/api/renter-request", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData)
//       });

//       const data = await response.json();

//       if (data.success) {
//         setSuccess(true);
//         // Reset form
//         setFormData({
//           name: "",
//           phone: "",
//           email: "",
//           message: "",
//           room_id: id || room?.id || ""
//         });
//         // Close form after 2 seconds
//         setTimeout(() => {
//           onClose();
//         }, 2000);
//       } else {
//         setError(data.message || "Có lỗi xảy ra khi gửi yêu cầu");
//       }
//     } catch (error) {
//       console.error("Error submitting request:", error);
//       setError("Không thể kết nối đến máy chủ. Vui lòng thử lại sau.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//       <div className="bg-white rounded-lg max-w-md w-full p-6">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-bold">Gửi yêu cầu thuê phòng</h2>
//           <button 
//             onClick={onClose}
//             className="text-gray-500 hover:text-gray-700"
//           >
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>

//         {room && (
//           <div className="mb-4 p-3 bg-gray-100 rounded">
//             <p className="font-medium">Phòng: {room.name}</p>
//             <p className="text-sm text-gray-600">Giá: {room.price?.toLocaleString()} VNĐ/tháng</p>
//           </div>
//         )}

//         {success ? (
//           <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
//             <p>Yêu cầu của bạn đã được gửi thành công! Chủ nhà sẽ liên hệ bạn sớm.</p>
//           </div>
//         ) : (
//           <form onSubmit={handleSubmit}>
//             <div className="mb-4">
//               <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
//                 Họ và tên <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 id="name"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 placeholder="Nhập họ và tên của bạn"
//               />
//             </div>

//             <div className="mb-4">
//               <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
//                 Số điện thoại <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="tel"
//                 id="phone"
//                 name="phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 placeholder="Nhập số điện thoại của bạn"
//               />
//             </div>

//             <div className="mb-4">
//               <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 placeholder="Nhập địa chỉ email của bạn"
//               />
//             </div>

//             <div className="mb-4">
//               <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
//                 Tin nhắn
//               </label>
//               <textarea
//                 id="message"
//                 name="message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 rows={4}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 placeholder="Bạn có muốn thêm thông tin gì không?"
//               ></textarea>
//             </div>

//             {error && (
//               <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
//                 {error}
//               </div>
//             )}

//             <div className="flex justify-end space-x-3">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 Hủy
//               </button>
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
//               >
//                 {loading ? "Đang gửi..." : "Gửi yêu cầu"}
//               </button>
//             </div>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// }