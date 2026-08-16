// Frontend JavaScript - CodeAlpha Store
const API_URL = 'http://localhost:5000/api';

// Get products from backend API
async function fetchProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        if (!response.ok) throw new Error('Failed to fetch products');
        return await response.json();
    } catch (error) {
        console.error('Error fetching products:', error);
        // Fallback to local products if API fails
        return [
            { _id: '1', name: "Wireless Headphones", price: 4999 },
            { _id: '2', name: "Smart Watch", price: 12999 },
            { _id: '3', name: "USB-C Cable", price: 499 }
        ];
    }
}

function displayProducts(products) {
    const grid = document.querySelector('.products-grid');
    if (!grid) return;
    
    grid.innerHTML = ''; // Clear existing products
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button class="add-to-cart-btn" data-product-id="${product._id}">Add to Cart</button>
        `;
        grid.appendChild(card);
    });

    // Add event listeners to Add to Cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => addToCart(btn.dataset.productId));
    });
}

async function addToCart(productId) {
    const token = localStorage.getItem('token');
    
    if (!token) {
        alert('Please login first to add items to cart');
        window.location.href = 'login.html';
        return;
    }

    try {
        const response = await fetch(`${API_URL}/cart/add`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ productId, quantity: 1 })
        });

        if (response.ok) {
            alert('Product added to cart!');
        } else {
            alert('Error adding to cart');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error adding to cart: ' + error.message);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', async () => {
    const products = await fetchProducts();
    displayProducts(products);
    
    // Update navbar based on login status
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    // You can add UI updates here based on login status
    if (token && user) {
        console.log('User logged in:', JSON.parse(user));
    }
});