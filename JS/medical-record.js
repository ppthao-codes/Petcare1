/* ============================================================
   PETCARE MEDICAL RECORDS MODULE
   Timeline history display of medical visits, diagnosis, and prescriptions.
   ============================================================ */

const MedicalRecordModule = {
  renderMedicalHistory() {
    const container = document.getElementById('medicalRecordsContainer');
    if (!container) return;

    if (!AuthModule.isLoggedIn()) {
      container.innerHTML = `
        <div class="text-center py-5">
          <i class="bi bi-shield-lock display-3 text-muted"></i>
          <h5 class="mt-3 font-weight-bold">Yêu Cầu Đăng Nhập</h5>
          <p class="text-muted">Bạn cần đăng nhập để xem lịch sử khám và hồ sơ bệnh án của thú cưng.</p>
          <a href="../pages/login.html" class="btn btn-petcare mt-2">Đăng Nhập Ngay</a>
        </div>
      `;
      return;
    }

    const currentUser = AuthModule.getCurrentUser();
    const pets = StorageModule.getData(STORAGE_KEYS.PETS).filter(p => p.user_id === currentUser.id);
    const petIds = pets.map(p => p.id);

    const medicalRecords = StorageModule.getData(STORAGE_KEYS.MEDICAL_RECORDS).filter(m => petIds.includes(m.pet_id));

    if (medicalRecords.length === 0) {
      container.innerHTML = `
        <div class="text-center py-5">
          <i class="bi bi-journal-x display-3 text-muted"></i>
          <h5 class="mt-3 font-weight-bold">Chưa Có Hồ Sơ Khám Bệnh</h5>
          <p class="text-muted">Thú cưng của bạn chưa có lịch sử khám bệnh nào tại PetCare.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = medicalRecords.map(rec => {
      const pet = pets.find(p => p.id === rec.pet_id) || { name: 'Thú cưng', breed: '' };
      return `
        <div class="medical-timeline-item">
          <div class="medical-header">
            <div>
              <h5 class="font-weight-bold mb-0"><i class="bi bi-heart-pulse-fill text-danger me-2"></i>${pet.name} (${pet.breed})</h5>
              <small class="text-muted"><i class="bi bi-calendar-event me-1"></i>Ngày khám: ${MainModule.formatDate(rec.visit_date)}</small>
            </div>
            <span class="doctor-badge"><i class="bi bi-person-badge me-1"></i>${rec.doctor_name}</span>
          </div>
          <div class="row g-3">
            <div class="col-md-6">
              <p class="mb-1 text-muted">Triệu chứng ban đầu:</p>
              <p class="font-weight-bold">${rec.symptoms}</p>
            </div>
            <div class="col-md-6">
              <p class="mb-1 text-muted">Chẩn đoán y khoa:</p>
              <p class="font-weight-bold text-teal">${rec.diagnosis}</p>
            </div>
            <div class="col-md-6">
              <p class="mb-1 text-muted">Phương pháp điều trị:</p>
              <p class="mb-0">${rec.treatment}</p>
            </div>
            <div class="col-md-6">
              <p class="mb-1 text-muted">Thuốc kê đơn:</p>
              <p class="mb-0 text-primary font-weight-bold">${rec.medicine || 'Không kê đơn'}</p>
            </div>
          </div>
          ${rec.follow_up_date ? `
            <div class="alert alert-warning py-2 mt-3 mb-0 d-flex align-items-center gap-2">
              <i class="bi bi-bell-fill"></i>
              <span>Lịch tái khám dự kiến: <strong>${MainModule.formatDate(rec.follow_up_date)}</strong> - ${rec.notes || 'Vận chuyển tại nhà hoặc mang thú cưng trực tiếp đến phòng khám.'}</span>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  MedicalRecordModule.renderMedicalHistory();
});
