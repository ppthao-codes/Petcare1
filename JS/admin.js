/* ============================================================
   PETCARE ADMIN DASHBOARD MODULE
   Provides stats overview, management tabs, status updates, CRUD actions, and demo reset.
   ============================================================ */

const AdminModule = {
  checkAdminAccess() {
    if (!AuthModule.isAdmin()) {
      alert('Bạn không có quyền truy cập trang quản trị Admin!');
      window.location.href = '../pages/index.html';
      return false;
    }
    return true;
  },

  renderDashboardStats() {
    if (!document.getElementById('statTotalUsers')) return;

    const users = StorageModule.getData(STORAGE_KEYS.USERS);
    const pets = StorageModule.getData(STORAGE_KEYS.PETS);
    const appointments = StorageModule.getData(STORAGE_KEYS.APPOINTMENTS);
    const services = StorageModule.getData(STORAGE_KEYS.SERVICES);
    const orders = StorageModule.getData(STORAGE_KEYS.ORDERS);
    const reviews = StorageModule.getData(STORAGE_KEYS.REVIEWS);

    const totalUsers = users.filter(u => u.role === 'CUSTOMER').length;
    const totalPets = pets.length;
    const activeServices = services.length;
    const totalOrders = orders.length;

    const totalRevenue = orders.reduce((sum, o) => sum + o.total_amount, 0);

    document.getElementById('statTotalUsers').textContent = totalUsers;
    document.getElementById('statTotalPets').textContent = totalPets;
    document.getElementById('statTodayAppointments').textContent = appointments.length;
    document.getElementById('statActiveServices').textContent = activeServices;
    document.getElementById('statTotalOrders').textContent = totalOrders;
    document.getElementById('statTotalRevenue').textContent = MainModule.formatCurrency(totalRevenue);
    document.getElementById('statTotalReviews').textContent = reviews.length;
  },

  // RENDER TABLES BY TAB
  renderUsersTab() {
    const tableBody = document.getElementById('adminUsersTableBody');
    if (!tableBody) return;

    const users = StorageModule.getData(STORAGE_KEYS.USERS);
    tableBody.innerHTML = users.map(u => `
      <tr>
        <td>#USR-${u.id}</td>
        <td><strong>${u.full_name}</strong></td>
        <td>${u.email}</td>
        <td>${u.phone}</td>
        <td><span class="badge ${u.role === 'ADMIN' ? 'bg-danger' : 'bg-info'}">${u.role}</span></td>
        <td><span class="badge ${u.status === 'ACTIVE' ? 'bg-success' : 'bg-secondary'}">${u.status}</span></td>
        <td>
          <button onclick="AdminModule.toggleUserStatus(${u.id})" class="btn btn-outline-warning btn-sm">Khóa/Mở</button>
        </td>
      </tr>
    `).join('');
  },

  renderAppointmentsTab() {
    const tableBody = document.getElementById('adminAppointmentsTableBody');
    if (!tableBody) return;

    const appointments = StorageModule.getData(STORAGE_KEYS.APPOINTMENTS);
    const pets = StorageModule.getData(STORAGE_KEYS.PETS);
    const services = StorageModule.getData(STORAGE_KEYS.SERVICES);

    tableBody.innerHTML = appointments.map(apt => {
      const pet = pets.find(p => p.id === apt.pet_id) || { name: 'Thú cưng' };
      const service = services.find(s => s.id === apt.service_id) || { name: 'Dịch vụ' };
      const statusBadge = AppointmentsModule.getStatusBadgeHTML(apt.status);

      return `
        <tr>
          <td>#APT-${apt.id}</td>
          <td>${pet.name}</td>
          <td>${service.name}</td>
          <td>${apt.doctor_name}</td>
          <td>${apt.appointment_time} - ${MainModule.formatDate(apt.appointment_date)}</td>
          <td>${statusBadge}</td>
          <td>
            <select onchange="AdminModule.updateAppointmentStatus(${apt.id}, this.value)" class="form-select form-select-sm">
              <option value="PENDING" ${apt.status === 'PENDING' ? 'selected' : ''}>Chờ xác nhận</option>
              <option value="CONFIRMED" ${apt.status === 'CONFIRMED' ? 'selected' : ''}>Đã xác nhận</option>
              <option value="IN_PROGRESS" ${apt.status === 'IN_PROGRESS' ? 'selected' : ''}>Đang thực hiện</option>
              <option value="COMPLETED" ${apt.status === 'COMPLETED' ? 'selected' : ''}>Hoàn thành</option>
              <option value="CANCELLED" ${apt.status === 'CANCELLED' ? 'selected' : ''}>Đã hủy</option>
            </select>
          </td>
        </tr>
      `;
    }).join('');
  },

  renderOrdersTab() {
    const tableBody = document.getElementById('adminOrdersTableBody');
    if (!tableBody) return;

    const orders = StorageModule.getData(STORAGE_KEYS.ORDERS);
    tableBody.innerHTML = orders.map(ord => `
      <tr>
        <td>#ORD-${ord.id}</td>
        <td><strong>${ord.customer_name}</strong><br><small>${ord.phone}</small></td>
        <td>${MainModule.formatCurrency(ord.total_amount)}</td>
        <td><span class="badge ${ord.payment_status === 'PAID' ? 'bg-success' : 'bg-warning text-dark'}">${ord.payment_status}</span></td>
        <td>
          <select onchange="AdminModule.updateOrderStatus(${ord.id}, this.value)" class="form-select form-select-sm">
            <option value="PENDING" ${ord.order_status === 'PENDING' ? 'selected' : ''}>Chờ xử lý</option>
            <option value="CONFIRMED" ${ord.order_status === 'CONFIRMED' ? 'selected' : ''}>Đã xác nhận</option>
            <option value="SHIPPING" ${ord.order_status === 'SHIPPING' ? 'selected' : ''}>Đang giao</option>
            <option value="DELIVERED" ${ord.order_status === 'DELIVERED' ? 'selected' : ''}>Đã giao</option>
            <option value="CANCELLED" ${ord.order_status === 'CANCELLED' ? 'selected' : ''}>Đã hủy</option>
          </select>
        </td>
        <td>${MainModule.formatDate(ord.created_at)}</td>
      </tr>
    `).join('');
  },

  updateAppointmentStatus(id, newStatus) {
    const appointments = StorageModule.getData(STORAGE_KEYS.APPOINTMENTS);
    const apt = appointments.find(a => a.id === id);
    if (apt) {
      apt.status = newStatus;
      StorageModule.saveData(STORAGE_KEYS.APPOINTMENTS, appointments);
      MainModule.showToast(`Đã chuyển trạng thái lịch hẹn #APT-${id} thành ${newStatus}`);
    }
  },

  updateOrderStatus(id, newStatus) {
    const orders = StorageModule.getData(STORAGE_KEYS.ORDERS);
    const ord = orders.find(o => o.id === id);
    if (ord) {
      ord.order_status = newStatus;
      StorageModule.saveData(STORAGE_KEYS.ORDERS, orders);
      MainModule.showToast(`Đã chuyển trạng thái đơn hàng #ORD-${id} thành ${newStatus}`);
    }
  },

  toggleUserStatus(id) {
    const users = StorageModule.getData(STORAGE_KEYS.USERS);
    const user = users.find(u => u.id === id);
    if (user) {
      user.status = user.status === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE';
      StorageModule.saveData(STORAGE_KEYS.USERS, users);
      MainModule.showToast(`Đã thay đổi trạng thái tài khoản ${user.email}`);
      this.renderUsersTab();
    }
  },

  resetDemoData() {
    if (!confirm('CẢNH BÁO: Thao tác này sẽ đặt lại toàn bộ dữ liệu localStorage về mặc định! Bạn có muốn tiếp tục?')) return;
    StorageModule.initDemoData(true);
    MainModule.showToast('Đã khôi phục dữ liệu Demo thành công!');
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('adminSidebar')) {
    if (AdminModule.checkAdminAccess()) {
      AdminModule.renderDashboardStats();
      AdminModule.renderUsersTab();
      AdminModule.renderAppointmentsTab();
      AdminModule.renderOrdersTab();

      const btnReset = document.getElementById('btnResetDemoData');
      if (btnReset) {
        btnReset.addEventListener('click', () => AdminModule.resetDemoData());
      }
    }
  }
});
