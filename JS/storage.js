/* ============================================================
   PETCARE STORAGE MODULE (JS STORAGE LAYER)
   Provides persistence via localStorage and seeds demo data on initial run.
   ============================================================ */

const STORAGE_KEYS = {
  USERS: 'petcare_users',
  CURRENT_USER: 'petcare_current_user',
  PETS: 'petcare_pets',
  SERVICES: 'petcare_services',
  APPOINTMENTS: 'petcare_appointments',
  MEDICAL_RECORDS: 'petcare_medical_records',
  VACCINATIONS: 'petcare_vaccinations',
  PRODUCTS: 'petcare_products',
  PET_SALES: 'petcare_pet_sales',
  CART: 'petcare_cart',
  ORDERS: 'petcare_orders',
  INVOICES: 'petcare_invoices',
  REVIEWS: 'petcare_reviews',
  NEWS: 'petcare_news',
  BOARDING: 'petcare_boarding',
  TRANSPORT: 'petcare_transport',
  NOTIFICATIONS: 'petcare_notifications'
};

const StorageModule = {
  // Generic Storage Helpers
  getData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },

  saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },

  removeData(key) {
    localStorage.removeItem(key);
  },

  generateId(items) {
    if (!items || items.length === 0) return 1;
    const maxId = Math.max(...items.map(item => Number(item.id) || 0));
    return maxId + 1;
  },

  // Initialize Demo Data
  initDemoData(forceReset = false) {
    if (forceReset || !localStorage.getItem(STORAGE_KEYS.USERS)) {
      console.log('Seeding PetCare Demo Data into localStorage...');

      // 1. Users
      const users = [
        { id: 1, full_name: 'Quản Trị Viên PetCare', email: 'admin@petcare.vn', password: '123456', phone: '0901234567', address: '123 Đường Ba Tháng Hai, Q.10, TP.HCM', role: 'ADMIN', status: 'ACTIVE', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
        { id: 2, full_name: 'Nguyễn Văn Khách', email: 'user@petcare.vn', password: '123456', phone: '0987654321', address: '456 Nguyễn Thị Minh Khai, Q.3, TP.HCM', role: 'CUSTOMER', status: 'ACTIVE', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
        { id: 3, full_name: 'Lê Thị Mai', email: 'mai.le@gmail.com', password: '123456', phone: '0912345678', address: '789 Lê Văn Sỹ, Q.Phú Nhuận, TP.HCM', role: 'CUSTOMER', status: 'ACTIVE', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80' },
        { id: 4, full_name: 'Trần Minh Hoàng', email: 'hoang.tran@gmail.com', password: '123456', phone: '0933445566', address: '12 Điện Biên Phủ, Q.Bình Thạnh, TP.HCM', role: 'CUSTOMER', status: 'ACTIVE', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' }
      ];
      this.saveData(STORAGE_KEYS.USERS, users);

      // 2. Pets (8 pets)
      const pets = [
        { id: 1, user_id: 2, name: 'Miu Miu', species: 'Mèo', breed: 'British Longhair', gender: 'Cái', birth_date: '2024-03-15', weight: 4.2, color: 'Trắng xám', origin: 'Việt Nam', vaccination_status: 'Đã tiêm 3 mũi', health_status: 'Khỏe mạnh', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80', notes: 'Rất ngoan khi tắm' },
        { id: 2, user_id: 2, name: 'Cún Bơ', species: 'Chó', breed: 'Poodle Toy', gender: 'Đực', birth_date: '2023-11-10', weight: 3.5, color: 'Vàng kem', origin: 'Thái Lan', vaccination_status: 'Đã tiêm đầy đủ', health_status: 'Theo dõi răng', image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80', notes: 'Thích ăn bánh thưởng' },
        { id: 3, user_id: 3, name: 'Kiki', species: 'Chó', breed: 'Corgi Pembroke', gender: 'Cái', birth_date: '2024-01-20', weight: 8.0, color: 'Vàng trắng', origin: 'Việt Nam', vaccination_status: 'Đã tiêm 2 mũi', health_status: 'Bình thường', image: 'https://images.unsplash.com/photo-1612536057832-2ff7ead7819c?auto=format&fit=crop&w=600&q=80', notes: 'Sợ tiếng động lớn' },
        { id: 4, user_id: 3, name: 'Mèo Béo', species: 'Mèo', breed: 'Mèo Ba Tư', gender: 'Đực', birth_date: '2023-08-05', weight: 5.1, color: 'Trắng tuyết', origin: 'Nhập khẩu', vaccination_status: 'Đã tiêm đầy đủ', health_status: 'Bình thường', image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80', notes: 'Cần chải lông daily' },
        { id: 5, user_id: 4, name: 'Rocky', species: 'Chó', breed: 'Husky Siberian', gender: 'Đực', birth_date: '2023-05-12', weight: 22.0, color: 'Xám đen', origin: 'Nga', vaccination_status: 'Đã tiêm đầy đủ', health_status: 'Khỏe mạnh', image: 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?auto=format&fit=crop&w=600&q=80', notes: 'Hiếu động' },
        { id: 6, user_id: 4, name: 'Luna', species: 'Mèo', breed: 'Mèo Anh Lông Ngắn', gender: 'Cái', birth_date: '2024-04-01', weight: 3.8, color: 'Xám xanh', origin: 'Việt Nam', vaccination_status: 'Đã tiêm 1 mũi', health_status: 'Bình thường', image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80', notes: 'Thích nằm sưởi nắng' },
        { id: 7, user_id: 2, name: 'Mochi', species: 'Mèo', breed: 'Ragdoll', gender: 'Cái', birth_date: '2024-02-14', weight: 4.0, color: 'Hồng phấn xám', origin: 'Thái Lan', vaccination_status: 'Đã tiêm đầy đủ', health_status: 'Khỏe mạnh', image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=600&q=80', notes: 'Quấn chủ' },
        { id: 8, user_id: 3, name: 'Gấu', species: 'Chó', breed: 'Pug', gender: 'Đực', birth_date: '2023-10-10', weight: 7.5, color: 'Vàng sậm', origin: 'Việt Nam', vaccination_status: 'Đã tiêm đầy đủ', health_status: 'Bình thường', image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=600&q=80', notes: 'Thích ngủ' }
      ];
      this.saveData(STORAGE_KEYS.PETS, pets);

      // 3. Services (12 services)
      const services = [
        { id: 1, category: 'MEDICAL', name: 'Khám Tổng Quát Định Kỳ', description: 'Khám lâm sàng toàn diện, kiểm tra tim phổi, nhiệt độ, siêu âm tổng quát.', price: 200000, duration: '30 phút', image: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=600&q=80', status: 'ACTIVE' },
        { id: 2, category: 'MEDICAL', name: 'Cấp Cứu Thú Y 24/7', description: 'Xử lý cấp cứu khẩn cấp 24/7 với trang thiết bị phòng mổ hiện đại.', price: 500000, duration: '60 phút', image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=600&q=80', status: 'ACTIVE' },
        { id: 3, category: 'MEDICAL', name: 'Tiêm Vaccine Phòng Bệnh 5 trong 1 / 7 trong 1', description: 'Tiêm vắc xin phòng ngừa các bệnh truyền nhiễm nguy hiểm cho chó mèo.', price: 250000, duration: '15 phút', image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=600&q=80', status: 'ACTIVE' },
        { id: 4, category: 'MEDICAL', name: 'Xét Nghiệm & Chẩn Đoán Hình Ảnh', description: 'Xét nghiệm máu, X-quang, Siêu âm màu chẩn đoán chính xác.', price: 350000, duration: '45 phút', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80', status: 'ACTIVE' },
        { id: 5, category: 'SPA', name: 'Combo Spa Cắt Tỉa & Tạo Kiểu', description: 'Tắm mát, sấy đánh bông lông, cắt tỉa lông tạo kiểu nghệ thuật.', price: 350000, duration: '90 phút', image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=600&q=80', status: 'ACTIVE' },
        { id: 6, category: 'SPA', name: 'Vệ Sinh Răng Miệng & Tai Móng', description: 'Cạo vôi răng nhẹ, tẩy sạch ráy tai, cắt dũa móng an toàn.', price: 150000, duration: '30 phút', image: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?auto=format&fit=crop&w=600&q=80', status: 'ACTIVE' },
        { id: 7, category: 'SPA', name: 'Gỡ Rối & Dưỡng Lông Tơ Deep Care', description: 'Ủ mượt lông bằng tinh dầu thiên nhiên, gỡ rối không đau.', price: 250000, duration: '60 phút', image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=600&q=80', status: 'ACTIVE' },
        { id: 8, category: 'SPA', name: 'Nhuộm Lông Thời Trang An Toàn', description: 'Nhuộm tai, đuôi, chân bằng màu hữu cơ an toàn tuyệt đối.', price: 300000, duration: '60 phút', image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=600&q=80', status: 'ACTIVE' },
        { id: 9, category: 'BOARDING', name: 'Lưu Trú Khách Sạn Thú Cưng VIP', description: 'Phòng máy lạnh 24/7, camera theo dõi, chế độ ăn 3 bữa chuẩn dinh dưỡng.', price: 200000, duration: '24 giờ', image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80', status: 'ACTIVE' },
        { id: 10, category: 'BOARDING', name: 'Dịch Vụ Hỗ Trợ Xuất Nhập Cảnh', description: 'Làm thủ tục hải quan, microchip, kiểm dịch đưa thú cưng ra nước ngoài.', price: 2500000, duration: '2-3 ngày', image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=600&q=80', status: 'ACTIVE' },
        { id: 11, category: 'TRANSPORT', name: 'Vận Chuyển Thú Cưng Đưa Đón Tại Nhà', description: 'Đưa đón tận nhà bằng xe chuyên dụng có điều hòa và lồng an toàn.', price: 100000, duration: 'Theo lượt', image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80', status: 'ACTIVE' },
        { id: 12, category: 'TRANSPORT', name: 'Vận Chuyển Thú Cưng Liên Tỉnh Trong Nước', description: 'Vận chuyển thú cưng toàn quốc an toàn, chăm sóc suốt hành trình.', price: 1200000, duration: '1-2 ngày', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80', status: 'ACTIVE' }
      ];
      this.saveData(STORAGE_KEYS.SERVICES, services);

      // 4. Products (15 items)
      const products = [
        { id: 1, name: 'Thức Ăn Hạt Royal Canin Poodle Adult 1.5kg', category: 'Thức ăn cho chó', description: 'Hạt dinh dưỡng chuyên biệt cho chó Poodle trưởng thành.', price: 380000, stock: 45, image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=600&q=80', rating: 4.9, status: 'ACTIVE' },
        { id: 2, name: 'Thức Ăn Hạt Royal Canin Indoor 27 Cho Mèo 2kg', category: 'Thức ăn cho mèo', description: 'Giảm mùi hôi chất thải, kiểm soát búi lông.', price: 420000, stock: 30, image: 'https://images.unsplash.com/photo-1615996024901-4927901004fa?auto=format&fit=crop&w=600&q=80', rating: 5.0, status: 'ACTIVE' },
        { id: 3, name: 'Bánh Thưởng Jerky Treats Cho Chó 100g', category: 'Bánh thưởng', description: 'Thịt gà sấy thơm ngon giàu protein.', price: 65000, stock: 120, image: 'https://images.unsplash.com/photo-1582798358481-d199fb7347bb?auto=format&fit=crop&w=600&q=80', rating: 4.8, status: 'ACTIVE' },
        { id: 4, name: 'Sữa Bột Dinh Dưỡng Bio Milk 100g', category: 'Sữa', description: 'Bổ sung vitamin A, D3, E cho chó mèo con.', price: 45000, stock: 85, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80', rating: 4.7, status: 'ACTIVE' },
        { id: 5, name: 'Đồ Chơi Cần Câu Lông Vũ Cho Mèo', category: 'Đồ chơi', description: 'Kích thích bản năng săn mồi.', price: 35000, stock: 200, image: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=600&q=80', rating: 4.9, status: 'ACTIVE' },
        { id: 6, name: 'Bát Ăn Đôi Inox Chống Trượt', category: 'Bát ăn', description: 'Inox 304 an toàn cao cấp.', price: 95000, stock: 60, image: 'https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=600&q=80', rating: 4.8, status: 'ACTIVE' },
        { id: 7, name: 'Chuồng Sắt Sơn Tĩnh Điện Size M', category: 'Chuồng', description: 'Khung sắt chắc chắn, có khay hứng vệ sinh.', price: 320000, stock: 25, image: 'https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?auto=format&fit=crop&w=600&q=80', rating: 4.6, status: 'ACTIVE' },
        { id: 8, name: 'Vòng Cổ Chuông Đệm Mềm', category: 'Vòng cổ', description: 'Vải đệm êm ái kèm chuông.', price: 40000, stock: 150, image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=600&q=80', rating: 4.7, status: 'ACTIVE' },
        { id: 9, name: 'Dây Dắt Yếm Ngực Chống Giật', category: 'Dây dắt', description: 'Trợ lực êm vai, dây dài 1.5m.', price: 120000, stock: 40, image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80', rating: 4.9, status: 'ACTIVE' },
        { id: 10, category: 'Đồ vệ sinh', name: 'Cát Vệ Sinh Đậu Nành Tofu 6L', description: 'Vón cục nhanh, xả được bồn cầu.', price: 110000, stock: 90, image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=600&q=80', rating: 5.0, status: 'ACTIVE' },
        { id: 11, category: 'Sản phẩm chăm sóc lông', name: 'Sữa Tắm Dưỡng Lông TropiClean 355ml', description: 'Giảm rụng lông, lưu hương 7 ngày.', price: 280000, stock: 35, image: 'https://images.unsplash.com/photo-1527362950785-f487a7c1fe48?auto=format&fit=crop&w=600&q=80', rating: 4.9, status: 'ACTIVE' },
        { id: 12, category: 'Thức ăn cho mèo', name: 'Pate Mèo Snappy Tom Cừu & Gà 400g', description: 'Đậm vị thịt tươi thơm ngon.', price: 38000, stock: 150, image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80', rating: 4.8, status: 'ACTIVE' },
        { id: 13, category: 'Đồ vệ sinh', name: 'Xịt Khử Mùi & Sát Khuẩn 500ml', description: 'Diệt 99.9% vi khuẩn hôi.', price: 145000, stock: 50, image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=600&q=80', rating: 4.7, status: 'ACTIVE' },
        { id: 14, category: 'Sản phẩm chăm sóc lông', name: 'Lược Chải Lông Nút Bấm Tự Động', description: 'Loại bỏ lông rụng thông minh.', price: 85000, stock: 75, image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=600&q=80', rating: 4.9, status: 'ACTIVE' },
        { id: 15, category: 'Bánh thưởng', name: 'Cỏ Mèo Catnip Tươi Sấy Khô 50g', description: 'Giúp mèo thư giãn ợ búi lông.', price: 50000, stock: 110, image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80', rating: 4.8, status: 'ACTIVE' }
      ];
      this.saveData(STORAGE_KEYS.PRODUCTS, products);

      // 5. Pet Sales (8 pets for sale)
      const petSales = [
        { id: 1, name: 'Mèo Silver Shaded', species: 'Mèo', breed: 'British Shorthair', gender: 'Đực', age: '2.5 tháng', weight: 1.2, color: 'Trắng bạc', origin: 'Nhập Thái Lan', vaccination_status: 'Đã tiêm 2 mũi', price: 8500000, image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=600&q=80', description: 'Mặt tròn xoe, chân ngắn xù bông.', status: 'AVAILABLE' },
        { id: 2, name: 'Chó Poodle Tiny Nâu Đỏ', species: 'Chó', breed: 'Poodle Tiny', gender: 'Cái', age: '3 tháng', weight: 0.9, color: 'Nâu đỏ', origin: 'Trại FCI Việt Nam', vaccination_status: 'Đã tiêm 2 mũi', price: 6800000, image: 'https://images.unsplash.com/photo-1591769225440-811ad7d6eca2?auto=format&fit=crop&w=600&q=80', description: 'Bé xíu như gấu bông.', status: 'AVAILABLE' },
        { id: 3, name: 'Mèo Ragdoll Blue Point', species: 'Mèo', breed: 'Ragdoll', gender: 'Cái', age: '3 tháng', weight: 1.5, color: 'Trắng xanh', origin: 'Nhập Nga', vaccination_status: 'Đã tiêm 2 mũi', price: 15000000, image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80', description: 'Lông mượt mắt xanh ngọc bích.', status: 'AVAILABLE' },
        { id: 4, name: 'Chó Corgi Fluffy', species: 'Chó', breed: 'Corgi Pembroke', gender: 'Đực', age: '2.5 tháng', weight: 2.1, color: 'Vàng cam', origin: 'Việt Nam', vaccination_status: 'Đã tiêm 2 mũi', price: 9500000, image: 'https://images.unsplash.com/photo-1612536057832-2ff7ead7819c?auto=format&fit=crop&w=600&q=80', description: 'Mông trái tim chân ngắn.', status: 'AVAILABLE' },
        { id: 5, name: 'Mèo Golden NY25', species: 'Mèo', breed: 'British Shorthair', gender: 'Đực', age: '3 tháng', weight: 1.4, color: 'Vàng ánh kim', origin: 'Nhập Thái', vaccination_status: 'Đã tiêm 2 mũi', price: 12000000, image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80', description: 'Màu lông cực hiếm.', status: 'AVAILABLE' },
        { id: 6, name: 'Chó Phốc Sóc Trắng', species: 'Chó', breed: 'Pomeranian', gender: 'Cái', age: '2 tháng', weight: 0.8, color: 'Trắng tuyết', origin: 'Việt Nam', vaccination_status: 'Đã tiêm 1 mũi', price: 7200000, image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80', description: 'Xù bông xinh xắn.', status: 'AVAILABLE' },
        { id: 7, name: 'Chó Golden Retriever', species: 'Chó', breed: 'Golden Retriever', gender: 'Đực', age: '3.5 tháng', weight: 8.5, color: 'Vàng kem', origin: 'Trại Hà Nội', vaccination_status: 'Đã tiêm 3 mũi', price: 8000000, image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80', description: 'Thông minh trung thành.', status: 'AVAILABLE' },
        { id: 8, name: 'Mèo Ba Tư Lông Dài', species: 'Mèo', breed: 'Persian Cat', gender: 'Cái', age: '3 tháng', weight: 1.3, color: 'Trắng tinh', origin: 'Việt Nam', vaccination_status: 'Đã tiêm 2 mũi', price: 6500000, image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=600&q=80', description: 'Điềm đạm nựng tay.', status: 'AVAILABLE' }
      ];
      this.saveData(STORAGE_KEYS.PET_SALES, petSales);

      // 6. Appointments (6 appointments)
      const appointments = [
        { id: 1, user_id: 2, pet_id: 1, service_id: 5, doctor_name: 'BS. Nguyễn Văn An', appointment_date: '2026-09-20', appointment_time: '09:00', transport_type: 'HOME_PICKUP', pickup_address: '456 Nguyễn Thị Minh Khai, Q.3', note: 'Vệ sinh tai kỹ giúp em', status: 'CONFIRMED', created_at: '2026-09-15' },
        { id: 2, user_id: 2, pet_id: 2, service_id: 1, doctor_name: 'BS. Trần Thị Bình', appointment_date: '2026-09-21', appointment_time: '14:30', transport_type: 'SELF', pickup_address: '', note: 'Khám định kỳ', status: 'PENDING', created_at: '2026-09-16' },
        { id: 3, user_id: 3, pet_id: 3, service_id: 3, doctor_name: 'BS. Lê Minh Cường', appointment_date: '2026-09-18', appointment_time: '10:15', transport_type: 'SELF', pickup_address: '', note: 'Tiêm mũi nhắc lại', status: 'IN_PROGRESS', created_at: '2026-09-14' },
        { id: 4, user_id: 3, pet_id: 4, service_id: 9, doctor_name: 'Đội ngũ chăm sóc VIP', appointment_date: '2026-09-22', appointment_time: '08:00', transport_type: 'HOME_PICKUP', pickup_address: '789 Lê Văn Sỹ, Q.Phú Nhuận', note: 'Gửi 3 ngày 2 đêm', status: 'CONFIRMED', created_at: '2026-09-15' },
        { id: 5, user_id: 4, pet_id: 5, service_id: 2, doctor_name: 'BS. Hoàng Trọng Nghĩa', appointment_date: '2026-09-15', appointment_time: '16:00', transport_type: 'SELF', pickup_address: '', note: 'Sưng nhẹ ở chân', status: 'COMPLETED', created_at: '2026-09-15' },
        { id: 6, user_id: 4, pet_id: 6, service_id: 6, doctor_name: 'BS. Nguyễn Văn An', appointment_date: '2026-09-25', appointment_time: '11:00', transport_type: 'SELF', pickup_address: '', note: 'Vệ sinh tai móng', status: 'PENDING', created_at: '2026-09-16' }
      ];
      this.saveData(STORAGE_KEYS.APPOINTMENTS, appointments);

      // 7. Medical Records
      const medicalRecords = [
        { id: 1, pet_id: 5, appointment_id: 5, doctor_name: 'BS. Hoàng Trọng Nghĩa', visit_date: '2026-09-15', symptoms: 'Sưng nhẹ bàn chân trước', diagnosis: 'Trật khớp nhẹ do vận động', treatment: 'Bó nẹp cố định nhẹ, chườm lạnh', medicine: 'Kháng viêm Biocip 10mg', follow_up_date: '2026-09-25', notes: 'Tránh chạy nhảy mạnh' },
        { id: 2, pet_id: 1, appointment_id: null, doctor_name: 'BS. Nguyễn Văn An', visit_date: '2026-06-10', symptoms: 'Bỏ ăn, nôn ra lông', diagnosis: 'Búi lông dạ dày (Hairball)', treatment: 'Uống dung dịch gỡ búi lông', medicine: 'Gel Hairball, Bio-Flora', follow_up_date: '2026-06-17', notes: 'Đã bình phục' }
      ];
      this.saveData(STORAGE_KEYS.MEDICAL_RECORDS, medicalRecords);

      // 8. Vaccinations (8 records)
      const vaccinations = [
        { id: 1, pet_id: 1, vaccine_name: 'Vaccine Mèo 4 Trong 1', vaccination_date: '2026-03-10', next_date: '2027-03-10', doctor_name: 'BS. Nguyễn Văn An', notes: 'Đã tiêm đủ mũi' },
        { id: 2, pet_id: 1, vaccine_name: 'Vaccine Dại Rabies', vaccination_date: '2026-04-15', next_date: '2027-04-15', doctor_name: 'BS. Nguyễn Văn An', notes: 'Bình thường' },
        { id: 3, pet_id: 2, vaccine_name: 'Vaccine Chó 7 Trong 1', vaccination_date: '2025-10-01', next_date: '2026-10-01', doctor_name: 'BS. Trần Thị Bình', notes: 'Sắp đến hạn tiêm nhắc!' },
        { id: 4, pet_id: 3, vaccine_name: 'Vaccine Chó 7 Trong 1', vaccination_date: '2026-09-18', next_date: '2027-09-18', doctor_name: 'BS. Lê Minh Cường', notes: 'Vừa hoàn thành' },
        { id: 5, pet_id: 4, vaccine_name: 'Vaccine Mèo 4 Trong 1', vaccination_date: '2025-08-10', next_date: '2026-08-10', doctor_name: 'BS. Nguyễn Văn An', notes: 'ĐÃ QUÁ HẠN TIÊM NHẮC' },
        { id: 6, pet_id: 5, vaccine_name: 'Vaccine Chó 7 Trong 1', vaccination_date: '2026-05-12', next_date: '2027-05-12', doctor_name: 'BS. Hoàng Trọng Nghĩa', notes: 'Sức khỏe tốt' },
        { id: 7, pet_id: 6, vaccine_name: 'Vaccine Mèo 4 Trong 1 Mũi 1', vaccination_date: '2026-08-01', next_date: '2026-09-01', doctor_name: 'BS. Nguyễn Văn An', notes: 'Chuẩn bị mũi 2' },
        { id: 8, pet_id: 7, vaccine_name: 'Vaccine Dại Rabies', vaccination_date: '2026-02-14', next_date: '2027-02-14', doctor_name: 'BS. Trần Thị Bình', notes: 'Có chứng nhận' }
      ];
      this.saveData(STORAGE_KEYS.VACCINATIONS, vaccinations);

      // 9. Reviews (6 reviews)
      const reviews = [
        { id: 1, user_id: 2, user_name: 'Nguyễn Văn Khách', service_id: 5, rating: 5, content: 'Bác sĩ và các bạn nhân viên Spa siêu nhiệt tình! Bé Miu nhà mình cắt tỉa xong trông như công chúa.', status: 'APPROVED', created_at: '2026-09-10' },
        { id: 2, user_id: 3, user_name: 'Lê Thị Mai', service_id: 1, rating: 5, content: 'Dịch vụ khám tổng quát chu đáo, bác sĩ tư vấn kỹ lưỡng chế độ dinh dưỡng cho Corgi.', status: 'APPROVED', created_at: '2026-09-11' },
        { id: 3, user_id: 4, user_name: 'Trần Minh Hoàng', service_id: 9, rating: 5, content: 'Khách sạn thú cưng sạch đẹp, phòng lạnh mát mẻ, có camera để mình xem bé Husky cả ngày.', status: 'APPROVED', created_at: '2026-09-12' },
        { id: 4, user_id: 2, user_name: 'Nguyễn Văn Khách', service_id: 3, rating: 4, content: 'Tiêm vắc xin nhanh chóng, bé không bị sốt sau tiêm. Giá cả hợp lý.', status: 'APPROVED', created_at: '2026-09-13' },
        { id: 5, user_id: 3, user_name: 'Lê Thị Mai', service_id: 11, rating: 5, content: 'Vận chuyển đưa đón tận nhà rất đúng giờ, tài xế nhẹ nhàng với thú cưng.', status: 'APPROVED', created_at: '2026-09-14' },
        { id: 6, user_id: 4, user_name: 'Trần Minh Hoàng', service_id: 6, rating: 5, content: 'Vệ sinh tai móng sạch sẽ, bé về nhà sảng khoái hẳn.', status: 'APPROVED', created_at: '2026-09-15' }
      ];
      this.saveData(STORAGE_KEYS.REVIEWS, reviews);

      // 10. News (8 articles)
      const news = [
        { id: 1, title: '5 Dấu Hiệu Thú Cưng Đang Bị Bệnh Bạn Cần Biết Ngay', category: 'Điều trị bệnh', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80', summary: 'Nhận biết sớm các triệu chứng ủ rũ, bỏ ăn giúp cứu sống thú cưng kịp thời.', content: 'Thú cưng không thể nói cho chúng ta biết khi chúng bị đau. Việc quan sát các dấu hiệu bất thường như bỏ ăn, lờ đờ, nôn mửa là vô cùng quan trọng. Hãy đưa bé đến cơ sở thú y PetCare ngay.', author: 'BS. Hoàng Trọng Nghĩa', status: 'PUBLISHED', created_at: '2026-09-01' },
        { id: 2, title: 'Lịch Tiêm Phòng Chuẩn Cho Chó Mèo Từ 2 Tháng Tuổi', category: 'Vaccine', image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=600&q=80', summary: 'Hướng dẫn chi tiết các mũi vắc xin quan trọng phòng bệnh Dại, Care, Parvo.', content: 'Vắc xin là lá chắn phòng bệnh hiệu quả nhất cho thú cưng. Chó con từ 6-8 tuần tuổi cần tiêm mũi 5 trong 1, sau đó tiêm nhắc mũi 7 trong 1 và vắc xin Dại.', author: 'BS. Nguyễn Văn An', status: 'PUBLISHED', created_at: '2026-09-03' },
        { id: 3, title: 'Cách Chăm Sóc Mèo Con Mới Sinh Chuẩn Y Khoa', category: 'Chăm sóc mèo', image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80', summary: 'Chế độ sưởi ấm, dinh dưỡng bằng sữa chuyên dụng cho mèo sơ sinh.', content: 'Mèo con sơ sinh rất nhạy cảm. Cần giữ ấm ổ đẻ ở 30-32 độ C, cho uống sữa bột Bio Milk mỗi 2-3 giờ.', author: 'BS. Trần Thị Bình', status: 'PUBLISHED', created_at: '2026-09-05' },
        { id: 4, title: 'Dinh Dưỡng Cân Bằng Cho Chó Vận Động Mạnh', category: 'Dinh dưỡng', image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80', summary: 'Bổ sung protein, canxi đúng cách cho chó giống lớn Husky, Corgi.', content: 'Những giống chó năng động đòi hỏi lượng calo và protein cao hơn. Cần phối hợp hạt khô cao cấp cùng thịt ức gà và dầu cá hồi.', author: 'Chuyên Gia Dinh Dưỡng PetCare', status: 'PUBLISHED', created_at: '2026-09-07' },
        { id: 5, title: 'Bí Quyết Chăm Sóc Lông Poodle Không Bị Bết Vón', category: 'Mẹo chăm sóc', image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=600&q=80', summary: 'Hướng dẫn chải lông, sấy đánh bông cho chó Poodle.', content: 'Bộ lông xoăn đặc trưng của Poodle rất dễ bị rối. Nên dùng lược kim chải daily và tắm 1-2 tuần/lần.', author: 'Chuyên Viên Spa PetCare', status: 'PUBLISHED', created_at: '2026-09-09' },
        { id: 6, title: 'Phòng Ngừa Bệnh Dại Ở Thú Cưng Và An Toàn Gia Đình', category: 'Vaccine', image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80', summary: 'Bệnh dại nguy hiểm thế nào và tại sao cần tiêm hàng năm?', content: 'Bệnh dại do virus Rabies gây ra có tỉ lệ tử vong 100%. Tiêm vắc xin phòng dại hàng năm cho chó mèo là bắt buộc.', author: 'BS. Lê Minh Cường', status: 'PUBLISHED', created_at: '2026-09-11' },
        { id: 7, title: 'Hướng Dẫn Cho Thú Cưng Đi Khách Sạn Lưu Trú Không Stress', category: 'Mẹo chăm sóc', image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80', summary: 'Mang theo đồ chơi quen thuộc giúp bé an tâm nghỉ dưỡng.', content: 'Khi gửi bé tại dịch vụ lưu trú VIP, bạn nên mang theo đồ ăn quen thuộc và chiếc áo cũ của chủ nhân.', author: 'Đội Ngũ Lưu Trú PetCare', status: 'PUBLISHED', created_at: '2026-09-13' },
        { id: 8, title: 'Quy Trình Vận Chuyển Thú Cưng An Toàn Bằng Xe Chuyên Dụng', category: 'Mẹo chăm sóc', image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80', summary: 'Giải pháp đưa đón thú cưng tại nhà an toàn.', content: 'Dịch vụ vận chuyển PetCare trang bị lồng vận chuyển đạt chuẩn IATA, hệ thống thông gió điều hòa 2 chiều.', author: 'Đội Vận Chuyển PetCare', status: 'PUBLISHED', created_at: '2026-09-15' }
      ];
      this.saveData(STORAGE_KEYS.NEWS, news);

      // 11. Orders & Invoices
      const orders = [
        { id: 1001, user_id: 2, customer_name: 'Nguyễn Văn Khách', phone: '0987654321', address: '456 Nguyễn Thị Minh Khai, Q.3', items: [{ product_id: 1, quantity: 1, unit_price: 380000 }, { product_id: 2, quantity: 1, unit_price: 420000 }], total_amount: 830000, shipping_fee: 30000, payment_method: 'COD', payment_status: 'UNPAID', order_status: 'SHIPPING', created_at: '2026-09-16' }
      ];
      this.saveData(STORAGE_KEYS.ORDERS, orders);

      const invoices = [
        { id: 'INV1001', user_id: 2, appointment_id: 1, customer_name: 'Nguyễn Văn Khách', total_amount: 350000, payment_method: 'QR', payment_status: 'PAID', created_at: '2026-09-20' }
      ];
      this.saveData(STORAGE_KEYS.INVOICES, invoices);

      // Default Current User (logged in as Customer for easy testing)
      if (!localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) {
        this.saveData(STORAGE_KEYS.CURRENT_USER, users[1]);
      }
    }
  }
};

// Execute initialization immediately
StorageModule.initDemoData();
