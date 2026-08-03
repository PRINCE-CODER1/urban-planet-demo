/* --- GLOBAL CART STATE --- */
let cart = JSON.parse(localStorage.getItem('urbanplanet_cart')) || [];
const STORE_WHATSAPP_NUMBER = "1234567890"; // Replace with your brand's WhatsApp number

/* --- DOMContentLoaded INITIALIZATION --- */
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    setupMobileMenu();
    setupFloatingWhatsApp();
    setupIntersectionObserver();
});

/* --- CART FUNCTIONS --- */
function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        badge.innerText = totalItems;
        
        // Add bump animation
        badge.classList.remove('bump');
        void badge.offsetWidth; // trigger reflow
        badge.classList.add('bump');
    }
}

function saveCart() {
    localStorage.setItem('urbanplanet_cart', JSON.stringify(cart));
    updateCartBadge();
}

function addToCart(productName, price, quantity = 1, options = {}) {
    const existingItem = cart.find(item => item.name === productName && item.color === options.color && item.size === options.size);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ name: productName, price: price, quantity: quantity, ...options });
    }
    
    saveCart();
    
    // Global notification/feedback
    showToast(`${productName} added to bag`);
}

/* --- WHATSAPP CHECKOUT MODAL --- */
function openCheckout() {
    if (cart.length === 0) {
        alert("Your shopping bag is empty.");
        return;
    }

    let summaryHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * (item.quantity || 1);
        const optionsText = (item.color || item.size) ? `<br><span style="color:var(--grey-dark); font-size: 0.8rem;">${item.color ? 'Color: ' + item.color : ''} ${item.size ? '| Size: ' + item.size : ''}</span>` : '';
        
        summaryHTML += `
            <div style="display:flex; justify-content:space-between; margin-bottom:15px; font-size: 0.9rem;">
                <div>
                    <strong>${item.quantity || 1}x ${item.name}</strong>
                    ${optionsText}
                    <button onclick="removeGlobalCartItem(${index})" style="background:none; border:none; color:var(--primary); text-decoration:underline; font-size:0.8rem; cursor:pointer; padding:0; display:block; margin-top:5px;">Remove</button>
                </div>
                <div>$${itemTotal.toFixed(2)}</div>
            </div>`;
        total += itemTotal;
    });

    const summaryContainer = document.getElementById('globalCartSummary');
    if (summaryContainer) {
        summaryContainer.innerHTML = summaryHTML;
    }

    const drawer = document.getElementById('globalCheckoutDrawer');
    const overlay = document.getElementById('drawerOverlay');
    const totalEl = document.getElementById('drawerTotalAmount');
    
    if (drawer && overlay) {
        drawer.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    if (totalEl) {
        totalEl.innerText = `$${total.toFixed(2)}`;
    }
}

function closeCheckout() {
    const drawer = document.getElementById('globalCheckoutDrawer');
    const overlay = document.getElementById('drawerOverlay');
    if (drawer && overlay) {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function completeOrder() {
    const name = document.getElementById('globalCustomerName').value;
    const phone = document.getElementById('globalCustomerPhone').value;
    const address = document.getElementById('globalCustomerAddress').value;
    const paymentMethodEl = document.getElementById('globalPaymentMethod');
    const paymentMethod = paymentMethodEl ? paymentMethodEl.value : 'Cash on Delivery';

    if (!name || !phone || !address) {
        alert("Please fill in your Full Name, Phone Number, and Shipping Address to proceed.");
        return;
    }
    
    if (paymentMethod === 'UPI') {
        let selectedApp = null;
        const radioButtons = document.getElementsByName('globalUpiApp');
        for (let r of radioButtons) {
            if (r.checked) {
                selectedApp = r.value;
                break;
            }
        }
        if (!selectedApp) {
            alert("Please select a UPI App.");
            return;
        }
    }

    // Clear cart upon successful order initiation
    cart = [];
    saveCart();
    closeCheckout();
    
    window.location.href = 'order.html';
}

/* --- MOBILE MENU --- */
function setupMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const overlay = document.querySelector('.mobile-menu-overlay');
    const closeBtn = document.querySelector('.mobile-menu-close');
    
    if(menuBtn && overlay && closeBtn) {
        menuBtn.addEventListener('click', () => {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
        
        closeBtn.addEventListener('click', () => {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
}

/* --- TOAST NOTIFICATION --- */
function showToast(message) {
    let toast = document.getElementById('toast-notification');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-notification';
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: var(--black);
            color: var(--white);
            padding: 15px 30px;
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            z-index: 3000;
            opacity: 0;
            transition: all var(--transition-medium);
        `;
        document.body.appendChild(toast);
    }
    
    toast.innerText = message;
    
    // Trigger animation
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
        toast.style.opacity = '1';
    }, 10);
    
    // Hide after 3 seconds
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(100px)';
        toast.style.opacity = '0';
    }, 3000);
}

function removeGlobalCartItem(index) {
    cart.splice(index, 1);
    saveCart();
    openCheckout();
    if(typeof renderCartPage === 'function') {
        renderCartPage();
    }
}

function toggleGlobalUpiField() {
    const method = document.getElementById('globalPaymentMethod').value;
    const upiGroup = document.getElementById('globalUpiGroup');
    if (upiGroup) {
        upiGroup.style.display = method === 'UPI' ? 'block' : 'none';
    }
}

function selectUpiTile(element) {
    // Remove selected class from all tiles
    const tiles = document.querySelectorAll('.payment-tile');
    tiles.forEach(tile => tile.classList.remove('selected'));
    
    // Add selected class to the clicked tile
    element.classList.add('selected');
    
    // Check the radio input inside it
    const radio = element.querySelector('input[type="radio"]');
    if (radio) {
        radio.checked = true;
    }
}

function setupFloatingWhatsApp() {
    const waDiv = document.createElement('a');
    waDiv.href = "https://wa.me/" + STORE_WHATSAPP_NUMBER;
    waDiv.target = "_blank";
    waDiv.className = "floating-whatsapp";
    waDiv.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
    document.body.appendChild(waDiv);
}

function setupIntersectionObserver() {
    const faders = document.querySelectorAll('.fade-up');
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);
    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
}

/* --- SEARCH & PROFILE --- */
function openSearch() { const overlay = document.getElementById('searchOverlay'); if (overlay) { overlay.classList.add('active'); setTimeout(() => document.getElementById('searchInput').focus(), 100); } }
function closeSearch() { const overlay = document.getElementById('searchOverlay'); if (overlay) overlay.classList.remove('active'); }
function handleSearch(e) { e.preventDefault(); const val = document.getElementById('searchInput').value; window.location.href = 'shop.html?search=' + encodeURIComponent(val); }
function openProfile() { const drawer = document.getElementById('profileDrawer'); const overlay = document.getElementById('profileOverlay'); if (drawer && overlay) { drawer.classList.add('active'); overlay.classList.add('active'); document.body.style.overflow = 'hidden'; } }
function closeProfile() { const drawer = document.getElementById('profileDrawer'); const overlay = document.getElementById('profileOverlay'); if (drawer && overlay) { drawer.classList.remove('active'); overlay.classList.remove('active'); document.body.style.overflow = ''; } }
function handleLogin(e) { e.preventDefault(); alert('Logged in successfully!'); closeProfile(); }
