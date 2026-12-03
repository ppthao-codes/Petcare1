# PETCARE WEBSITE - HỆ THỐNG QUẢN LÝ VÀ CHĂM SÓC THÚ CƯNG (XAMPP / MYSQL)

> **Đồ Án Công Nghệ Thông Tin / Final Web Application Project**  
> **Kiến trúc**: Frontend Prototype (HTML5 + CSS3 + ES6 JS + Bootstrap 5 + localStorage Data Layer) & Standalone Relational MySQL / XAMPP / MariaDB Database (`petcare_db`).

---

## I. HƯỚNG DẪN IMPORT CƠ SỞ DỮ LIỆU VÀO XAMPP / PHPMYADMIN

### 1. Các bước import Database trong XAMPP:
1. Mở ứng dụng **XAMPP Control Panel** và nhấn nút **Start** ở 2 dịch vụ:
   - **Apache**
   - **MySQL**
2. Mở trình duyệt web và truy cập vào **phpMyAdmin**:  
   `http://localhost/phpmyadmin/`
3. Chọn thẻ **Import (Nhập)** ở menu phía trên.
4. Nhấn **Choose File (Chọn tệp)** và dẫn đến đường dẫn:  
   `D:\Petcare1\database\petcare.sql`
5. Cuối trang nhấn nút **Go (Thực hiện)**.
6. Hệ thống sẽ tự động tạo cơ sở dữ liệu `petcare_db` chứa **18 bảng chuẩn hóa**, các View báo cáo (`v_appointment_details`, `v_revenue_summary`), Stored Procedure (`sp_GetCustomerStats`) và hơn **100+ câu lệnh INSERT dữ liệu mẫu**.

---

## II. GIỚI THIỆU ĐỀ TÀI & MỤC TIÊU HỆ THỐNG

### 1. Giới thiệu đề tài
Hệ thống **PetCare** được xây dựng như một **Hệ sinh thái chăm sóc thú cưng toàn diện** chứ không chỉ đơn thuần là một website đặt lịch khám. Hệ thống kết hợp đầy đủ giữa dịch vụ y tế y khoa thú y, làm đẹp Spa Grooming, khách sạn lưu trú VIP, dịch vụ đưa đón tận nhà, mua bán thú cưng thuần chủng và siêu thị đồ dùng - thức ăn thú cưng trực tuyến.

### 2. Mục tiêu hệ thống
- **Dành cho Khách hàng (Customer)**: Dễ dàng quản lý hồ sơ sức khỏe thú cưng, đặt lịch dịch vụ y tế/spa/đưa đón, theo dõi lịch tiêm phòng & tái khám, mua sắm phụ kiện/thức ăn, theo dõi đơn hàng và gửi đánh giá phản hồi.
- **Dành cho Quản trị viên (Admin)**: Quản lý tổng thể khách hàng, thú cưng, xác nhận & chuyển trạng thái lịch hẹn, xử lý đơn hàng, duyệt đánh giá, và theo dõi các chỉ số thống kê doanh thu hệ thống.

---

## III. DANH SÁCH CHỨC NĂNG HỆ THỐNG (19 NHÓM CHỨC NĂNG)

1. **Quản lý thông tin khách hàng**: Đăng ký, đăng nhập, phân quyền CUSTOMER/ADMIN, hồ sơ cá nhân, đổi mật khẩu.
2. **Quản lý thông tin thú cưng**: Hồ sơ thú cưng, giống, tuổi, cân nặng, màu sắc, tình trạng sức khỏe.
3. **Đặt lịch khám/chăm sóc thú cưng**: Chọn thú cưng, dịch vụ, ngày giờ, chọn bác sĩ, chọn hình thức đưa đón.
4. **Quản lý hồ sơ khám bệnh**: Lịch sử thăm khám y tế, triệu chứng, chẩn đoán, phương pháp điều trị, đơn thuốc và ngày tái khám.
5. **Quản lý tiêm phòng**: Lịch sử vắc xin, cảnh báo tự động khi thú cưng sắp đến hạn hoặc quá hạn tiêm nhắc lại.
6. **Quản lý dịch vụ Spa & Grooming**: Cắt tỉa lông tạo kiểu, tắm mượt, vệ sinh tai móng, nhuộm lông nghệ thuật.
7. **Quản lý dịch vụ lưu trú**: Khách sạn thú cưng phòng máy lạnh VIP 24/7, chế độ ăn dinh dưỡng.
8. **Quản lý vận chuyển thú cưng**: Đưa đón tận nhà, vận chuyển liên tỉnh trong nước và hỗ trợ xuất nhập cảnh.
9. **Bán thú cưng (Pet Sales)**: Danh sách chó/mèo thuần chủng đang bán, nguồn gốc xuất xứ, tình trạng tiêm chủng.
10. **Bán thức ăn và đồ dùng thú cưng**: Siêu thị thức ăn hạt, pate, bánh thưởng, sữa bột, đồ chơi, bát ăn, chuồng trại, cát vệ sinh.
11. **Giỏ hàng trực tuyến**: Tăng giảm số lượng, tính tạm tính, phí vận chuyển và xóa sản phẩm.
12. **Thanh toán COD & QR Code**: Lựa chọn thanh toán khi nhận hàng (COD) hoặc quét mã QR Code chuyển khoản tự động.
13. **Quản lý hóa đơn & đơn hàng**: Lưu vết mã hóa đơn, mã đơn hàng, trạng thái thanh toán và lịch sử mua sắm.
14. **Đánh giá và feedback**: Đánh giá số sao 1–5, nhận xét dịch vụ thực tế từ khách hàng.
15. **Tin tức và cẩm nang**: Cẩm nang y khoa thú y, bài viết hướng dẫn chăm sóc chó mèo từ chuyên gia.
16. **Trang giới thiệu PetCare**: Lịch sử hình thành (Timeline 2020-2026), sứ mệnh, tầm nhìn, giá trị cốt lõi, đội ngũ bác sĩ (4 BS) và nhân viên spa (4 NV).
17. **Trang quản trị Admin Dashboard**: Thống kê số lượng khách hàng, thú cưng, lịch hẹn hôm nay, doanh thu, quản lý CRUD và chuyển trạng thái đơn hàng/lịch hẹn.
18. **Tìm kiếm & lọc dữ liệu**: Tìm kiếm toàn hệ thống (Global Search), lọc sản phẩm theo giá, danh mục và loài thú cưng.
19. **Responsive đa thiết bị**: Tối ưu hiển thị hoàn hảo trên Máy tính Desktop (1200px+), Tablet (768px–1199px) và Mobile (<768px).

