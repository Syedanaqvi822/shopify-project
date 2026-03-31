// Shopify Store JavaScript - Cart, Products, Upsells, Reviews

// Product Data (Winning Products)
const products = [
    {
        id: 1,
        name: 'Premium Wireless Headphones',
        price: 129.99,
        emoji: '🎧',
        description: 'Noise-cancelling, 30hr battery'
    },
    {
        id: 2,
        name: 'Smart Fitness Tracker',
        price: 89.99,
        emoji: '⌚',
        description: 'Heart rate, GPS, sleep tracking'
    },
    {
        id: 3,
        name: 'Wireless Charger Pad',
        price: 39.99,
        emoji: '⚡',
        description: 'Fast charging for all devices'
    },
    {
        id: 4,
        name: '4K Action Camera',
        price: 199.99,
        emoji: '📹',
        description: 'Waterproof, 60fps stabilization'
    },
    {
        id: 5,
        name: 'Ergonomic Mouse',
        price: 49.99,
        emoji: '🖱️',
        description: 'Wireless, customizable buttons'
    },
    {
        id: 6,
        name: 'Portable SSD 1TB',
        price: 99.99,
        emoji: '💾',
        description: 'Ultra-fast, rugged design'
    }
];

// Upsell Products
const upsells = [
    { name: 'Extended Warranty', price: 19.99, emoji: '🛡️' },
    { name: 'Premium Case', price: 29.99, emoji: '📦' },
    { name: 'Free Shipping', price: 0, emoji: '🚚' }
];

// Cart State
let cart = [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const upsellGrid = document.getElementById('upsellGrid');
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');

// Initialize Store
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    renderUpsells();
    updateCartUI();
    setupEventListeners();
    initParticles();
    initParallax();
    renderReviews();
});

// Render Products
function renderProducts() {
    productGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image" data-emoji="${product.emoji}"></div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Render Upsells
function renderUpsells() {
    upsellGrid.innerHTML = '';
    upsells.forEach((upsell, index) => {
        const upsellItem = document.createElement('div');
        upsellItem.className = 'upsell-item';
        upsellItem.innerHTML = `
            <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">${upsell.emoji}</span>
            <h4>${upsell.name}</h4>
            <p>$${upsell.price.toFixed(2)}</p>
            <button class="add-to-cart" onclick="addUpsell(${index})" style="background: #f59e0b; margin-top: 1rem;">Add</button>
        `;
        upsellGrid.appendChild(upsellItem);
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    showNotification('Added to cart! 🛒');
}

// Add Upsell
function addUpsell(upsellIndex) {
    const upsell = upsells[upsellIndex];
    cart.push({ id: `upsell-${upsellIndex}`, name: upsell.name, price: upsell.price, quantity: 1, emoji: upsell.emoji });
    updateCartUI();
    showNotification('Upsell added! 🚀');
}

// Update Cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = totalPrice.toFixed(2);
    
    renderCartItems();
}

// Render Cart Items
function renderCartItems() {
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div>
                <span style="font-size: 1.5rem;">${item.emoji || '📦'}</span>
                ${item.name} x${item.quantity}
            </div>
            <div>
                $${(item.price * item.quantity).toFixed(2)}
                <button onclick="removeFromCart('${item.id}')" style="background: #ef4444; color: white; border: none; padding: 5px 10px; border-radius: 5px; margin-left: 10px; cursor: pointer;">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
}

// Remove from Cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartUI();
}

// Event Listeners
function setupEventListeners() {
    cartIcon.addEventListener('click', openCart);
    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            closeCart();
        }
    });
}

// Cart Modal
function openCart() {
    cartModal.style.display = 'block';
}

function closeCart() {
    cartModal.style.display = 'none';
}

// Scroll to Products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Checkout Simulation
document.querySelector('.checkout-btn').addEventListener('click', function() {
    const total = parseFloat(cartTotal.textContent);
    if (total > 0) {
        alert(`Proceeding to checkout! Total: $${total.toFixed(2)}\n\nPayment gateway would process here in real Shopify store. ✅`);
        cart = [];
        updateCartUI();
        closeCart();
    } else {
        alert('Your cart is empty! 🛒');
    }
});

// Notification
function showNotification(message) {
    // Simple notification (can be enhanced with toast)
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed; top: 100px; right: 20px; background: #10b981; color: white; 
        padding: 15px 20px; border-radius: 10px; z-index: 3000; 
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);

// Modern Effects
function initParticles() {
    const hero = document.querySelector('.hero');
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1;';
    hero.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
    
    const particles = [];
    for (let i = 0; i < 100; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 2 + 1,
            alpha: Math.random() * 0.5 + 0.2
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = 'rgba(251, 191, 36, 0.8)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        });
        
        requestAnimationFrame(animate);
    }
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
    });
}

function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.header');
        const rate = scrolled * -0.5;
        header.style.transform = `translateY(${rate}px)`;
    });
}

function renderReviews() {
    // Dynamic 5-star reviews simulation
    const starsHTML = '⭐⭐⭐⭐⭐';
    console.log('Dynamic Reviews:', starsHTML + ' 4.9/5 (1,247 reviews)');
    
    // Could add floating stars animation in about section
    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
        const star = document.createElement('div');
        star.innerHTML = '⭐';
        star.style.cssText = 'position: absolute; font-size: 2rem; color: #fbbf24; pointer-events: none; animation: float 6s infinite linear;';
        aboutSection.appendChild(star);
    }
}

const floatStyle = document.createElement('style');
floatStyle.textContent = `
    @keyframes float {
        0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(floatStyle);

// Auto-scroll smooth for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

console.log('Premium Shopify Store loaded successfully! 🚀');
