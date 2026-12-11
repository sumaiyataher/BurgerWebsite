 
      // Initialize AOS Animation & Mobile Nav Auto-Close
document.addEventListener('DOMContentLoaded', function () {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
    });
  }

  // Auto-close mobile menu when clicking a nav link
  const navLinks = document.querySelectorAll('#nsc .nav-link');
  const navCollapse = document.getElementById('nsc');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapse && navCollapse.classList.contains('show') && typeof bootstrap !== 'undefined') {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse);
        bsCollapse.hide();
      }
    });
  });
});

//  Convert English Digits to Bengali Digits
function toBanglaNumber(num) {
const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
 return num.toString().replace(/\d/g, (digit) => banglaDigits[digit]);
}

// Show Toast Notification
function showToast(message) {
  const toastMessage = document.getElementById('toast-message');
  const toastEl = document.getElementById('liveToast');
  if (toastMessage && toastEl && typeof bootstrap !== 'undefined') {
    toastMessage.innerHTML = `<i class="fa-solid fa-circle-check text-warning"></i> ${message}`;
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
  }
}

// Menu Category Filtering
function filterMenu(category, btnElement) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => btn.classList.remove('active'));
  if (btnElement) {
    btnElement.classList.add('active');
  }

  const cards = document.querySelectorAll('.menu-card');
  cards.forEach((card) => {
    if (category === 'all' || card.getAttribute('data-category') === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Shopping Cart State
let cart = [];

// Add Item to Cart
function addToCart(name, price, img) {
  const existingItem = cart.find((item) => item.name === name);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price, img, quantity: 1 });
  }
  updateCartUI();
  showToast(`${name} কার্টে যোগ করা হয়েছে!`);
}

// Update Item Quantity
function updateQuantity(name, change) {
  const item = cart.find((i) => i.name === name);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      cart = cart.filter((i) => i.name !== name);
    }
  }
  updateCartUI();
}

// Render Cart UI
function updateCartUI() {
  const container = document.getElementById('cart-items-container');
  const countBadge = document.getElementById('cart-count');
  const countNav = document.getElementById('cart-count-nav');
  const countMobile = document.getElementById('cart-count-mobile');
  const totalElem = document.getElementById('cart-total');

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const banglaCount = toBanglaNumber(totalCount);
  if (countBadge) countBadge.innerText = banglaCount;
  if (countNav) countNav.innerText = banglaCount;
  if (countMobile) countMobile.innerText = banglaCount;
  if (totalElem) totalElem.innerText = `৳ ${toBanglaNumber(totalPrice)}`;

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `<p class="text-center text-muted my-4">Your cart is empty. Add some juicy burgers!</p>`;
    return;
  }

  let html = '';
  cart.forEach((item) => {
    html += `
      <div class="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
        <div class="d-flex align-items-center">
          <img src="${item.img}" style="width: 50px; height: 50px; object-fit: contain;" class="me-2 rounded" alt="${item.name}">
          <div>
            <h6 class="mb-0 fw-bold">${item.name}</h6>
            <small class="text-muted">৳ ${toBanglaNumber(item.price)} প্রতিটি</small>
          </div>
        </div>
        <div class="d-flex align-items-center gap-2">
          <button class="qty-btn" onclick="updateQuantity('${item.name}', -1)">-</button>
          <span class="fw-bold">${toBanglaNumber(item.quantity)}</span>
          <button class="qty-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// Checkout via WhatsApp
function checkoutWhatsApp() {
  if (cart.length === 0) {
    alert('আপনার কার্ট খালি! অনুগ্রহ করে বার্গার যোগ করুন।');
    return;
  }

  const addressInput = document.getElementById('delivery-address');
  const address = addressInput ? addressInput.value.trim() : '';
  if (!address) {
    alert('অনুগ্রহ করে আপনার ডেলিভারি ঠিকানা লিখুন!');
    if (addressInput) addressInput.focus();
    return;
  }

  let orderText = `🍔 *নতুন বার্গার অর্ডার (Burger Heaven)* 🍔\n\n`;
  let total = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    orderText += `• ${item.name} × ${toBanglaNumber(item.quantity)} = ৳ ${toBanglaNumber(itemTotal)}\n`;
    total += itemTotal;
  });

  orderText += `\n*মোট বিল:* ৳ ${toBanglaNumber(total)}\n`;
  orderText += `*ডেলিভারি ঠিকানা:* ${address}\n\n`;
  orderText += `দয়া করে আমার অর্ডারটি কনফার্ম করুন!`;

  const whatsappNumber = '8801700000000'; // আপনার নিজের WhatsApp নম্বর দিন
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderText)}`;
  window.open(url, '_blank');
}

// Contact / Custom Order via WhatsApp
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const phone = document.getElementById('contact-phone').value.trim();
  const msg = document.getElementById('contact-message').value.trim();

  const messageText = `💬 *Burger Inquiry / Custom Order* 💬\n\n*নাম:* ${name}\n*ফোন:* ${phone}\n*মেসেজ:* ${msg}`;
  const whatsappNumber = '8801822974555'; // আপনার নিজের WhatsApp নম্বর দিন
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageText)}`;
  window.open(url, '_blank');
}