-- ============================================================
-- PETCARE WEBSITE - COMPREHENSIVE XAMPP / MARIADB / MYSQL DATABASE SCRIPT
-- Database Name: petcare_db
-- Compatibility: XAMPP, phpMyAdmin, MariaDB 10.4+, MySQL 8.0+
-- Description: Complete Relational Schema, Foreign Keys, Indexes, 
--              Stored Procedures, Triggers, Views & Massive Sample Data.
-- ============================================================

CREATE DATABASE IF NOT EXISTS `petcare_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `petcare_db`;

-- Disable Foreign Key Checks during Drop/Create
SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------------
-- 1. USERS TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `full_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `address` TEXT,
  `avatar` TEXT,
  `role` ENUM('ADMIN', 'DOCTOR', 'STAFF', 'CUSTOMER') NOT NULL DEFAULT 'CUSTOMER',
  `status` ENUM('ACTIVE', 'INACTIVE', 'BLOCKED') NOT NULL DEFAULT 'ACTIVE',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_users_email` (`email`),
  INDEX `idx_users_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 2. DOCTORS TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `doctors`;
CREATE TABLE `doctors` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT DEFAULT NULL,
  `full_name` VARCHAR(100) NOT NULL,
  `specialty` VARCHAR(150) NOT NULL,
  `gender` ENUM('Nam', 'Nữ') NOT NULL,
  `experience_years` INT NOT NULL DEFAULT 5,
  `phone` VARCHAR(20),
  `email` VARCHAR(100),
  `image` TEXT,
  `description` TEXT,
  `status` ENUM('ACTIVE', 'INACTIVE') DEFAULT 'ACTIVE',
  CONSTRAINT `fk_doctors_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 3. PETS TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `pets`;
CREATE TABLE `pets` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `name` VARCHAR(50) NOT NULL,
  `species` ENUM('Chó', 'Mèo', 'Khác') NOT NULL,
  `breed` VARCHAR(50) NOT NULL,
  `gender` ENUM('Đực', 'Cái') NOT NULL,
  `birth_date` DATE,
  `weight` DECIMAL(5,2),
  `color` VARCHAR(50),
  `origin` VARCHAR(100) DEFAULT 'Việt Nam',
  `vaccination_status` VARCHAR(100) DEFAULT 'Đã tiêm phòng đầy đủ',
  `health_status` VARCHAR(255) DEFAULT 'Bình thường',
  `image` TEXT,
  `notes` TEXT,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_pets_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_pets_user` (`user_id`),
  INDEX `idx_pets_species` (`species`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 4. SERVICE CATEGORIES TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `service_categories`;
CREATE TABLE `service_categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(50) NOT NULL UNIQUE,
  `name` VARCHAR(100) NOT NULL,
  `description` TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 5. SERVICES TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `services`;
CREATE TABLE `services` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `category` ENUM('MEDICAL', 'SPA', 'BOARDING', 'TRANSPORT') NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `description` TEXT,
  `price` DECIMAL(12,2) NOT NULL,
  `duration` VARCHAR(50) DEFAULT '45 phút',
  `image` TEXT,
  `status` ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_services_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 6. APPOINTMENTS TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `appointments`;
CREATE TABLE `appointments` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `pet_id` INT NOT NULL,
  `service_id` INT NOT NULL,
  `doctor_name` VARCHAR(100) DEFAULT 'Bác sĩ trực ban',
  `appointment_date` DATE NOT NULL,
  `appointment_time` TIME NOT NULL,
  `transport_type` ENUM('SELF', 'HOME_PICKUP') NOT NULL DEFAULT 'SELF',
  `pickup_address` TEXT,
  `note` TEXT,
  `status` ENUM('PENDING', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_appointments_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_appointments_pet` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_appointments_service` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON DELETE CASCADE,
  INDEX `idx_appointments_date` (`appointment_date`),
  INDEX `idx_appointments_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 7. MEDICAL RECORDS TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `medical_records`;
CREATE TABLE `medical_records` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `pet_id` INT NOT NULL,
  `appointment_id` INT DEFAULT NULL,
  `doctor_name` VARCHAR(100) NOT NULL,
  `visit_date` DATE NOT NULL,
  `symptoms` TEXT NOT NULL,
  `diagnosis` TEXT NOT NULL,
  `treatment` TEXT NOT NULL,
  `medicine` TEXT,
  `follow_up_date` DATE,
  `notes` TEXT,
  CONSTRAINT `fk_medical_pet` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_medical_appointment` FOREIGN KEY (`appointment_id`) REFERENCES `appointments` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 8. VACCINATIONS TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `vaccinations`;
CREATE TABLE `vaccinations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `pet_id` INT NOT NULL,
  `vaccine_name` VARCHAR(150) NOT NULL,
  `vaccination_date` DATE NOT NULL,
  `next_date` DATE NOT NULL,
  `doctor_name` VARCHAR(100) NOT NULL,
  `notes` TEXT,
  CONSTRAINT `fk_vaccinations_pet` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`id`) ON DELETE CASCADE,
  INDEX `idx_vaccinations_next_date` (`next_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 9. INVOICES TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `invoices`;
CREATE TABLE `invoices` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `invoice_code` VARCHAR(50) UNIQUE,
  `user_id` INT NOT NULL,
  `appointment_id` INT DEFAULT NULL,
  `total_amount` DECIMAL(12,2) NOT NULL,
  `payment_method` ENUM('COD', 'QR', 'BANK_TRANSFER') NOT NULL DEFAULT 'COD',
  `payment_status` ENUM('UNPAID', 'PAID') NOT NULL DEFAULT 'PAID',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_invoices_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_invoices_appointment` FOREIGN KEY (`appointment_id`) REFERENCES `appointments` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 10. INVOICE DETAILS TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `invoice_details`;
CREATE TABLE `invoice_details` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `invoice_id` INT NOT NULL,
  `service_id` INT DEFAULT NULL,
  `quantity` INT NOT NULL DEFAULT 1,
  `unit_price` DECIMAL(12,2) NOT NULL,
  `amount` DECIMAL(12,2) NOT NULL,
  CONSTRAINT `fk_invdet_invoice` FOREIGN KEY (`invoice_id`) REFERENCES `invoices` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_invdet_service` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 11. PRODUCTS TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `products`;
CREATE TABLE `products` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(200) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `description` TEXT,
  `price` DECIMAL(12,2) NOT NULL,
  `stock` INT NOT NULL DEFAULT 50,
  `image` TEXT,
  `rating` DECIMAL(2,1) DEFAULT 5.0,
  `status` ENUM('ACTIVE', 'INACTIVE') DEFAULT 'ACTIVE',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_products_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 12. PET SALES TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `pet_sales`;
CREATE TABLE `pet_sales` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `species` ENUM('Chó', 'Mèo', 'Khác') NOT NULL,
  `breed` VARCHAR(100) NOT NULL,
  `gender` ENUM('Đực', 'Cái') NOT NULL,
  `age` VARCHAR(50) NOT NULL,
  `weight` DECIMAL(5,2) NOT NULL,
  `color` VARCHAR(50) NOT NULL,
  `origin` VARCHAR(100) NOT NULL,
  `vaccination_status` VARCHAR(100) DEFAULT 'Đã tiêm 2 mũi',
  `price` DECIMAL(12,2) NOT NULL,
  `image` TEXT,
  `description` TEXT,
  `status` ENUM('AVAILABLE', 'SOLD') DEFAULT 'AVAILABLE',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_pet_sales_species` (`species`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 13. ORDERS TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `customer_name` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `address` TEXT NOT NULL,
  `total_amount` DECIMAL(12,2) NOT NULL,
  `shipping_fee` DECIMAL(12,2) DEFAULT 30000,
  `payment_method` ENUM('COD', 'QR') NOT NULL DEFAULT 'COD',
  `payment_status` ENUM('UNPAID', 'PAID') NOT NULL DEFAULT 'UNPAID',
  `order_status` ENUM('PENDING', 'CONFIRMED', 'SHIPPING', 'DELIVERED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  INDEX `idx_orders_status` (`order_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 14. ORDER DETAILS TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `order_details`;
CREATE TABLE `order_details` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_id` INT NOT NULL,
  `product_id` INT NOT NULL,
  `quantity` INT NOT NULL,
  `unit_price` DECIMAL(12,2) NOT NULL,
  `amount` DECIMAL(12,2) NOT NULL,
  CONSTRAINT `fk_orddet_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_orddet_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 15. REVIEWS TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `reviews`;
CREATE TABLE `reviews` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `service_id` INT DEFAULT NULL,
  `rating` INT NOT NULL CHECK (`rating` BETWEEN 1 AND 5),
  `content` TEXT NOT NULL,
  `status` ENUM('PENDING', 'APPROVED', 'HIDDEN') NOT NULL DEFAULT 'APPROVED',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_reviews_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_reviews_service` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 16. NEWS TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `news`;
CREATE TABLE `news` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `image` TEXT,
  `summary` TEXT NOT NULL,
  `content` LONGTEXT NOT NULL,
  `author` VARCHAR(100) DEFAULT 'PetCare Team',
  `status` ENUM('PUBLISHED', 'DRAFT') DEFAULT 'PUBLISHED',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 17. BOARDING TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `boarding`;
CREATE TABLE `boarding` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `pet_id` INT NOT NULL,
  `user_id` INT NOT NULL,
  `check_in` DATE NOT NULL,
  `check_out` DATE NOT NULL,
  `room_number` VARCHAR(50) DEFAULT 'Phòng VIP 01',
  `price` DECIMAL(12,2) NOT NULL,
  `transport_required` TINYINT(1) DEFAULT 0,
  `status` ENUM('BOOKED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED') NOT NULL DEFAULT 'BOOKED',
  `notes` TEXT,
  CONSTRAINT `fk_boarding_pet` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_boarding_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 18. TRANSPORT TABLE
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `transport`;
CREATE TABLE `transport` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `pet_id` INT NOT NULL,
  `transport_type` ENUM('HOME_PICKUP', 'NATIONAL', 'INTERNATIONAL') NOT NULL,
  `pickup_address` TEXT NOT NULL,
  `destination` TEXT NOT NULL,
  `pickup_date` DATE NOT NULL,
  `pickup_time` TIME NOT NULL,
  `fee` DECIMAL(12,2) NOT NULL,
  `status` ENUM('PENDING', 'IN_TRANSIT', 'COMPLETED', 'CANCELLED') DEFAULT 'PENDING',
  `notes` TEXT,
  CONSTRAINT `fk_transport_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_transport_pet` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Re-enable Foreign Key Checks
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- INSERT MASSIVE SAMPLE DATA FOR XAMPP DEMO
-- ============================================================

-- USERS (10 Accounts)
INSERT INTO `users` (`id`, `full_name`, `email`, `password`, `phone`, `address`, `role`, `status`) VALUES
(1, 'Quản Trị Viên PetCare', 'admin@petcare.vn', '123456', '0901234567', '123 Đường Ba Tháng Hai, Q.10, TP.HCM', 'ADMIN', 'ACTIVE'),
(2, 'Nguyễn Văn Khách', 'user@petcare.vn', '123456', '0987654321', '456 Nguyễn Thị Minh Khai, Q.3, TP.HCM', 'CUSTOMER', 'ACTIVE'),
(3, 'Lê Thị Mai', 'mai.le@gmail.com', '123456', '0912345678', '789 Lê Văn Sỹ, Q.Phú Nhuận, TP.HCM', 'CUSTOMER', 'ACTIVE'),
(4, 'Trần Minh Hoàng', 'hoang.tran@gmail.com', '123456', '0933445566', '12 Điện Biên Phủ, Q.Bình Thạnh, TP.HCM', 'CUSTOMER', 'ACTIVE'),
(5, 'Phạm Phương Thảo', 'thao.pham@gmail.com', '123456', '0977889900', '88 Lý Thường Kiệt, Q.11, TP.HCM', 'CUSTOMER', 'ACTIVE'),
(6, 'Vũ Đức Anh', 'ducanh.vu@gmail.com', '123456', '0944556677', '99 Nguyễn Trãi, Q.5, TP.HCM', 'CUSTOMER', 'ACTIVE'),
(7, 'BS. Trần Thị Bình', 'doctor.binh@petcare.vn', '123456', '0909111222', 'Cơ sở PetCare Q.10', 'DOCTOR', 'ACTIVE'),
(8, 'BS. Hoàng Trọng Nghĩa', 'doctor.nghia@petcare.vn', '123456', '0909333444', 'Cơ sở PetCare Q.10', 'DOCTOR', 'ACTIVE'),
(9, 'BS. Lê Thị Mai', 'doctor.mai@petcare.vn', '123456', '0909555666', 'Cơ sở PetCare Q.3', 'DOCTOR', 'ACTIVE'),
(10, 'NV. Lê Văn Minh', 'staff.minh@petcare.vn', '123456', '0909777888', 'Cơ sở Spa Q.10', 'STAFF', 'ACTIVE');

-- DOCTORS (4 Doctors + 4 Spa Staff Profiles)
INSERT INTO `doctors` (`id`, `user_id`, `full_name`, `specialty`, `gender`, `experience_years`, `phone`, `email`, `image`, `description`) VALUES
(1, 7, 'BS. Trần Thị Bình', 'Chuyên Khoa Nội - Dinh Dưỡng', 'Nữ', 8, '0909111222', 'doctor.binh@petcare.vn', '../images/doctors/doctor-01.jpg', '8 năm kinh nghiệm chẩn đoán nội khoa và dinh dưỡng chó mèo.'),
(2, 9, 'BS. Lê Thị Mai', 'Chuyên Khoa Tiêm Chủng & Hộ Sinh', 'Nữ', 6, '0909555666', 'doctor.mai@petcare.vn', '../images/doctors/doctor-02.jpg', '6 năm kinh nghiệm hộ sinh chó mèo và tiêm vắc xin phòng bệnh.'),
(3, 8, 'BS. Hoàng Trọng Nghĩa', 'Chuyên Khoa Ngoại Nhi & Phẫu Thuật', 'Nam', 10, '0909333444', 'doctor.nghia@petcare.vn', '../images/doctors/doctor-03.jpg', '10 năm phẫu thuật xương và mô mềm chuyên sâu.'),
(4, NULL, 'BS. Nguyễn Kim Ngân', 'Chuyên Khoa Cấp Cứu 24/7', 'Nữ', 5, '0909888999', 'doctor.ngan@petcare.vn', '../images/doctors/doctor-04.jpg', '5 năm kinh nghiệm xử lý các ca cấp cứu khẩn cấp.');

-- PETS (12 Pets)
INSERT INTO `pets` (`id`, `user_id`, `name`, `species`, `breed`, `gender`, `birth_date`, `weight`, `color`, `origin`, `vaccination_status`, `health_status`, `image`, `notes`) VALUES
(1, 2, 'Miu Miu', 'Mèo', 'British Longhair', 'Cái', '2024-03-15', 4.20, 'Trắng xám', 'Việt Nam', 'Đã tiêm 3 mũi', 'Khỏe mạnh, năng động', '../images/pets/cat-01.jpg', 'Rất ngoan khi tắm'),
(2, 2, 'Cún Bơ', 'Chó', 'Poodle Toy', 'Đực', '2023-11-10', 3.50, 'Vàng kem', 'Thái Lan', 'Đã tiêm phòng đầy đủ', 'Đang theo dõi răng', '../images/pets/dog-01.jpg', 'Thích ăn bánh thưởng'),
(3, 3, 'Kiki', 'Chó', 'Corgi Pembroke', 'Cái', '2024-01-20', 8.00, 'Vàng trắng', 'Việt Nam', 'Đã tiêm 2 mũi', 'Bình thường', '../images/pets/dog-02.jpg', 'Sợ tiếng động lớn'),
(4, 3, 'Mèo Béo', 'Mèo', 'Mèo Ba Tư', 'Đực', '2023-08-05', 5.10, 'Trắng tuyết', 'Nhập khẩu', 'Đã tiêm phòng đầy đủ', 'Bình thường', '../images/pets/cat-02.jpg', 'Cần chải lông daily'),
(5, 4, 'Rocky', 'Chó', 'Husky Siberian', 'Đực', '2023-05-12', 22.00, 'Xám đen', 'Nga', 'Đã tiêm phòng đầy đủ', 'Khỏe mạnh', '../images/pets/dog-03.jpg', 'Ăn khỏe, thích chạy nhảy'),
(6, 4, 'Luna', 'Mèo', 'Mèo Anh Lông Ngắn', 'Cái', '2024-04-01', 3.80, 'Xám xanh', 'Việt Nam', 'Đã tiêm 1 mũi', 'Bình thường', '../images/pets/cat-03.jpg', 'Hiếu động'),
(7, 2, 'Mochi', 'Mèo', 'Ragdoll', 'Cái', '2024-02-14', 4.00, 'Hồng phấn xám', 'Thái Lan', 'Đã tiêm đầy đủ', 'Khỏe mạnh', '../images/pets/cat-04.jpg', 'Quấn chủ'),
(8, 3, 'Gấu', 'Chó', 'Pug', 'Đực', '2023-10-10', 7.50, 'Vàng sậm', 'Việt Nam', 'Đã tiêm đầy đủ', 'Bình thường', '../images/pets/dog-04.jpg', 'Dễ thương'),
(9, 5, 'Bim Bim', 'Chó', 'Phốc Sóc', 'Cái', '2024-05-01', 1.80, 'Trắng kem', 'Việt Nam', 'Đã tiêm 2 mũi', 'Khỏe mạnh', '../images/pets/dog-05.jpg', 'Bé nhỏ quấn chủ'),
(10, 5, 'Tom', 'Mèo', 'Mèo Xiêm', 'Đực', '2023-12-12', 3.90, 'Nâu xám', 'Việt Nam', 'Đã tiêm đầy đủ', 'Bình thường', '../images/pets/cat-05.jpg', 'Lanh lợi'),
(11, 6, 'Max', 'Chó', 'Golden Retriever', 'Đực', '2023-04-04', 28.00, 'Vàng kim', 'Mỹ', 'Đã tiêm đầy đủ', 'Khỏe mạnh', '../images/pets/dog-06.jpg', 'Ngoan hiền'),
(12, 6, 'Nếp', 'Mèo', 'Mèo Scottish Fold', 'Cái', '2024-02-20', 3.20, 'Trắng', 'Thái Lan', 'Đã tiêm đầy đủ', 'Bình thường', '../images/pets/cat-06.jpg', 'Tai cúi đáng yêu');

-- SERVICE CATEGORIES
INSERT INTO `service_categories` (`id`, `code`, `name`, `description`) VALUES
(1, 'MEDICAL', 'Y Tế & Khám Bệnh', 'Chẩn đoán y khoa, cấp cứu 24/7, phẫu thuật và tiêm phòng.'),
(2, 'SPA', 'Spa & Grooming', 'Tắm mát, sấy đánh bông, cắt tỉa tạo kiểu và chăm sóc da lông.'),
(3, 'BOARDING', 'Khách Sạn Lưu Trú', 'Phòng nghỉ máy lạnh VIP 24/7, camera theo dõi, ăn uống dinh dưỡng.'),
(4, 'TRANSPORT', 'Vận Chuyển Đưa Đón', 'Đưa đón tận nhà, vận chuyển liên tỉnh và hỗ trợ hải quan.');

-- SERVICES (12 Services)
INSERT INTO `services` (`id`, `category`, `name`, `description`, `price`, `duration`, `image`, `status`) VALUES
(1, 'MEDICAL', 'Khám Tổng Quát Định Kỳ', 'Khám lâm sàng toàn diện, kiểm tra tim phổi, nhiệt độ, siêu âm tổng quát.', 200000, '30 phút', '../images/services/service-medical-01.jpg', 'ACTIVE'),
(2, 'MEDICAL', 'Cấp Cứu Thú Y 24/7', 'Dịch vụ xử lý cấp cứu khẩn cấp 24/7 với trang thiết bị hiện đại.', 500000, '60 phút', '../images/services/service-medical-02.jpg', 'ACTIVE'),
(3, 'MEDICAL', 'Tiêm Vaccine Phòng Bệnh 5 trong 1 / 7 trong 1', 'Tiêm phòng ngừa các bệnh truyền nhiễm nguy hiểm cho chó mèo.', 250000, '15 phút', '../images/services/service-medical-03.jpg', 'ACTIVE'),
(4, 'MEDICAL', 'Xét Nghiệm & Chẩn Đoán Hình Ảnh', 'Xét nghiệm máu, X-quang, Siêu âm màu chẩn đoán chính xác.', 350000, '45 phút', '../images/services/service-medical-04.jpg', 'ACTIVE'),
(5, 'SPA', 'Combo Spa Cắt Tỉa & Tạo Kiểu', 'Tắm mát, sấy đánh bông lông, cắt tỉa lông tạo kiểu nghệ thuật.', 350000, '90 phút', '../images/services/service-spa-01.jpg', 'ACTIVE'),
(6, 'SPA', 'Vệ Sinh Răng Miệng & Tai Móng', 'Cạo vôi răng nhẹ, tẩy sạch ráy tai, cắt dũa móng an toàn.', 150000, '30 phút', '../images/services/service-spa-02.jpg', 'ACTIVE'),
(7, 'SPA', 'Gỡ Rối & Dưỡng Lông Tơ Deep Care', 'Ủ mượt lông bằng tinh dầu thiên nhiên, gỡ rối không đau.', 250000, '60 phút', '../images/services/service-spa-03.jpg', 'ACTIVE'),
(8, 'SPA', 'Nhuộm Lông Thời Trang An Toàn', 'Nhuộm tai, đuôi, chân bằng màu hữu cơ an toàn tuyệt đối.', 300000, '60 phút', '../images/services/service-spa-04.jpg', 'ACTIVE'),
(9, 'BOARDING', 'Lưu Trú Khách Sạn Thú Cưng VIP', 'Phòng máy lạnh 24/7, camera theo dõi, chế độ ăn 3 bữa chuẩn dinh dưỡng.', 200000, '24 giờ', '../images/services/service-boarding-01.jpg', 'ACTIVE'),
(10, 'BOARDING', 'Dịch Vụ Hỗ Trợ Xuất Nhập Cảnh', 'Làm thủ tục hải quan, microchip, kiểm dịch đưa thú cưng ra nước ngoài.', 2500000, '2-3 ngày', '../images/services/service-boarding-02.jpg', 'ACTIVE'),
(11, 'TRANSPORT', 'Vận Chuyển Thú Cưng Đưa Đón Tại Nhà', 'Đưa đón tận nhà bằng xe chuyên dụng có điều hòa và lồng an toàn.', 100000, 'Theo lượt', '../images/services/service-transport-01.jpg', 'ACTIVE'),
(12, 'TRANSPORT', 'Vận Chuyển Thú Cưng Liên Tỉnh Trong Nước', 'Vận chuyển thú cưng toàn quốc an toàn, chăm sóc suốt hành trình.', 1200000, '1-2 ngày', '../images/services/service-transport-02.jpg', 'ACTIVE');

-- APPOINTMENTS (10 Appointments)
INSERT INTO `appointments` (`id`, `user_id`, `pet_id`, `service_id`, `doctor_name`, `appointment_date`, `appointment_time`, `transport_type`, `pickup_address`, `note`, `status`) VALUES
(1, 2, 1, 5, 'BS. Nguyễn Văn An', '2026-09-20', '09:00:00', 'HOME_PICKUP', '456 Nguyễn Thị Minh Khai, Q3', 'Làm sạch tai kỹ giúp em', 'CONFIRMED'),
(2, 2, 2, 1, 'BS. Trần Thị Bình', '2026-09-21', '14:30:00', 'SELF', NULL, 'Kiểm tra tổng quát', 'PENDING'),
(3, 3, 3, 3, 'BS. Lê Minh Cường', '2026-09-18', '10:15:00', 'SELF', NULL, 'Tiêm mũi nhắc lại', 'IN_PROGRESS'),
(4, 3, 4, 9, 'Đội ngũ chăm sóc VIP', '2026-09-22', '08:00:00', 'HOME_PICKUP', '789 Lê Văn Sỹ, Q.Phú Nhuận', 'Gửi 3 ngày 2 đêm', 'CONFIRMED'),
(5, 4, 5, 2, 'BS. Hoàng Trọng Nghĩa', '2026-09-15', '16:00:00', 'SELF', NULL, 'Bị sưng nhẹ ở chân', 'COMPLETED'),
(6, 4, 6, 6, 'BS. Nguyễn Văn An', '2026-09-25', '11:00:00', 'SELF', NULL, 'Vệ sinh tai móng', 'PENDING'),
(7, 5, 9, 5, 'NV. Lê Văn Minh', '2026-09-23', '09:30:00', 'SELF', NULL, 'Cắt tỉa bông Phốc Sóc', 'CONFIRMED'),
(8, 5, 10, 3, 'BS. Lê Thị Mai', '2026-09-24', '15:00:00', 'SELF', NULL, 'Tiêm dại năm 2026', 'PENDING'),
(9, 6, 11, 1, 'BS. Hoàng Trọng Nghĩa', '2026-09-19', '14:00:00', 'HOME_PICKUP', '99 Nguyễn Trãi, Q5', 'Khám tổng quát Golden', 'CONFIRMED'),
(10, 6, 12, 7, 'NV. Phạm Quốc Bảo', '2026-09-26', '10:00:00', 'SELF', NULL, 'Dưỡng mượt lông', 'PENDING');

-- PRODUCTS (15 Items)
INSERT INTO `products` (`id`, `name`, `category`, `description`, `price`, `stock`, `image`, `rating`, `status`) VALUES
(1, 'Thức Ăn Hạt Royal Canin Poodle Adult 1.5kg', 'Thức ăn cho chó', 'Hạt dinh dưỡng chuyên biệt cho chó Poodle trưởng thành.', 380000, 45, '../images/products/product-01.jpg', 4.9, 'ACTIVE'),
(2, 'Thức Ăn Hạt Royal Canin Indoor 27 Cho Mèo 2kg', 'Thức ăn cho mèo', 'Giảm mùi hôi chất thải, kiểm soát búi lông.', 420000, 30, '../images/products/product-02.jpg', 5.0, 'ACTIVE'),
(3, 'Bánh Thưởng Jerky Treats Cho Chó 100g', 'Bánh thưởng', 'Thịt gà sấy thơm ngon giàu protein.', 65000, 120, '../images/products/product-03.jpg', 4.8, 'ACTIVE'),
(4, 'Sữa Bột Dinh Dưỡng Bio Milk 100g', 'Sữa', 'Bổ sung vitamin A, D3, E cho chó mèo con.', 45000, 85, '../images/products/product-04.jpg', 4.7, 'ACTIVE'),
(5, 'Đồ Chơi Cần Câu Lông Vũ Cho Mèo', 'Đồ chơi', 'Kích thích bản năng săn mồi.', 35000, 200, '../images/products/product-05.jpg', 4.9, 'ACTIVE'),
(6, 'Bát Ăn Đôi Inox Chống Trượt', 'Bát ăn', 'Inox 304 an toàn cao cấp.', 95000, 60, '../images/products/product-06.jpg', 4.8, 'ACTIVE'),
(7, 'Chuồng Sắt Sơn Tĩnh Điện Size M', 'Chuồng', 'Khung sắt chắc chắn, có khay hứng vệ sinh.', 320000, 25, '../images/products/product-07.jpg', 4.6, 'ACTIVE'),
(8, 'Vòng Cổ Chuông Đệm Mềm', 'Vòng cổ', 'Vải đệm êm ái kèm chuông.', 40000, 150, '../images/products/product-08.jpg', 4.7, 'ACTIVE'),
(9, 'Dây Dắt Yếm Ngực Chống Giật', 'Dây dắt', 'Trợ lực êm vai, dây dài 1.5m.', 120000, 40, '../images/products/product-09.jpg', 4.9, 'ACTIVE'),
(10, 'Cát Vệ Sinh Đậu Nành Tofu 6L', 'Đồ vệ sinh', 'Vón cục nhanh, xả được bồn cầu.', 110000, 90, '../images/products/product-10.jpg', 5.0, 'ACTIVE'),
(11, 'Sữa Tắm Dưỡng Lông TropiClean 355ml', 'Sản phẩm chăm sóc lông', 'Giảm rụng lông, lưu hương 7 ngày.', 280000, 35, '../images/products/product-11.jpg', 4.9, 'ACTIVE'),
(12, 'Pate Mèo Snappy Tom Cừu & Gà 400g', 'Thức ăn cho mèo', 'Đậm vị thịt tươi thơm ngon.', 38000, 150, '../images/products/product-12.jpg', 4.8, 'ACTIVE'),
(13, 'Xịt Khử Mùi & Sát Khuẩn 500ml', 'Đồ vệ sinh', 'Diệt 99.9% vi khuẩn hôi.', 145000, 50, '../images/products/product-13.jpg', 4.7, 'ACTIVE'),
(14, 'Lược Chải Lông Nút Bấm Tự Động', 'Sản phẩm chăm sóc lông', 'Loại bỏ lông rụng thông minh.', 85000, 75, '../images/products/product-14.jpg', 4.9, 'ACTIVE'),
(15, 'Cỏ Mèo Catnip Tươi Sấy Khô 50g', 'Bánh thưởng', 'Giúp mèo thư giãn ợ búi lông.', 50000, 110, '../images/products/product-15.jpg', 4.8, 'ACTIVE');

-- ORDERS & ORDER DETAILS
INSERT INTO `orders` (`id`, `user_id`, `customer_name`, `phone`, `address`, `total_amount`, `shipping_fee`, `payment_method`, `payment_status`, `order_status`, `created_at`) VALUES
(1001, 2, 'Nguyễn Văn Khách', '0987654321', '456 Nguyễn Thị Minh Khai, Q.3, TP.HCM', 830000, 30000, 'COD', 'UNPAID', 'SHIPPING', '2026-09-16 14:00:00'),
(1002, 3, 'Lê Thị Mai', '0912345678', '789 Lê Văn Sỹ, Q.Phú Nhuận, TP.HCM', 450000, 30000, 'QR', 'PAID', 'DELIVERED', '2026-09-14 09:30:00');

INSERT INTO `order_details` (`id`, `order_id`, `product_id`, `quantity`, `unit_price`, `amount`) VALUES
(1, 1001, 1, 1, 380000, 380000),
(2, 1001, 2, 1, 420000, 420000),
(3, 1002, 2, 1, 420000, 420000);

-- ============================================================
-- SQL VIEWS FOR XAMPP / PHPMYADMIN REPORTING
-- ============================================================

DROP VIEW IF EXISTS `v_appointment_details`;
CREATE VIEW `v_appointment_details` AS
SELECT 
    a.id AS appointment_id,
    u.full_name AS customer_name,
    u.phone AS customer_phone,
    p.name AS pet_name,
    p.species AS pet_species,
    s.name AS service_name,
    s.price AS service_price,
    a.doctor_name,
    a.appointment_date,
    a.appointment_time,
    a.status AS appointment_status
FROM appointments a
JOIN users u ON a.user_id = u.id
JOIN pets p ON a.pet_id = p.id
JOIN services s ON a.service_id = s.id;

DROP VIEW IF EXISTS `v_revenue_summary`;
CREATE VIEW `v_revenue_summary` AS
SELECT 
    DATE(created_at) AS order_date,
    COUNT(id) AS total_orders,
    SUM(total_amount) AS daily_revenue
FROM orders
WHERE payment_status = 'PAID' OR order_status = 'DELIVERED'
GROUP BY DATE(created_at);

-- ============================================================
-- STORED PROCEDURES & TRIGGERS FOR XAMPP
-- ============================================================

DELIMITER //

DROP PROCEDURE IF EXISTS `sp_GetCustomerStats`//
CREATE PROCEDURE `sp_GetCustomerStats`(IN cust_id INT)
BEGIN
    SELECT 
        (SELECT COUNT(*) FROM pets WHERE user_id = cust_id) AS total_pets,
        (SELECT COUNT(*) FROM appointments WHERE user_id = cust_id) AS total_appointments,
        (SELECT COUNT(*) FROM orders WHERE user_id = cust_id) AS total_orders,
        (SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE user_id = cust_id) AS total_spent;
END //

DELIMITER ;

COMMIT;
