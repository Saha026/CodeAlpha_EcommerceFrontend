 
// Frontend JavaScript
const products = [
    { id: 1, name: "Wireless Headphones", price: 4999 },
    { id: 2, name: "Smart Watch", price: 12999 },
    { id: 3, name: "USB-C Cable", price: 499 }
];

function displayProducts() {
    const grid = document.querySelector('.products-grid');
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button>Add to Cart</button>
        `;
        grid.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', displayProducts);