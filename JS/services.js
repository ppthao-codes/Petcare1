/* ============================================================
   PETCARE SERVICES MODULE
   Renders catalog of Medical, Spa, Boarding, and Transport services.
   ============================================================ */

const ServicesModule = {
  renderServicesList(category = 'ALL') {
    const container = document.getElementById('servicesGridContainer');
    if (!container) return;

    let services = StorageModule.getData(STORAGE_KEYS.SERVICES);
    if (category !== 'ALL') {
      services = services.filter(s => s.category === category);
    }

    container.innerHTML = services.map(service => `
      <div class="col-lg-4 col-md-6 mb-4">
        <div class="pet-card">
          <div class="position-relative">
            <img src="${service.image}" class="pet-card-img" alt="${service.name}">
            <span class="pet-species-badge">${service.category === 'MEDICAL' ? '🏥 Khám Bệnh' : service.category === 'SPA' ? '✂️ Spa Grooming' : service.category === 'BOARDING' ? '🏨 Lưu Trú' : '🚚 Vận Chuyển'}</span>
          </div>
          <div class="pet-card-body">
            <h5 class="font-weight-bold mb-2">${service.name}</h5>
            <p class="text-muted small flex-fill">${service.description}</p>
            
            <div class="d-flex justify-content-between align-items-center my-3">
              <span class="service-price-tag">${MainModule.formatCurrency(service.price)}</span>
              <span class="service-duration-badge"><i class="bi bi-clock me-1"></i>${service.duration}</span>
            </div>

            <div class="d-flex gap-2">
              <a href="../pages/appointments.html?service_id=${service.id}" class="btn btn-petcare btn-sm flex-fill"><i class="bi bi-calendar-check-fill me-1"></i>Đặt Lịch</a>
              <button onclick="ServicesModule.showDetailModal(${service.id})" class="btn btn-outline-petcare btn-sm"><i class="bi bi-info-circle-fill"></i></button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  },

  showDetailModal(id) {
    const services = StorageModule.getData(STORAGE_KEYS.SERVICES);
    const service = services.find(s => s.id === id);
    if (!service) return;

    let modalEl = document.getElementById('serviceDetailModal');
    if (!modalEl) {
      const modalHTML = `
        <div class="modal fade" id="serviceDetailModal" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content" style="border-radius: 16px;">
              <div class="modal-header bg-light">
                <h5 class="modal-title font-weight-bold" id="modalServiceTitle">Chi Tiết Dịch Vụ</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body" id="modalServiceBody"></div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHTML);
      modalEl = document.getElementById('serviceDetailModal');
    }

    document.getElementById('modalServiceTitle').textContent = service.name;
    document.getElementById('modalServiceBody').innerHTML = `
      <img src="${service.image}" class="img-fluid rounded mb-3" style="max-height: 250px; width: 100%; object-fit: cover;">
      <p><strong>Mô tả chi tiết:</strong> ${service.description}</p>
      <div class="bg-light p-3 rounded mb-3">
        <div class="d-flex justify-content-between mb-2"><span>Thời lượng:</span><strong>${service.duration}</strong></div>
        <div class="d-flex justify-content-between"><span>Chi phí dịch vụ:</span><strong class="text-teal fs-5">${MainModule.formatCurrency(service.price)}</strong></div>
      </div>
      <div class="text-end">
        <a href="../pages/appointments.html?service_id=${service.id}" class="btn btn-petcare"><i class="bi bi-calendar-plus me-1"></i>Đặt Lịch Ngay</a>
      </div>
    `;

    const bsModal = new bootstrap.Modal(modalEl);
    bsModal.show();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('servicesGridContainer')) {
    ServicesModule.renderServicesList();

    const categoryTabs = document.querySelectorAll('.service-category-nav .nav-link');
    categoryTabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        categoryTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const cat = tab.getAttribute('data-category');
        ServicesModule.renderServicesList(cat);
      });
    });
  }
});
