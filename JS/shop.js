/* ============================================================
   PETCARE SHOP & PET SALES MODULE
   Renders product catalog and pets for sale with interactive filter, sort & cart action.
   ============================================================ */

const ShopModule = {
  currentCategory: 'ALL',
  currentSort: 'DEFAULT',
  searchQuery: '',

  renderProducts() {
    const container = document.getElementById('productsGridContainer');
    if (!container) return;

    let products = StorageModule.getData(STORAGE_KEYS.PRODUCTS);

    // Filter Category
    if (this.currentCategory !== 'ALL') {
      products = products.filter(p => p.category === this.currentCategory);
    }

    // Filter Search
    if (this.searchQuery.trim() !== '') {
      const q = this.searchQuery.toLowerCase();
      products = products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }

    // Sort
    if (this.currentSort === 'PRICE_ASC') {
      products.sort((a, b) => a.price - b.price);
    } else if (this.currentSort === 'PRICE_DESC') {
      products.sort((a, b) => b.price - a.price);
    } else if (this.currentSort === 'RATING') {
      products.sort((a, b) => b.rating - a.rating);
    }

    if (products.length === 0) {
      container.innerHTML = `
        <div class="col-12 text-center py-5">
          <i class="bi bi-box-seam display-1 text-muted"></i>
          <h5 class="mt-3 font-weight-bold">Không Tìm Thấy Sản Phẩm</h5>
          <p class="text-muted">Không có sản phẩm nào phù hợp với bộ lọc hiện tại.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = products.map(product => `
      <div class="col-xl-4 col-lg-6 col-md-6 mb-4">
        <div class="product-card">
          <img src="${product.image}" class="product-img" alt="${product.name}">
          <div class="p-3 d-flex flex-column flex-fill">
            <span class="badge badge-petcare mb-2 align-self-start">${product.category}</span>
            <h6 class="font-weight-bold mb-2 flex-fill">${product.name}</h6>
            <div class="d-flex align-items-center justify-content-between mb-2">
              <span class="rating-stars"><i class="bi bi-star-fill"></i> ${product.rating}</span>
              <span class="text-muted small">Còn lại: ${product.stock}</span>
            </div>
            <div class="d-flex align-items-center justify-content-between mt-auto">
              <span class="product-price">${MainModule.formatCurrency(product.price)}</span>
              <button onclick="ShopModule.addToCart(${product.id})" class="btn btn-accent btn-sm"><i class="bi bi-cart-plus-fill me-1"></i>Thêm Giỏ</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  },

  renderPetSales() {
    const container = document.getElementById('petSalesGridContainer');
    if (!container) return;

    const petSales = StorageModule.getData(STORAGE_KEYS.PET_SALES).filter(p => p.status === 'AVAILABLE');

    if (petSales.length === 0) {
      container.innerHTML = `<div class="col-12 text-center py-4 text-muted">Hiện tại không có thú cưng đang đăng bán.</div>`;
      return;
    }

    container.innerHTML = petSales.map(pet => `
      <div class="col-lg-4 col-md-6 mb-4">
        <div class="pet-card">
          <div class="position-relative">
            <img src="${pet.image}" class="pet-card-img" alt="${pet.name}">
            <span class="pet-species-badge">${pet.species === 'Chó' ? '🐶' : '🐱'} ${pet.species}</span>
          </div>
          <div class="pet-card-body">
            <h5 class="font-weight-bold mb-1">${pet.name}</h5>
            <p class="text-muted small mb-2">${pet.breed} - ${pet.color}</p>
            <div class="bg-light p-2 rounded mb-3 small">
              <div>Giới tính: <strong>${pet.gender}</strong> | Tuổi: <strong>${pet.age}</strong></div>
              <div>Nguồn gốc: <strong>${pet.origin}</strong></div>
              <div>Tiêm chủng: <strong class="text-success">${pet.vaccination_status}</strong></div>
            </div>
            <div class="d-flex justify-content-between align-items-center mt-auto">
              <span class="fs-5 font-weight-bold text-accent" style="color: var(--accent-color);">${MainModule.formatCurrency(pet.price)}</span>
              <button onclick="ShopModule.showPetSaleDetail(${pet.id})" class="btn btn-petcare btn-sm">Xem Chi Tiết</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  },

  addToCart(productId, qty = 1) {
    let cart = StorageModule.getData(STORAGE_KEYS.CART) || [];
    const products = StorageModule.getData(STORAGE_KEYS.PRODUCTS);
    const product = products.find(p => p.id === productId);

    if (!product) return;

    const existingIndex = cart.findIndex(item => item.product_id === productId);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += qty;
    } else {
      cart.push({
        product_id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        quantity: qty
      });
    }

    StorageModule.saveData(STORAGE_KEYS.CART, cart);
    MainModule.updateCartBadge();
    MainModule.showToast(`Đã thêm "${product.name}" vào giỏ hàng!`);
  },

  showPetSaleDetail(id) {
    const petSales = StorageModule.getData(STORAGE_KEYS.PET_SALES);
    const pet = petSales.find(p => p.id === id);
    if (!pet) return;

    let modalEl = document.getElementById('petSaleDetailModal');
    if (!modalEl) {
      const modalHTML = `
        <div class="modal fade" id="petSaleDetailModal" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content" style="border-radius: 16px;">
              <div class="modal-header bg-light">
                <h5 class="modal-title font-weight-bold" id="modalPetSaleTitle">Thông Tin Thú Cưng Đăng Bán</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body" id="modalPetSaleBody"></div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHTML);
      modalEl = document.getElementById('petSaleDetailModal');
    }

    document.getElementById('modalPetSaleTitle').textContent = `Thú cưng: ${pet.name}`;
    document.getElementById('modalPetSaleBody').innerHTML = `
      <div class="row">
        <div class="col-md-6">
          <img src="${pet.image}" class="img-fluid rounded mb-3" style="width:100%; height:300px; object-fit:cover;">
        </div>
        <div class="col-md-6">
          <h4 class="font-weight-bold mb-2">${pet.name}</h4>
          <h3 class="text-accent font-weight-bold mb-3" style="color: var(--accent-color);">${MainModule.formatCurrency(pet.price)}</h3>
          <div class="bg-light p-3 rounded mb-3">
            <div class="d-flex justify-content-between mb-1"><span>Loài / Giống:</span><strong>${pet.species} - ${pet.breed}</strong></div>
            <div class="d-flex justify-content-between mb-1"><span>Giới tính / Tuổi:</span><strong>${pet.gender} - ${pet.age}</strong></div>
            <div class="d-flex justify-content-between mb-1"><span>Cân nặng / Màu sắc:</span><strong>${pet.weight}kg - ${pet.color}</strong></div>
            <div class="d-flex justify-content-between mb-1"><span>Nguồn gốc xuất xứ:</span><strong>${pet.origin}</strong></div>
            <div class="d-flex justify-content-between"><span>Tình trạng tiêm chủng:</span><strong class="text-success">${pet.vaccination_status}</strong></div>
          </div>
          <p><strong>Mô tả chi tiết:</strong> ${pet.description}</p>
          <button onclick="ShopModule.contactBuyPet('${pet.name}')" class="btn btn-petcare w-100"><i class="bi bi-telephone-fill me-2"></i>Liên Hệ Tư Vấn Mua Thú Cưng</button>
        </div>
      </div>
    `;

    const bsModal = new bootstrap.Modal(modalEl);
    bsModal.show();
  },

  contactBuyPet(petName) {
    alert(`Cảm ơn bạn đã quan tâm bé ${petName}! Vui lòng gọi Hotline 1900 1234 hoặc đến trực tiếp cơ sở PetCare để xem bé.`);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('productsGridContainer')) {
    ShopModule.renderProducts();

    const searchInput = document.getElementById('shopSearchInput');
    const sortSelect = document.getElementById('shopSortSelect');
    const categoryFilterSelect = document.getElementById('shopCategoryFilter');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        ShopModule.searchQuery = e.target.value;
        ShopModule.renderProducts();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        ShopModule.currentSort = e.target.value;
        ShopModule.renderProducts();
      });
    }

    if (categoryFilterSelect) {
      categoryFilterSelect.addEventListener('change', (e) => {
        ShopModule.currentCategory = e.target.value;
        ShopModule.renderProducts();
      });
    }
  }

  if (document.getElementById('petSalesGridContainer')) {
    ShopModule.renderPetSales();
  }
});
