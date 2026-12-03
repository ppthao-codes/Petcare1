/* ============================================================
   PETCARE VACCINATIONS MODULE
   Vaccination schedule list, status indicators & due warnings.
   ============================================================ */

const VaccinationsModule = {
  renderVaccinationsList() {
    const container = document.getElementById('vaccinationsContainer');
    const warningAlert = document.getElementById('vaccinationWarningAlert');
    if (!container) return;

    if (!AuthModule.isLoggedIn()) {
      container.innerHTML = `
        <div class="text-center py-5">
          <i class="bi bi-shield-lock display-3 text-muted"></i>
          <h5 class="mt-3 font-weight-bold">Yêu Cầu Đăng Nhập</h5>
          <p class="text-muted">Vui lòng đăng nhập để xem lịch tiêm phòng và cảnh báo nhắc lịch cho thú cưng.</p>
          <a href="../pages/login.html" class="btn btn-petcare mt-2">Đăng Nhập Ngay</a>
        </div>
      `;
      return;
    }

    const currentUser = AuthModule.getCurrentUser();
    const pets = StorageModule.getData(STORAGE_KEYS.PETS).filter(p => p.user_id === currentUser.id);
    const petIds = pets.map(p => p.id);

    const vaccinations = StorageModule.getData(STORAGE_KEYS.VACCINATIONS).filter(v => petIds.includes(v.pet_id));

    let hasDueVaccines = false;

    if (vaccinations.length === 0) {
      container.innerHTML = `
        <div class="text-center py-5">
          <i class="bi bi-shield-slash display-3 text-muted"></i>
          <h5 class="mt-3 font-weight-bold">Chưa Có Hồ Sơ Tiêm Phòng</h5>
          <p class="text-muted">Thú cưng của bạn chưa có lịch sử tiêm phòng nào tại hệ thống.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = vaccinations.map(v => {
      const pet = pets.find(p => p.id === v.pet_id) || { name: 'Thú cưng' };
      const statusObj = this.calculateVaccineStatus(v.next_date);

      if (statusObj.code === 'DUE_SOON' || statusObj.code === 'OVERDUE') {
        hasDueVaccines = true;
      }

      return `
        <div class="card mb-3 shadow-sm border-0" style="border-radius: 12px; border-left: 5px solid ${statusObj.color} !important;">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <h5 class="font-weight-bold mb-0"><i class="bi bi-syringe text-teal me-2"></i>${v.vaccine_name}</h5>
              <span class="badge ${statusObj.badgeClass}">${statusObj.label}</span>
            </div>
            <div class="row text-muted small">
              <div class="col-md-3">Thú cưng: <strong class="text-dark">${pet.name}</strong></div>
              <div class="col-md-3">Ngày tiêm: <strong class="text-dark">${MainModule.formatDate(v.vaccination_date)}</strong></div>
              <div class="col-md-3">Ngày tiêm tiếp theo: <strong style="color: ${statusObj.color};">${MainModule.formatDate(v.next_date)}</strong></div>
              <div class="col-md-3">Bác sĩ thực hiện: <strong class="text-dark">${v.doctor_name}</strong></div>
            </div>
            ${v.notes ? `<p class="mt-2 mb-0 text-muted small">Ghi chú: ${v.notes}</p>` : ''}
          </div>
        </div>
      `;
    }).join('');

    if (warningAlert && hasDueVaccines) {
      warningAlert.style.display = 'flex';
      warningAlert.innerHTML = `
        <i class="bi bi-exclamation-triangle-fill fs-4 me-3 text-warning"></i>
        <div>
          <strong>CẢNH BÁO TIÊM PHÒNG:</strong> Bạn có thú cưng sắp đến hạn hoặc đã quá hạn tiêm phòng nhắc lại. Vui lòng đặt lịch ngay để đảm bảo sức khỏe cho bé!
        </div>
      `;
    }
  },

  calculateVaccineStatus(nextDateStr) {
    if (!nextDateStr) return { code: 'DONE', label: 'Đã tiêm', color: '#10b981', badgeClass: 'bg-success' };

    const today = new Date();
    const nextDate = new Date(nextDateStr);
    const diffTime = nextDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { code: 'OVERDUE', label: 'Quá hạn tiêm', color: '#ef4444', badgeClass: 'bg-danger' };
    } else if (diffDays <= 30) {
      return { code: 'DUE_SOON', label: 'Sắp đến hạn', color: '#f59e0b', badgeClass: 'bg-warning text-dark' };
    } else {
      return { code: 'DONE', label: 'Đã tiêm đầy đủ', color: '#10b981', badgeClass: 'bg-success' };
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  VaccinationsModule.renderVaccinationsList();
});
