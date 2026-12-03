/* ============================================================
   PETCARE PETS MANAGEMENT MODULE
   CRUD operations for User Pets with reactive DOM rendering & filters.
   ============================================================ */

const PetsModule = {
  renderPetsList(searchQuery = '', speciesFilter = 'ALL') {
    const container = document.getElementById('petsGridContainer');
    if (!container) return;

    const currentUser = AuthModule.getCurrentUser();
    let pets = StorageModule.getData(STORAGE_KEYS.PETS);

    // If customer, only show customer's own pets
    if (AuthModule.isLoggedIn() && currentUser.role !== 'ADMIN') {
      pets = pets.filter(p => p.user_id === currentUser.id);
    }

    // Apply Search
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      pets = pets.filter(p => p.name.toLowerCase().includes(q) || p.breed.toLowerCase().includes(q) || p.color.toLowerCase().includes(q));
    }

    // Apply Species Filter
    if (speciesFilter !== 'ALL') {
      pets = pets.filter(p => p.species === speciesFilter);
    }

    if (pets.length === 0) {
      container.innerHTML = `
        <div class="col-12 text-center py-5">
          <i class="bi bi-heartbreak display-1 text-muted"></i>
          <h5 class="mt-3 font-weight-bold">Chưa có thông tin thú cưng</h5>
          <p class="text-muted">Bạn chưa đăng ký thú cưng nào hoặc không tìm thấy kết quả phù hợp.</p>
          <a href="../pages/add-pet.html" class="btn btn-petcare mt-2"><i class="bi bi-plus-lg me-1"></i>Thêm Thú Cưng Ngay</a>
        </div>
      `;
      return;
    }

    container.innerHTML = pets.map(pet => `
      <div class="col-lg-4 col-md-6 mb-4">
        <div class="pet-card">
          <div class="position-relative">
            <img src="${pet.image || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80'}" class="pet-card-img" alt="${pet.name}">
            <span class="pet-species-badge">${pet.species === 'Chó' ? '🐶 Chó' : pet.species === 'Mèo' ? '🐱 Mèo' : '🐾 Khác'}</span>
          </div>
          <div class="pet-card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <h5 class="font-weight-bold mb-0">${pet.name}</h5>
              <span class="health-status-tag"><i class="bi bi-check-circle-fill"></i> ${pet.health_status || 'Bình thường'}</span>
            </div>
            
            <div class="pet-info-item">
              <span>Giống:</span>
              <span>${pet.breed}</span>
            </div>
            <div class="pet-info-item">
              <span>Giới tính:</span>
              <span>${pet.gender}</span>
            </div>
            <div class="pet-info-item">
              <span>Ngày sinh:</span>
              <span>${MainModule.formatDate(pet.birth_date)}</span>
            </div>
            <div class="pet-info-item">
              <span>Cân nặng:</span>
              <span>${pet.weight} kg</span>
            </div>
            <div class="pet-info-item">
              <span>Màu sắc:</span>
              <span>${pet.color}</span>
            </div>
            <div class="pet-info-item">
              <span>Tiêm phòng:</span>
              <span class="text-teal">${pet.vaccination_status}</span>
            </div>

            <div class="d-flex gap-2 mt-3 pt-2 border-top">
              <button onclick="PetsModule.viewPetDetail(${pet.id})" class="btn btn-outline-petcare btn-sm flex-fill"><i class="bi bi-eye-fill"></i> Xem Hồ Sơ</button>
              <button onclick="PetsModule.deletePet(${pet.id})" class="btn btn-outline-danger btn-sm"><i class="bi bi-trash-fill"></i></button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  },

  addPet(formData) {
    if (!AuthModule.isLoggedIn()) {
      AuthModule.showAuthModal();
      return;
    }
    const currentUser = AuthModule.getCurrentUser();
    const pets = StorageModule.getData(STORAGE_KEYS.PETS);
    const newPet = {
      id: StorageModule.generateId(pets),
      user_id: currentUser.id,
      name: formData.name,
      species: formData.species,
      breed: formData.breed,
      gender: formData.gender,
      birth_date: formData.birth_date,
      weight: parseFloat(formData.weight) || 1.0,
      color: formData.color,
      origin: formData.origin || 'Việt Nam',
      vaccination_status: formData.vaccination_status || 'Chưa cập nhật',
      health_status: formData.health_status || 'Bình thường',
      image: formData.image || (formData.species === 'Mèo' ? 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80' : 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80'),
      notes: formData.notes || ''
    };
    pets.push(newPet);
    StorageModule.saveData(STORAGE_KEYS.PETS, pets);
    MainModule.showToast('Đã thêm thú cưng thành công!');
    setTimeout(() => {
      window.location.href = '../pages/pets.html';
    }, 1000);
  },

  deletePet(id) {
    if (!confirm('Bạn có chắc chắn muốn xóa thú cưng này khỏi hồ sơ?')) return;
    let pets = StorageModule.getData(STORAGE_KEYS.PETS);
    pets = pets.filter(p => p.id !== id);
    StorageModule.saveData(STORAGE_KEYS.PETS, pets);
    MainModule.showToast('Đã xóa thú cưng.');
    this.renderPetsList();
  },

  viewPetDetail(id) {
    const pets = StorageModule.getData(STORAGE_KEYS.PETS);
    const pet = pets.find(p => p.id === id);
    if (!pet) return;

    let modalEl = document.getElementById('petDetailModal');
    if (!modalEl) {
      const modalHTML = `
        <div class="modal fade" id="petDetailModal" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content" style="border-radius: 16px;">
              <div class="modal-header bg-light">
                <h5 class="modal-title font-weight-bold" id="modalPetTitle">Chi Tiết Hồ Sơ Thú Cưng</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body" id="modalPetBody">
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHTML);
      modalEl = document.getElementById('petDetailModal');
    }

    document.getElementById('modalPetTitle').textContent = `Hồ Sơ Thú Cưng: ${pet.name}`;
    document.getElementById('modalPetBody').innerHTML = `
      <div class="text-center mb-3">
        <img src="${pet.image}" class="rounded-circle shadow" width="120" height="120" style="object-fit:cover;">
        <h4 class="font-weight-bold mt-2 mb-0">${pet.name}</h4>
        <span class="badge bg-teal">${pet.species} - ${pet.breed}</span>
      </div>
      <div class="bg-light p-3 rounded mb-3">
        <div class="d-flex justify-content-between mb-2"><span>Giới tính:</span><strong>${pet.gender}</strong></div>
        <div class="d-flex justify-content-between mb-2"><span>Ngày sinh:</span><strong>${MainModule.formatDate(pet.birth_date)}</strong></div>
        <div class="d-flex justify-content-between mb-2"><span>Cân nặng:</span><strong>${pet.weight} kg</strong></div>
        <div class="d-flex justify-content-between mb-2"><span>Màu lông:</span><strong>${pet.color}</strong></div>
        <div class="d-flex justify-content-between mb-2"><span>Tiêm phòng:</span><strong>${pet.vaccination_status}</strong></div>
        <div class="d-flex justify-content-between"><span>Tình trạng sức khỏe:</span><strong class="text-success">${pet.health_status}</strong></div>
      </div>
      <p><strong>Ghi chú:</strong> ${pet.notes || 'Không có ghi chú'}</p>
      <div class="d-flex justify-content-end gap-2">
        <a href="../pages/appointments.html" class="btn btn-petcare btn-sm"><i class="bi bi-calendar-plus me-1"></i>Đặt Lịch Ngay</a>
      </div>
    `;

    const bsModal = new bootstrap.Modal(modalEl);
    bsModal.show();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('petsGridContainer')) {
    PetsModule.renderPetsList();

    const searchInput = document.getElementById('petSearchInput');
    const filterSelect = document.getElementById('petSpeciesFilter');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        PetsModule.renderPetsList(e.target.value, filterSelect ? filterSelect.value : 'ALL');
      });
    }

    if (filterSelect) {
      filterSelect.addEventListener('change', (e) => {
        PetsModule.renderPetsList(searchInput ? searchInput.value : '', e.target.value);
      });
    }
  }

  // Handle Add Pet Form Submit
  const addPetForm = document.getElementById('addPetForm');
  if (addPetForm) {
    addPetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = {
        name: document.getElementById('petName').value,
        species: document.getElementById('petSpecies').value,
        breed: document.getElementById('petBreed').value,
        gender: document.getElementById('petGender').value,
        birth_date: document.getElementById('petBirthDate').value,
        weight: document.getElementById('petWeight').value,
        color: document.getElementById('petColor').value,
        notes: document.getElementById('petNotes').value
      };
      PetsModule.addPet(formData);
    });
  }
});
