/* ============================================================
   PETCARE CART MODULE
   Cart Table rendering, quantity step adjustments, price subtotal & totals.
   ============================================================ */

const CartModule = {
  renderCartPage() {
    const tableBody = document.getElementById('cartTableBody');
    const subtotalEl = document.getElementById('cartSubtotal');
    const shippingEl = document.getElementById('cartShippingFee');
    const totalEl = document.getElementById('cartTotal');
    const emptyStateBox = document.getElementById('cartEmptyState');
    const cartContentBox = document.getElementById('cartContentBox');

    if (!tableBody) return;

    const cart = StorageModule.getData(STORAGE_KEYS.CART) || [];

    if (cart.length === 0) {
      if (emptyStateBox) emptyStateBox.style.display = 'block';
      if (cartContentBox) cartContentBox.style.display = 'none';
      return;
    }

    if (emptyStateBox) emptyStateBox.style.display = 'none';
    if (cartContentBox) cartContentBox.style.display = 'flex';

    let subtotal = 0;

    tableBody.innerHTML = cart.map((item, index) => {
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;

      return `
        <tr>
          <td>
            <div class="d-flex align-items-center gap-3">
              <img src="${item.image}" alt="${item.name}" class="rounded" width="60" height="60" style="object-fit:cover;">
              <div>
                <h6 class="font-weight-bold mb-0">${item.name}</h6>
                <small class="text-muted">${item.category || ''}</small>
              </div>
            </div>
          </td>
          <td class="align-middle">${MainModule.formatCurrency(item.price)}</td>
          <td class="align-middle">
            <div class="quantity-control">
              <button onclick="CartModule.updateQuantity(${index}, -1)">-</button>
              <input type="text" value="${item.quantity}" readonly>
              <button onclick="CartModule.updateQuantity(${index}, 1)">+</button>
            </div>
          </td>
          <td class="align-middle font-weight-bold text-accent" style="color: var(--accent-color);">${MainModule.formatCurrency(itemTotal)}</td>
          <td class="align-middle">
            <button onclick="CartModule.removeItem(${index})" class="btn btn-outline-danger btn-sm"><i class="bi bi-trash-fill"></i></button>
          </td>
        </tr>
      `;
    }).join('');

    const shippingFee = subtotal > 0 ? 30000 : 0;
    const total = subtotal + shippingFee;

    if (subtotalEl) subtotalEl.textContent = MainModule.formatCurrency(subtotal);
    if (shippingEl) shippingEl.textContent = MainModule.formatCurrency(shippingFee);
    if (totalEl) totalEl.textContent = MainModule.formatCurrency(total);
  },

  updateQuantity(index, delta) {
    let cart = StorageModule.getData(STORAGE_KEYS.CART) || [];
    if (!cart[index]) return;

    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }

    StorageModule.saveData(STORAGE_KEYS.CART, cart);
    MainModule.updateCartBadge();
    this.renderCartPage();
  },

  removeItem(index) {
    let cart = StorageModule.getData(STORAGE_KEYS.CART) || [];
    cart.splice(index, 1);
    StorageModule.saveData(STORAGE_KEYS.CART, cart);
    MainModule.updateCartBadge();
    MainModule.showToast('Đã xóa sản phẩm khỏi giỏ hàng.');
    this.renderCartPage();
  },

  clearCart() {
    if (!confirm('Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng?')) return;
    StorageModule.removeData(STORAGE_KEYS.CART);
    MainModule.updateCartBadge();
    this.renderCartPage();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  CartModule.renderCartPage();
});
