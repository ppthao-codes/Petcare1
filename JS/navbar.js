/* ============================================================
   PETCARE NAVBAR MODULE
   Renders user dynamic menu, search bar trigger, cart counter.
   ============================================================ */

const NavbarModule = {
  renderNavbarUser() {
    const userContainer = document.getElementById('navbarUserContainer');
    if (!userContainer) return;

    const currentUser = AuthModule.getCurrentUser();
    if (AuthModule.isLoggedIn() && currentUser) {
      const isAdmin = currentUser.role === 'ADMIN';
      userContainer.innerHTML = `
        <div class="dropdown">
          <button class="btn btn-outline-petcare dropdown-toggle d-flex align-items-center gap-2" type="button" id="userDropdown" data-bs-toggle="dropdown" aria-expanded="false">
            <img src="${currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'}" class="rounded-circle" width="28" height="28" style="object-fit:cover;" alt="Avatar">
            <span>Xin chào, <strong>${currentUser.full_name}</strong></span>
          </button>
          <ul class="dropdown-menu dropdown-menu-end dropdown-user-menu" aria-labelledby="userDropdown">
            ${isAdmin ? `
              <li><a class="dropdown-item text-danger font-weight-bold" href="../pages/admin.html"><i class="bi bi-speedometer2 me-2"></i>Trang Quản Trị Admin</a></li>
              <li><hr class="dropdown-divider"></li>
            ` : ''}
            <li><a class="dropdown-item" href="../pages/profile.html"><i class="bi bi-person-lines-fill me-2"></i>Hồ Sơ Cá Nhân</a></li>
            <li><a class="dropdown-item" href="../pages/pets.html"><i class="bi bi-heart-fill me-2"></i>Thú Cưng Của Tôi</a></li>
            <li><a class="dropdown-item" href="../pages/appointments.html"><i class="bi bi-calendar-check-fill me-2"></i>Lịch Hẹn Của Tôi</a></li>
            <li><a class="dropdown-item" href="../pages/medical-record.html"><i class="bi bi-journal-medical me-2"></i>Hồ Sơ Khám Bệnh</a></li>
            <li><a class="dropdown-item" href="../pages/vaccinations.html"><i class="bi bi-shield-fill-plus me-2"></i>Lịch Tiêm Phòng</a></li>
            <li><a class="dropdown-item" href="../pages/invoices.html"><i class="bi bi-receipt-cutoff me-2"></i>Hóa Đơn & Đơn Hàng</a></li>
            <li><a class="dropdown-item" href="../pages/reviews.html"><i class="bi bi-star-fill me-2"></i>Đánh Giá Của Tôi</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item text-danger" href="#" id="btnLogoutAction"><i class="bi bi-box-arrow-right me-2"></i>Đăng Xuất</a></li>
          </ul>
        </div>
      `;

      const btnLogout = document.getElementById('btnLogoutAction');
      if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
          e.preventDefault();
          AuthModule.logout();
        });
      }
    } else {
      userContainer.innerHTML = `
        <div class="d-flex align-items-center gap-2">
          <a href="../pages/login.html" class="btn btn-outline-petcare btn-sm px-3">Đăng Nhập</a>
          <a href="../pages/register.html" class="btn btn-petcare btn-sm px-3">Đăng Ký</a>
        </div>
      `;
    }
  },

  highlightActivePage() {
    const currentPath = window.location.pathname.toLowerCase();
    const navLinks = document.querySelectorAll('.nav-link-petcare');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && currentPath.includes(href.replace('../', '').toLowerCase())) {
        link.classList.add('active');
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  NavbarModule.renderNavbarUser();
  NavbarModule.highlightActivePage();
});
