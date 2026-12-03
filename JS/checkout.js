/* ============================================================
   PETCARE CHECKOUT MODULE
   Handles Checkout Form, Payment Method Switcher (COD vs QR Code), Order & Invoice Generation.
   ============================================================ */

const CheckoutModule = {
  initCheckout() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    // Prefill user data if logged in
    const currentUser = AuthModule.getCurrentUser();
    if (AuthModule.isLoggedIn() && currentUser) {
      document.getElementById('checkoutName').value = currentUser.full_name || '';
      document.getElementById('checkoutPhone').value = currentUser.phone || '';
      document.getElementById('checkoutAddress').value = currentUser.address || '';
    }

    // Render Order Summary Sidebar
    this.renderCheckoutSummary();

    // Payment Method Radio Change
    const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
    const qrBox = document.getElementById('qrPaymentBox');

    paymentRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        if (qrBox) {
          qrBox.style.display = e.target.value === 'QR' ? 'block' : 'none';
        }
      });
    });

    // Handle Form Submit
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.processOrder();
    });
  },

  renderCheckoutSummary() {
    const listContainer = document.getElementById('checkoutItemList');
    const subtotalEl = document.getElementById('checkoutSubtotal');
    const shippingEl = document.getElementById('checkoutShipping');
    const totalEl = document.getElementById('checkoutTotal');

    if (!listContainer) return;

    const cart = StorageModule.getData(STORAGE_KEYS.CART) || [];
    let subtotal = 0;

    listContainer.innerHTML = cart.map(item => {
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;
      return `
        <div class="d-flex justify-content-between align-items-center mb-2 small">
          <span>${item.name} x <strong>${item.quantity}</strong></span>
          <span class="font-weight-bold">${MainModule.formatCurrency(itemTotal)}</span>
        </div>
      `;
    }).join('');

    const shippingFee = subtotal > 0 ? 30000 : 0;
    const total = subtotal + shippingFee;

    if (subtotalEl) subtotalEl.textContent = MainModule.formatCurrency(subtotal);
    if (shippingEl) shippingEl.textContent = MainModule.formatCurrency(shippingFee);
    if (totalEl) totalEl.textContent = MainModule.formatCurrency(total);
  },

  processOrder() {
    const cart = StorageModule.getData(STORAGE_KEYS.CART) || [];
    if (cart.length === 0) {
      MainModule.showToast('Giỏ hàng của bạn đang trống!', 'error');
      return;
    }

    const name = document.getElementById('checkoutName').value;
    const phone = document.getElementById('checkoutPhone').value;
    const address = document.getElementById('checkoutAddress').value;
    const note = document.getElementById('checkoutNote') ? document.getElementById('checkoutNote').value : '';
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    if (!name || !phone || !address) {
      MainModule.showToast('Vui lòng điền đầy đủ họ tên, số điện thoại và địa chỉ giao hàng!', 'error');
      return;
    }

    const currentUser = AuthModule.getCurrentUser() || { id: 0 };
    const orders = StorageModule.getData(STORAGE_KEYS.ORDERS);
    const newOrderId = 1000 + StorageModule.generateId(orders);

    let subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingFee = 30000;
    const totalAmount = subtotal + shippingFee;

    const newOrder = {
      id: newOrderId,
      user_id: currentUser.id,
      customer_name: name,
      phone: phone,
      address: address,
      items: cart,
      total_amount: totalAmount,
      shipping_fee: shippingFee,
      payment_method: paymentMethod,
      payment_status: paymentMethod === 'QR' ? 'PAID' : 'UNPAID',
      order_status: 'PENDING',
      created_at: new Date().toISOString().split('T')[0]
    };

    orders.push(newOrder);
    StorageModule.saveData(STORAGE_KEYS.ORDERS, orders);

    // Also generate an Invoice
    const invoices = StorageModule.getData(STORAGE_KEYS.INVOICES);
    invoices.push({
      id: `INV${newOrderId}`,
      user_id: currentUser.id,
      customer_name: name,
      total_amount: totalAmount,
      payment_method: paymentMethod,
      payment_status: paymentMethod === 'QR' ? 'PAID' : 'UNPAID',
      created_at: new Date().toISOString().split('T')[0]
    });
    StorageModule.saveData(STORAGE_KEYS.INVOICES, invoices);

    // Clear Cart
    StorageModule.removeData(STORAGE_KEYS.CART);
    MainModule.updateCartBadge();

    // Show Success Order Modal
    this.showOrderSuccessModal(newOrderId, paymentMethod);
  },

  showOrderSuccessModal(orderId, paymentMethod) {
    let modalEl = document.getElementById('orderSuccessModal');
    if (!modalEl) {
      const modalHTML = `
        <div class="modal fade" id="orderSuccessModal" tabindex="-1" aria-hidden="true" data-bs-backdrop="static">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content" style="border-radius: 16px;">
              <div class="modal-header bg-success text-white">
                <h5 class="modal-title font-weight-bold"><i class="bi bi-bag-check-fill me-2"></i>Đặt Hàng Thành Công!</h5>
              </div>
              <div class="modal-body text-center py-4">
                <div class="badge-status-completed d-inline-block px-3 py-2 rounded-pill font-weight-bold mb-3" style="font-size: 1.1rem;">
                  Mã Đơn Hàng: #PC-${orderId}
                </div>
                <p class="text-muted mb-3">Phương thức thanh toán: <strong>${paymentMethod === 'COD' ? 'Thanh toán khi nhận hàng (COD)' : 'Thanh toán qua QR Code'}</strong></p>
                <p class="text-muted mb-4">Cảm ơn bạn đã mua sắm tại PetCare! Đơn hàng của bạn sẽ được xử lý và giao hàng trong thời gian sớm nhất.</p>
                <div class="d-flex justify-content-center gap-3">
                  <a href="../pages/invoices.html" class="btn btn-petcare">Xem Đơn Hàng & Hóa Đơn</a>
                  <a href="../pages/shop.html" class="btn btn-outline-petcare">Tiếp Tục Mua Sắm</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHTML);
      modalEl = document.getElementById('orderSuccessModal');
    }

    const bsModal = new bootstrap.Modal(modalEl);
    bsModal.show();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  CheckoutModule.initCheckout();
});
