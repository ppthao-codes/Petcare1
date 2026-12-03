/* ============================================================
   PETCARE GLOBAL SYSTEM SEARCH MODULE
   Performs real-time search across Services, Products, Pets for Sale, and News.
   ============================================================ */

const GlobalSearchModule = {
  performSearch(query) {
    if (!query || query.trim().length < 2) return [];

    const q = query.toLowerCase().trim();

    const services = StorageModule.getData(STORAGE_KEYS.SERVICES)
      .filter(s => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q))
      .map(s => ({ type: 'Dịch vụ', title: s.name, desc: s.description, link: `../pages/services.html`, icon: 'bi-calendar-event' }));

    const products = StorageModule.getData(STORAGE_KEYS.PRODUCTS)
      .filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      .map(p => ({ type: 'Sản phẩm', title: p.name, desc: `${MainModule.formatCurrency(p.price)} - ${p.category}`, link: `../pages/shop.html`, icon: 'bi-cart' }));

    const petSales = StorageModule.getData(STORAGE_KEYS.PET_SALES)
      .filter(p => p.name.toLowerCase().includes(q) || p.breed.toLowerCase().includes(q))
      .map(p => ({ type: 'Thú cưng', title: p.name, desc: `${p.breed} - ${MainModule.formatCurrency(p.price)}`, link: `../pages/shop.html`, icon: 'bi-heart' }));

    const news = StorageModule.getData(STORAGE_KEYS.NEWS)
      .filter(n => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q))
      .map(n => ({ type: 'Tin tức', title: n.title, desc: n.summary, link: `../TinTuc/tin-tuc.html`, icon: 'bi-newspaper' }));

    return [...services, ...products, ...petSales, ...news];
  },

  showSearchOverlay() {
    let searchModalEl = document.getElementById('globalSearchModal');
    if (!searchModalEl) {
      const modalHTML = `
        <div class="modal fade" id="globalSearchModal" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content" style="border-radius: 16px;">
              <div class="modal-header">
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-0 fs-5"><i class="bi bi-search"></i></span>
                  <input type="text" id="globalSearchInput" class="form-control border-0 fs-5" placeholder="Tìm kiếm dịch vụ, sản phẩm, thú cưng, bài viết..." autofocus>
                </div>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body" style="max-height: 400px; overflow-y: auto;">
                <div id="globalSearchResults">
                  <p class="text-center text-muted py-4">Nhập từ khóa tìm kiếm trên toàn hệ thống PetCare...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHTML);
      searchModalEl = document.getElementById('globalSearchModal');

      const input = document.getElementById('globalSearchInput');
      const resultsContainer = document.getElementById('globalSearchResults');

      input.addEventListener('input', (e) => {
        const results = this.performSearch(e.target.value);
        if (results.length === 0) {
          resultsContainer.innerHTML = `<p class="text-center text-muted py-4">Không tìm thấy kết quả phù hợp với từ khóa "${e.target.value}".</p>`;
        } else {
          resultsContainer.innerHTML = results.map(r => `
            <a href="${r.link}" class="d-flex align-items-center gap-3 p-2 rounded text-decoration-none text-dark hover-bg-light mb-2 border-bottom">
              <i class="bi ${r.icon} fs-4 text-teal"></i>
              <div>
                <div class="d-flex align-items-center gap-2">
                  <strong class="font-weight-bold">${r.title}</strong>
                  <span class="badge badge-petcare">${r.type}</span>
                </div>
                <small class="text-muted">${r.desc}</small>
              </div>
            </a>
          `).join('');
        }
      });
    }

    const bsModal = new bootstrap.Modal(searchModalEl);
    bsModal.show();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const btnTrigger = document.getElementById('globalSearchBtn');
  if (btnTrigger) {
    btnTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      GlobalSearchModule.showSearchOverlay();
    });
  }
});
