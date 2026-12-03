/* ============================================================
   PETCARE AUTHENTICATION MODULE
   Handles Login, Register, Logout, Authorization and Login Required Modal.
   ============================================================ */

const AuthModule = {
  getCurrentUser() {
    return StorageModule.getData(STORAGE_KEYS.CURRENT_USER);
  },

  isLoggedIn() {
    const user = this.getCurrentUser();
    return user && user.id ? true : false;
  },

  isAdmin() {
    const user = this.getCurrentUser();
    return user && user.role === 'ADMIN';
  },

  login(email, password) {
    const users = StorageModule.getData(STORAGE_KEYS.USERS);
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      if (user.status === 'BLOCKED') {
        return { success: false, message: 'Tài khoản của bạn đã bị khóa!' };
      }
      StorageModule.saveData(STORAGE_KEYS.CURRENT_USER, user);
      return { success: true, user };
    }
    return { success: false, message: 'Email hoặc mật khẩu không chính xác!' };
  },

  register(userData) {
    const users = StorageModule.getData(STORAGE_KEYS.USERS);
    if (users.some(u => u.email === userData.email)) {
      return { success: false, message: 'Email này đã được đăng ký!' };
    }
    const newUser = {
      id: StorageModule.generateId(users),
      full_name: userData.full_name,
      email: userData.email,
      password: userData.password,
      phone: userData.phone,
      address: userData.address || '',
      role: 'CUSTOMER',
      status: 'ACTIVE',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
    };
    users.push(newUser);
    StorageModule.saveData(STORAGE_KEYS.USERS, users);
    return { success: true, user: newUser };
  },

  logout() {
    StorageModule.removeData(STORAGE_KEYS.CURRENT_USER);
    window.location.href = '../pages/login.html';
  },

  requireAuth(callback) {
    if (!this.isLoggedIn()) {
      this.showAuthModal();
      return false;
    }
    if (typeof callback === 'function') callback();
    return true;
  },

  showAuthModal() {
    let modalEl = document.getElementById('authRequiredModal');
    if (!modalEl) {
      const modalHTML = `
        <div class="modal fade" id="authRequiredModal" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content" style="border-radius: 16px; border: none; overflow: hidden;">
              <div class="modal-header bg-light" style="border-bottom: 1px solid #e2e8f0;">
                <h5 class="modal-title font-weight-bold text-dark">
                  <i class="bi bi-lock-fill text-warning me-2"></i>Yêu Cầu Đăng Nhập
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body text-center py-4">
                <i class="bi bi-person-circle text-teal display-4 mb-3" style="color: var(--primary-color);"></i>
                <h6 class="font-weight-bold mb-2">Bạn chưa đăng nhập!</h6>
                <p class="text-muted mb-4">Vui lòng đăng nhập hoặc đăng ký tài khoản để sử dụng đầy đủ các dịch vụ đặt lịch, lưu hồ sơ và mua sắm tại PetCare.</p>
                <div class="d-flex justify-content-center gap-3">
                  <a href="../pages/login.html" class="btn btn-petcare px-4">Đăng Nhập</a>
                  <a href="../pages/register.html" class="btn btn-outline-petcare px-4">Đăng Ký</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHTML);
      modalEl = document.getElementById('authRequiredModal');
    }
    const bsModal = new bootstrap.Modal(modalEl);
    bsModal.show();
  }
};
