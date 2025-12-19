// Simple ecommerce logic using localStorage and DOM only
(function() {
    const PRODUCTS = [{
            id: 1,
            title: 'Classic Watch',
            price: 79.99,
            icon: '<svg class="w-28 h-20 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M12 8v4l2 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
            iconSmall: '<svg class="w-10 h-8 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M12 8v4l2 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        },
        {
            id: 2,
            title: 'Leather Wallet',
            price: 39.5,
            icon: '<svg class="w-28 h-20 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M6 9h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
            iconSmall: '<svg class="w-10 h-8 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M6 9h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
        },
        {
            id: 3,
            title: 'Running Shoes',
            price: 89.0,
            icon: '<svg class="w-28 h-20 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 16s2-2 6-2 6 2 10 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M7 8c1.5-2 5-3 9-2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
            iconSmall: '<svg class="w-10 h-8 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 16s2-2 6-2 6 2 10 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M7 8c1.5-2 5-3 9-2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
        },
        {
            id: 4,
            title: 'Sunglasses',
            price: 59.99,
            icon: '<svg class="w-28 h-20 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 12a4 4 0 008 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M13 12a4 4 0 008 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M7 12v2a3 3 0 01-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M17 12v2a3 3 0 003 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
            iconSmall: '<svg class="w-10 h-8 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 12a4 4 0 008 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M13 12a4 4 0 008 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M7 12v2a3 3 0 01-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M17 12v2a3 3 0 003 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
        },
        {
            id: 5,
            title: 'Backpack',
            price: 69.0,
            icon: '<svg class="w-28 h-20 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 8v8a6 6 0 0012 0V8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M8 8a4 4 0 018 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
            iconSmall: '<svg class="w-10 h-8 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 8v8a6 6 0 0012 0V8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M8 8a4 4 0 018 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
        },
        {
            id: 6,
            title: 'Headphones',
            price: 129.99,
            icon: '<svg class="w-28 h-20 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 13a9 9 0 0118 0v3a2 2 0 01-2 2h-1v-6a2 2 0 00-2-2H8a2 2 0 00-2 2v6H5a2 2 0 01-2-2v-3z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
            iconSmall: '<svg class="w-10 h-8 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 13a9 9 0 0118 0v3a2 2 0 01-2 2h-1v-6a2 2 0 00-2-2H8a2 2 0 00-2 2v6H5a2 2 0 01-2-2v-3z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        }
    ];

    function getCart() {
        return JSON.parse(localStorage.getItem('cart') || '[]');
    }

    function saveCart(cart) {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function formatCurrency(v) {
        return v.toFixed(2);
    }

    function showToast(message, timeout = 2200) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        const el = document.createElement('div');
        el.className = 'bg-gray-900 text-white px-4 py-2 rounded shadow';
        el.textContent = message;
        toast.appendChild(el);
        toast.classList.remove('hidden');
        setTimeout(() => {
            el.remove();
            if (!toast.children.length) toast.classList.add('hidden');
        }, timeout);
    }

    function updateCartCount() {
        const count = getCart().reduce((s, i) => s + i.qty, 0);
        const el = document.getElementById('cart-count');
        if (el) el.textContent = count;
        renderCartPreview();
    }

    function addToCart(id, qty = 1) {
        const cart = getCart();
        const item = cart.find(i => i.id === id);
        if (item) item.qty += qty;
        else cart.push({ id, qty });
        saveCart(cart);
        updateCartCount();
        showToast('Added to cart');
    }

    function changeQty(id, delta) {
        const cart = getCart();
        const item = cart.find(i => i.id === id);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
            const idx = cart.findIndex(i => i.id === id);
            if (idx >= 0) cart.splice(idx, 1);
        }
        saveCart(cart);
        updateCartCount();
        renderCartPage();
        showToast('Cart updated');
    }

    function renderProducts(list) {
        const container = document.getElementById('products');
        if (!container) return;
        container.innerHTML = list
            .map(
                p => `
            <article class="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden flex flex-col">
                <div class="w-full h-44 flex items-center justify-center bg-gray-50">${p.icon}</div>
                <div class="p-4 flex-1 flex flex-col justify-between">
                    <div>
                        <h3 class="font-semibold text-lg">${p.title}</h3>
                        <p class="text-sm text-gray-500 mt-1">High quality product</p>
                    </div>
                    <div class="mt-4 flex items-center justify-between">
                        <div class="text-lg font-bold">$${formatCurrency(p.price)}</div>
                        <div class="flex items-center gap-2">
                            <button data-id="${p.id}" class="add-btn bg-blue-600 text-white px-3 py-1 rounded">Add</button>
                        </div>
                    </div>
                </div>
            </article>
        `
            )
            .join('');
    }

    function renderCartPreview() {
        const preview = document.getElementById('cart-preview');
        const listEl = document.getElementById('cart-preview-list');
        const totalEl = document.getElementById('cart-preview-total');
        if (!preview || !listEl || !totalEl) return;
        const cart = getCart();
        if (cart.length === 0) {
            listEl.innerHTML = '<div class="text-sm text-gray-600">Cart is empty</div>';
            totalEl.textContent = '0.00';
            document.getElementById('checkout-preview-btn').disabled = true;
            return;
        }
        const rows = cart
            .slice(0, 4)
            .map(ci => {
                const p = PRODUCTS.find(x => x.id === ci.id);
                return `
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-8 flex items-center justify-center bg-gray-50 rounded">${p.iconSmall}</div>
                            <div class="text-sm">
                                <div class="font-medium">${p.title}</div>
                                <div class="text-xs text-gray-500">$${formatCurrency(p.price)} × ${ci.qty}</div>
                            </div>
                        </div>
                        <div class="font-semibold">$${formatCurrency(p.price * ci.qty)}</div>
                    </div>
                `;
            })
            .join('');
        listEl.innerHTML = rows;
        const total = cart.reduce((s, ci) => s + PRODUCTS.find(p => p.id === ci.id).price * ci.qty, 0);
        totalEl.textContent = formatCurrency(total);
        document.getElementById('checkout-preview-btn').disabled = cart.length === 0;
    }

    function setupIndex() {
        renderProducts(PRODUCTS);
        document.addEventListener('click', e => {
            const btn = e.target.closest('.add-btn');
            if (!btn) return;
            addToCart(Number(btn.dataset.id));
        });
        const search = document.getElementById('search');
        if (search)
            search.addEventListener('input', e => {
                const q = e.target.value.toLowerCase();
                renderProducts(PRODUCTS.filter(p => p.title.toLowerCase().includes(q)));
            });
        const sort = document.getElementById('sort');
        if (sort) sort.addEventListener('change', e => {
            const v = e.target.value;
            if (v === 'price-asc') renderProducts([...PRODUCTS].sort((a, b) => a.price - b.price));
            else if (v === 'price-desc') renderProducts([...PRODUCTS].sort((a, b) => b.price - a.price));
            else renderProducts(PRODUCTS);
        });

        // cart preview toggle
        const cartToggle = document.getElementById('cart-toggle');
        const cartPreview = document.getElementById('cart-preview');
        if (cartToggle && cartPreview) {
            cartToggle.addEventListener('click', e => {
                cartPreview.classList.toggle('hidden');
            });
            document.addEventListener('click', e => {
                if (!cartPreview.classList.contains('hidden')) {
                    if (!e.target.closest('#cart-preview') && !e.target.closest('#cart-toggle')) cartPreview.classList.add('hidden');
                }
            });
            const checkoutPreviewBtn = document.getElementById('checkout-preview-btn');
            if (checkoutPreviewBtn) checkoutPreviewBtn.addEventListener('click', () => (window.location.href = 'cart.html'));
        }
    }

    function renderCartPage() {
        const container = document.getElementById('cart-items');
        if (!container) return;
        const cart = getCart();
        const checkoutEmpty = document.getElementById('checkout-empty');
        const placeBtn = document.getElementById('place-order-btn');
        if (cart.length === 0) {
            container.innerHTML = `
                <div class="text-center py-8 text-gray-500">
                    <p class="text-lg font-medium">Your cart is empty</p>
                    <p class="mt-2">Add items from the shop to see them here.</p>
                </div>
            `;
            if (checkoutEmpty) checkoutEmpty.classList.remove('hidden');
            if (placeBtn) placeBtn.disabled = true;
            document.getElementById('cart-total').textContent = '0.00';
            return;
        }
        if (checkoutEmpty) checkoutEmpty.classList.add('hidden');
        if (placeBtn) placeBtn.disabled = false;

        const rows = cart
            .map(ci => {
                const p = PRODUCTS.find(x => x.id === ci.id);
                return `
                <div class="flex items-center justify-between py-3 border-b">
                    <div class="flex items-center gap-4">
                        <div class="w-20 h-16 flex items-center justify-center bg-gray-50 rounded">${p.iconSmall}</div>
                        <div>
                            <div class="font-semibold">${p.title}</div>
                            <div class="text-sm text-gray-500">$${formatCurrency(p.price)}</div>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <button data-id="${p.id}" class="qty-decrease bg-gray-100 px-2 rounded">−</button>
                        <div class="px-3">${ci.qty}</div>
                        <button data-id="${p.id}" class="qty-increase bg-gray-100 px-2 rounded">+</button>
                        <div class="w-24 text-right font-semibold">$${formatCurrency(p.price * ci.qty)}</div>
                        <button data-id="${p.id}" class="remove-btn text-red-600 ml-3">Remove</button>
                    </div>
                </div>
            `;
            })
            .join('');
        container.innerHTML = rows;

        const total = cart.reduce((s, ci) => s + PRODUCTS.find(p => p.id === ci.id).price * ci.qty, 0);
        document.getElementById('cart-total').textContent = formatCurrency(total);

        container.querySelectorAll('.qty-increase').forEach(btn => btn.addEventListener('click', e => changeQty(Number(btn.dataset.id), 1)));
        container.querySelectorAll('.qty-decrease').forEach(btn => btn.addEventListener('click', e => changeQty(Number(btn.dataset.id), -1)));
        container.querySelectorAll('.remove-btn').forEach(btn => btn.addEventListener('click', e => {
            const id = Number(btn.dataset.id);
            const updated = getCart().filter(i => i.id !== id);
            saveCart(updated);
            renderCartPage();
            updateCartCount();
            showToast('Removed from cart');
        }));
    }

    // Basic auth (localStorage users) for demo
    function setupAuth() {
        const reg = document.getElementById('register-form');
        if (reg) {
            reg.addEventListener('submit', e => {
                e.preventDefault();
                const name = document.getElementById('reg-name').value.trim();
                const email = document.getElementById('reg-email').value.trim();
                const pw = document.getElementById('reg-password').value;
                const users = JSON.parse(localStorage.getItem('users') || '[]');
                if (users.find(u => u.email === email)) {
                    showToast('Email already registered');
                    return;
                }
                users.push({ name, email, password: pw });
                localStorage.setItem('users', JSON.stringify(users));
                localStorage.setItem('currentUser', email);
                window.location.href = 'index.html';
            });
        }

        const login = document.getElementById('login-form');
        if (login) {
            login.addEventListener('submit', e => {
                e.preventDefault();
                const email = document.getElementById('login-email').value.trim();
                const pw = document.getElementById('login-password').value;
                const users = JSON.parse(localStorage.getItem('users') || '[]');
                const user = users.find(u => u.email === email && u.password === pw);
                if (!user) {
                    showToast('Invalid credentials');
                    return;
                }
                localStorage.setItem('currentUser', email);
                window.location.href = 'index.html';
            });
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        updateCartCount();
        setupAuth();
        setupIndex();
        renderCartPage();
    });

})();