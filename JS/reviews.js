/* ============================================================
   PETCARE REVIEWS MODULE
   User Feedback rendering, Star rating picker & submit review.
   ============================================================ */

const ReviewsModule = {
  selectedRating: 5,

  initRatingPicker() {
    const starContainer = document.getElementById('starRatingPicker');
    if (!starContainer) return;

    const stars = starContainer.querySelectorAll('i');
    stars.forEach(star => {
      star.addEventListener('click', (e) => {
        const rating = parseInt(e.target.getAttribute('data-rating'));
        this.selectedRating = rating;
        this.updateStarUI(stars, rating);
      });
    });
  },

  updateStarUI(stars, rating) {
    stars.forEach(star => {
      const r = parseInt(star.getAttribute('data-rating'));
      if (r <= rating) {
        star.className = 'bi bi-star-fill text-warning fs-4 cursor-pointer';
      } else {
        star.className = 'bi bi-star text-warning fs-4 cursor-pointer';
      }
    });
  },

  renderReviewsList() {
    const container = document.getElementById('reviewsGridContainer');
    if (!container) return;

    const reviews = StorageModule.getData(STORAGE_KEYS.REVIEWS).filter(r => r.status === 'APPROVED');

    if (reviews.length === 0) {
      container.innerHTML = `<div class="col-12 text-center py-4 text-muted">Chưa có đánh giá nào. Hãy là người đầu tiên đánh giá dịch vụ!</div>`;
      return;
    }

    container.innerHTML = reviews.map(rev => `
      <div class="col-md-6 col-lg-4 mb-4">
        <div class="pet-card p-3">
          <div class="d-flex align-items-center gap-3 mb-3">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" class="rounded-circle" width="50" height="50">
            <div>
              <h6 class="font-weight-bold mb-0">${rev.user_name || 'Khách hàng PetCare'}</h6>
              <div class="text-warning small">
                ${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}
              </div>
            </div>
          </div>
          <p class="text-muted small mb-0">"${rev.content}"</p>
          <small class="text-muted d-block text-end mt-2">${MainModule.formatDate(rev.created_at)}</small>
        </div>
      </div>
    `).join('');
  },

  submitReview(serviceId, content) {
    if (!AuthModule.isLoggedIn()) {
      AuthModule.showAuthModal();
      return;
    }

    if (!content.trim()) {
      MainModule.showToast('Vui lòng nhập nội dung đánh giá!', 'error');
      return;
    }

    const currentUser = AuthModule.getCurrentUser();
    const reviews = StorageModule.getData(STORAGE_KEYS.REVIEWS);

    const newReview = {
      id: StorageModule.generateId(reviews),
      user_id: currentUser.id,
      user_name: currentUser.full_name,
      service_id: serviceId ? parseInt(serviceId) : null,
      rating: this.selectedRating,
      content: content,
      status: 'APPROVED',
      created_at: new Date().toISOString().split('T')[0]
    };

    reviews.push(newReview);
    StorageModule.saveData(STORAGE_KEYS.REVIEWS, reviews);
    MainModule.showToast('Đã gửi đánh giá thành công! Cảm ơn ý kiến của bạn.');
    this.renderReviewsList();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ReviewsModule.initRatingPicker();
  ReviewsModule.renderReviewsList();

  const form = document.getElementById('addReviewForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const serviceSelect = document.getElementById('reviewServiceSelect');
      const contentInput = document.getElementById('reviewContent');
      ReviewsModule.submitReview(serviceSelect ? serviceSelect.value : null, contentInput.value);
      contentInput.value = '';
    });
  }
});