---

## IV. CÔNG NGHỆ BẮT BUỘC & LƯU Ý KIẾN TRÚC DỮ LIỆU

### 1. Công nghệ sử dụng
- **IDE**: Visual Studio Code
- **Local Server & CSDL**: XAMPP, phpMyAdmin, MariaDB 10.4+ / MySQL 8.0+
- **Frontend**: HTML5, CSS3, JavaScript ES6+, Bootstrap 5, Bootstrap Icons

### 2. Giải thích kiến trúc Data & Prototype Pattern
> *"Phiên bản hiện tại là Frontend Prototype sử dụng localStorage/sessionStorage để mô phỏng nghiệp vụ; MySQL được thiết kế độc lập trong file petcare.sql."*

Code JavaScript được thiết kế chuẩn mực theo mô hình layered:
`UI (HTML Pages) -> JavaScript Logic Modules (auth.js, pets.js, appointments.js...) -> Storage Layer (storage.js)`

Khi có backend API (Java Servlet / Spring Boot / Node.js) trong tương lai, chỉ cần thay lớp `storage.js` bằng các lệnh fetch/axios call API mà không cần sửa đổi cấu trúc giao diện HTML/CSS.

---

## V. CẤU TRÚC FOLDER PROJECT (`D:\Petcare1`)

```
D:\Petcare1\
├── CSS/                  # 16 File CSS thiết kế hệ thống Mint Green (#14b8a6) & Responsive
├── JS/                   # 18 Module JavaScript quản lý Storage, Auth, Đặt lịch, Giỏ hàng, Admin...
├── images/               # Thư mục chứa hình ảnh dịch vụ, sản phẩm, thú cưng, bác sĩ, banner
├── GioiThieu/            # gioi-thieu.html & lich-su.html (Timeline 2020-2026)
├── TinTuc/               # tin-tuc.html & chi-tiet-tin.html (Cẩm nang thú cưng)
├── pages/                # 17 Trang HTML chính (Trang chủ, Đặt lịch, Thú cưng, Shop, Cart, Checkout, Admin...)
├── database/             # petcare.sql (CSDL XAMPP / MySQL 18 bảng, Views, Procedures & dữ liệu mẫu)
└── README.md             # Tài liệu hướng dẫn đồ án chi tiết
```

---

## VI. TÀI KHOẢN DEMO HỆ THỐNG

| Vai Trò | Email | Mật Khẩu | Quyền Truy Cập |
| :--- | :--- | :--- | :--- |
| **ADMIN (Quản Trị Viên)** | `admin@petcare.vn` | `123456` | Toàn quyền Admin Dashboard (`pages/admin.html`), duyệt lịch hẹn, đơn hàng, người dùng |
| **CUSTOMER (Khách Hàng)** | `user@petcare.vn` | `123456` | Đặt lịch, quản lý thú cưng cá nhân, xem bệnh án, tiêm phòng, mua sắm giỏ hàng |

---

## VII. MÔ HÌNH QUAN HỆ CƠ SỞ DỮ LIỆU XAMPP (E-R RELATIONSHIPS)

CSDL `petcare_db` gồm **18 bảng** có quan hệ ràng buộc Foreign Key (FK) chặt chẽ:
- `users` (1:N) -> `doctors`
- `users` (1:N) -> `pets`
- `pets` (1:N) -> `appointments` (N:1) -> `services`
- `services` (N:1) -> `service_categories`
- `pets` (1:N) -> `medical_records`
- `pets` (1:N) -> `vaccinations`
- `users` (1:N) -> `orders` (1:N) -> `order_details` (N:1) -> `products`
- `users` (1:N) -> `invoices` (1:N) -> `invoice_details`
- `users` (1:N) -> `reviews` (N:1) -> `services`
- `pets` (1:N) -> `boarding`
- `pets` (1:N) -> `transport`
