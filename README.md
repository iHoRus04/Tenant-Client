# Tenant Client - Giao diện Khách thuê & Tìm trọ

Ứng dụng Web dành cho khách thuê nhà và người tìm trọ trong **Hệ thống Quản lý Cho thuê Nhà (Rental Management System)**. Dự án được xây dựng bằng React 19, Vite, Tailwind CSS và tích hợp sẵn proxy kết nối với Backend API.

---

## 📋 Mục lục
- [Yêu cầu hệ thống](#-yêu-cầu-hệ-thống)
- [Hướng dẫn cài đặt](#-hướng-dẫn-cài-đặt)
- [Chạy ứng dụng](#-chạy-ứng-dụng)
- [Các câu lệnh khả dụng](#-các-câu-lệnh-khả-dụng)
- [Cấu hình Backend API & Proxy](#-cấu-hình-backend-api--proxy)
- [Cấu trúc thư mục](#-cấu-trúc-thư-mục)
- [Xử lý sự cố](#-xử-lý-sự-cố)

---

## 💻 Yêu cầu hệ thống

Trước khi bắt đầu, hãy đảm bảo máy tính của bạn đã cài đặt các công cụ sau:

- **Node.js**: Phiên bản `>= 18.x` (Khuyên dùng `v18.x` hoặc `v20.x LTS`)
- **npm**: Phiên bản `>= 9.x` (Đi kèm sẵn với Node.js) hoặc **yarn** / **pnpm**
- **Git**
- **Backend API Server**: Chạy tại `http://127.0.0.1:8000` (ví dụ: Laravel Backend)

---

## 🛠️ Hướng dẫn cài đặt

### Bước 1: Clone Repository
Mở terminal và tải mã nguồn về máy:
```bash
git clone https://github.com/iHoRus04/Tenant-Client.git
cd Tenant-Client
```

### Bước 2: Cài đặt các gói phụ thuộc (Dependencies)
Chạy lệnh sau để tải và cài đặt các thư viện cần thiết:
```bash
npm install
```

---

## 🚀 Chạy ứng dụng

### Môi trường Phát triển (Development Mode)
Khởi chạy máy chủ phát triển local:
```bash
npm run dev
```

Sau khi lệnh khởi chạy thành công, mở trình duyệt và truy cập:
👉 **`http://127.0.0.1:5174`** hoặc **`http://localhost:5174`**

---

## 📜 Các câu lệnh khả dụng (Scripts)

| Câu lệnh | Mô tả |
| :--- | :--- |
| `npm run dev` | Khởi chạy Vite Dev Server tại cổng `5174` với tính năng Hot Module Replacement (HMR). |
| `npm run build` | Đóng gói ứng dụng cho môi trường sản phẩm (Production) vào thư mục `dist`. |
| `npm run preview` | Khởi chạy máy chủ xem thử (Preview) bản build production local. |
| `npm run lint` | Kiểm tra cú pháp và chất lượng mã nguồn bằng ESLint. |

---

## 🌐 Cấu hình Backend API & Proxy

Ứng dụng được cấu hình Proxy sẵn trong file `vite.config.js`:
- Tất cả các request có tiền tố `/api` từ giao diện sẽ được tự động proxy sang backend tại: **`http://127.0.0.1:8000`**.
- Hỗ trợ chuyển tiếp Cookie giữa Frontend và Backend để phục vụ xác thực (Authentication/Session).

```js
// vite.config.js (Trích đoạn cấu hình server)
server: {
  host: '127.0.0.1',
  port: 5174,
  proxy: {
    '/api': {
      target: 'http://127.0.0.1:8000',
      changeOrigin: true,
      secure: false,
    }
  }
}
```

> **Lưu ý**: Hãy chắc chắn rằng dịch vụ Backend (Laravel / Node.js API) đang hoạt động ở địa chỉ `http://127.0.0.1:8000` trước khi thực hiện gửi yêu cầu hay tải dữ liệu.

---

## 📂 Cấu trúc thư mục

```text
Tenant-Client/
├── public/                # Tài nguyên tĩnh công khai
├── src/
│   ├── assets/            # Hình ảnh, biểu tượng tĩnh
│   ├── components/        # Component giao diện tái sử dụng
│   │   ├── Header.jsx           # Thanh điều hướng header
│   │   ├── Footer.jsx           # Chân trang footer
│   │   ├── HouseCard.jsx        # Thẻ hiển thị nhà trọ
│   │   ├── RoomCard.jsx         # Thẻ hiển thị phòng trọ
│   │   └── RenterRequestForm.jsx# Form gửi yêu cầu thuê phòng
│   ├── pages/             # Các trang (Pages / Views) chính
│   │   ├── LandingPage.jsx      # Trang chủ giới thiệu
│   │   ├── Houses.jsx           # Danh sách nhà trọ
│   │   ├── HouseRooms.jsx       # Danh sách phòng thuộc nhà trọ
│   │   └── RoomDetail.jsx       # Chi tiết phòng trọ
│   ├── App.jsx            # Cấu hình Định tuyến (Routes)
│   ├── main.jsx           # Entry point của React App
│   └── index.css          # Stylesheets tổng & Tailwind imports
├── eslint.config.js       # Cấu hình kiểm tra mã nguồn ESLint
├── index.html             # Khung HTML gốc
├── package.json           # Khai báo dependencies & npm scripts
├── tailwind.config.js     # Cấu hình Tailwind CSS
└── vite.config.js         # Cấu hình Vite & API Proxy
```

---

## 🔧 Xử lý sự cố (Troubleshooting)

1. **Lỗi kết nối Backend (CORS / 404 / 500 khi gọi API)**
   - Kiểm tra xem Backend Server tại `http://127.0.0.1:8000` đã được bật chưa.
   - Nếu bạn đổi cổng của Backend, hãy cập nhật lại tham số `target` trong file `vite.config.js`.

2. **Cổng 5174 đã bị chiếm dụng (Port in use)**
   - Vite sẽ tự động đề xuất chuyển sang cổng tiếp theo (ví dụ: `5175`). Bạn có thể thay đổi cổng cố định trong `vite.config.js`.

3. **Lỗi sau khi cập nhật các gói thư viện (`node_modules`)**
   - Xóa thư mục `node_modules` và file `package-lock.json`, sau đó cài đặt lại:
     ```bash
     rm -rf node_modules package-lock.json
     npm install
     ```

