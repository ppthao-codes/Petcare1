/* ============================================================
   PETCARE APPOINTMENTS MODULE
   Booking Flow, Service Dynamic Calculation, Transport Toggle, User Appointments List.
   ============================================================ */

const AppointmentsModule = {
  initBookingForm() {
    const form = document.getElementById('appointmentBookingForm');
    if (!form) return;

    // Populate Pets dropdown for logged in user
    const currentUser = AuthModule.getCurrentUser();
    const petSelect = document.getElementById('bookingPetSelect');
    if (petSelect && AuthModule.isLoggedIn()) {
      const pets = StorageModule.getData(STORAGE_KEYS.PETS).filter(p => p.user_id === currentUser.id);
      petSelect.innerHTML = `<option value="">-- Chọn thú cưng của bạn --</option>` +
        pets.map(p => `<option value="${p.id}">${p.name} (${p.species} - ${p.breed})</option>`).join('');
    }

    // Populate Services Category & Service Item
    const serviceCategorySelect = document.getElementById('bookingCategorySelect');
    const serviceSelect = document.getElementById('bookingServiceSelect');

    if (serviceCategorySelect && serviceSelect) {
      serviceCategorySelect.addEventListener('change', (e) => {
        const cat = e.target.value;
        const allServices = StorageModule.getData(STORAGE_KEYS.SERVICES);
        const filteredServices = cat ? allServices.filter(s => s.category === cat) : allServices;

        serviceSelect.innerHTML = `<option value="">-- Chọn dịch vụ cụ thể --</option>` +
          filteredServices.map(s => `<option value="${s.id}" data-price="${s.price}">${s.name} (${MainModule.formatCurrency(s.price)})</option>`).join('');
        this.updateSummary();
      });
    }

    // Transport Toggle Address Input
    const transportTypeRadios = document.querySelectorAll('input[name="transportType"]');
    const pickupAddressBox = document.getElementById('pickupAddressContainer');

    transportTypeRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        if (pickupAddressBox) {
          pickupAddressBox.style.display = e.target.value === 'HOME_PICKUP' ? 'block' : 'none';
        }
        this.updateSummary();
      });
    });

    // Form change triggers summary update
    form.addEventListener('change', () => this.updateSummary());

    // Submit handler
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleBookingSubmit();
    });
  },

  updateSummary() {
    const summaryPet = document.getElementById('sumPet');
    const summaryService = document.getElementById('sumService');
    const summaryDoctor = document.getElementById('sumDoctor');
    const summaryDateTime = document.getElementById('sumDateTime');
    const summaryTransport = document.getElementById('sumTransport');
    const summaryPrice = document.getElementById('sumPrice');

    if (!summaryPet) return;

    const petSelect = document.getElementById('bookingPetSelect');
    const serviceSelect = document.getElementById('bookingServiceSelect');
    const doctorSelect = document.getElementById('bookingDoctorSelect');
    const dateInput = document.getElementById('bookingDate');
    const timeInput = document.getElementById('bookingTime');
    const transportRadio = document.querySelector('input[name="transportType"]:checked');

    let servicePrice = 0;
    let transportFee = 0;

    if (petSelect && petSelect.selectedIndex > 0) {
      summaryPet.textContent = petSelect.options[petSelect.selectedIndex].text;
    } else {
      summaryPet.textContent = 'Chưa chọn';
    }

    if (serviceSelect && serviceSelect.selectedIndex > 0) {
      summaryService.textContent = serviceSelect.options[serviceSelect.selectedIndex].text;
      const selectedOpt = serviceSelect.options[serviceSelect.selectedIndex];
      servicePrice = parseFloat(selectedOpt.getAttribute('data-price')) || 0;
    } else {
      summaryService.textContent = 'Chưa chọn';
    }

    if (doctorSelect && doctorSelect.value) {
      summaryDoctor.textContent = doctorSelect.options[doctorSelect.selectedIndex].text;
    } else {
      summaryDoctor.textContent = 'Bác sĩ trực ban';
    }

    if (dateInput && dateInput.value && timeInput && timeInput.value) {
      summaryDateTime.textContent = `${timeInput.value} - ${MainModule.formatDate(dateInput.value)}`;
    } else {
      summaryDateTime.textContent = 'Chưa chọn ngày giờ';
    }

    if (transportRadio && transportRadio.value === 'HOME_PICKUP') {
      transportFee = 100000;
      summaryTransport.textContent = `Vận chuyển tại nhà (+${MainModule.formatCurrency(transportFee)})`;
    } else {
      summaryTransport.textContent = 'Khách tự đưa thú cưng đến cửa hàng';
    }

    const totalPrice = servicePrice + transportFee;
    summaryPrice.textContent = MainModule.formatCurrency(totalPrice);
  },

  handleBookingSubmit() {
    if (!AuthModule.isLoggedIn()) {
      AuthModule.showAuthModal();
      return;
    }

    const petSelect = document.getElementById('bookingPetSelect');
    const serviceSelect = document.getElementById('bookingServiceSelect');
    const doctorSelect = document.getElementById('bookingDoctorSelect');
    const dateInput = document.getElementById('bookingDate');
    const timeInput = document.getElementById('bookingTime');
    const transportRadio = document.querySelector('input[name="transportType"]:checked');
    const pickupAddress = document.getElementById('pickupAddress');
    const bookingNote = document.getElementById('bookingNote');

    if (!petSelect.value || !serviceSelect.value || !dateInput.value || !timeInput.value) {
      MainModule.showToast('Vui lòng điền đầy đủ các thông tin bắt buộc!', 'error');
      return;
    }

    const currentUser = AuthModule.getCurrentUser();
    const appointments = StorageModule.getData(STORAGE_KEYS.APPOINTMENTS);
    const newId = StorageModule.generateId(appointments);

    const newAppointment = {
      id: newId,
      user_id: currentUser.id,
      pet_id: parseInt(petSelect.value),
      service_id: parseInt(serviceSelect.value),
      doctor_name: doctorSelect.value || 'Bác sĩ trực ban',
      appointment_date: dateInput.value,
      appointment_time: timeInput.value,
      transport_type: transportRadio ? transportRadio.value : 'SELF',
      pickup_address: pickupAddress ? pickupAddress.value : '',
      note: bookingNote ? bookingNote.value : '',
      status: 'PENDING',
      created_at: new Date().toISOString().split('T')[0]
    };

    appointments.push(newAppointment);
    StorageModule.saveData(STORAGE_KEYS.APPOINTMENTS, appointments);

    // Show Success Modal
    this.showSuccessModal(newId);
  },

  showSuccessModal(appointmentId) {
    let modalEl = document.getElementById('appointmentSuccessModal');
    if (!modalEl) {
      const modalHTML = `
        <div class="modal fade" id="appointmentSuccessModal" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content" style="border-radius: 16px; border: none; overflow: hidden;">
              <div class="modal-header bg-teal text-white" style="background-color: var(--primary-color);">
                <h5 class="modal-title font-weight-bold"><i class="bi bi-check-circle-fill me-2"></i>Đặt Lịch Thành Công</h5>
              </div>
              <div class="modal-body text-center py-4">
                <div class="badge-status-completed d-inline-block px-3 py-2 rounded-pill font-weight-bold mb-3" style="font-size: 1.1rem;">
                  Mã Lịch Hẹn: #PC-APT-${appointmentId}
                </div>
                <p class="text-muted mb-4">Cảm ơn bạn đã đặt lịch tại PetCare! Nhân viên tư vấn sẽ liên hệ xác nhận lịch hẹn với bạn trong thời gian sớm nhất.</p>
                <div class="d-flex justify-content-center gap-3">
                  <a href="../pages/appointments.html" class="btn btn-petcare">Xem Lịch Sử Lịch Hẹn</a>
                  <a href="../pages/index.html" class="btn btn-outline-petcare">Về Trang Chủ</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHTML);
      modalEl = document.getElementById('appointmentSuccessModal');
    }

    const bsModal = new bootstrap.Modal(modalEl);
    bsModal.show();
  },

  renderUserAppointments() {
    const tableBody = document.getElementById('userAppointmentsTableBody');
    if (!tableBody) return;

    if (!AuthModule.isLoggedIn()) {
      tableBody.innerHTML = `<tr><td colspan="7" class="text-center py-4 text-muted">Vui lòng <a href="../pages/login.html">Đăng nhập</a> để xem lịch hẹn của bạn.</td></tr>`;
      return;
    }

    const currentUser = AuthModule.getCurrentUser();
    const appointments = StorageModule.getData(STORAGE_KEYS.APPOINTMENTS).filter(a => a.user_id === currentUser.id);
    const pets = StorageModule.getData(STORAGE_KEYS.PETS);
    const services = StorageModule.getData(STORAGE_KEYS.SERVICES);

    if (appointments.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" class="text-center py-4 text-muted">Bạn chưa có lịch hẹn nào. <a href="../pages/appointments.html">Đặt lịch ngay!</a></td></tr>`;
      return;
    }

    tableBody.innerHTML = appointments.map(apt => {
      const pet = pets.find(p => p.id === apt.pet_id) || { name: 'Thú cưng' };
      const service = services.find(s => s.id === apt.service_id) || { name: 'Dịch vụ', price: 0 };
      const statusBadge = this.getStatusBadgeHTML(apt.status);

      return `
        <tr>
          <td><strong>#PC-APT-${apt.id}</strong></td>
          <td><i class="bi bi-heart-fill text-danger me-1"></i>${pet.name}</td>
          <td>${service.name}</td>
          <td>${apt.doctor_name}</td>
          <td>${apt.appointment_time} - ${MainModule.formatDate(apt.appointment_date)}</td>
          <td>${statusBadge}</td>
          <td>
            ${apt.status === 'PENDING' ? `<button onclick="AppointmentsModule.cancelAppointment(${apt.id})" class="btn btn-outline-danger btn-sm">Hủy Lịch</button>` : '-'}
          </td>
        </tr>
      `;
    }).join('');
  },

  getStatusBadgeHTML(status) {
    switch (status) {
      case 'PENDING': return `<span class="badge badge-status-pending">Chờ xác nhận</span>`;
      case 'CONFIRMED': return `<span class="badge badge-status-confirmed">Đã xác nhận</span>`;
      case 'IN_PROGRESS': return `<span class="badge badge-status-progress">Đang thực hiện</span>`;
      case 'COMPLETED': return `<span class="badge badge-status-completed">Hoàn thành</span>`;
      case 'CANCELLED': return `<span class="badge badge-status-cancelled">Đã hủy</span>`;
      default: return `<span class="badge bg-secondary">${status}</span>`;
    }
  },

  cancelAppointment(id) {
    if (!confirm('Bạn có chắc chắn muốn hủy lịch hẹn này?')) return;
    const appointments = StorageModule.getData(STORAGE_KEYS.APPOINTMENTS);
    const apt = appointments.find(a => a.id === id);
    if (apt) {
      apt.status = 'CANCELLED';
      StorageModule.saveData(STORAGE_KEYS.APPOINTMENTS, appointments);
      MainModule.showToast('Đã hủy lịch hẹn.');
      this.renderUserAppointments();
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  AppointmentsModule.initBookingForm();
  AppointmentsModule.renderUserAppointments();
});
