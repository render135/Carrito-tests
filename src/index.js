/**
 * 
 * @param {Array} cart 
 * @param {Boolean} discountActive 
 * @returns {Object} 
 */

import { calculateTotal, updateQuantityLogic } from './logic.js';

const products = [
    { id: 1, name: "Camiseta de verano", price: 177, img: "../assets/img/Camiseta de verano.webp" },
    { id: 2, name: "Chaqueta de lana", price: 245, img: "../assets/img/Chaqueta de lana.webp" },
    { id: 3, name: "Pantaloneta", price: 120, img: "../assets/img/Pantaloneta.webp" },
    { id: 4, name: "Calcetines", price: 40, img: "../assets/img/Calcetines.webp" },
    { id: 5, name: "Zapatos deportivos", price: 200, img: "../assets/img/Zapatos.jpg" }
];

let cart = [];
let discountActive = false;

document.addEventListener('DOMContentLoaded', () => {
    const productList = document.getElementById('product-list');
    const cartBody = document.getElementById('cart-body');
    const itemCountLabel = document.getElementById('item-count');
    const grandSubtotal = document.getElementById('grand-subtotal');
    const grandTotal = document.getElementById('grand-total');
    const discArea = document.getElementById('discount-area');
    const discAmountLabel = document.getElementById('discount-amount');

    function loadCatalog() {
        if (!productList) return;
        productList.innerHTML = '';
        products.forEach(p => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/150'">
                <h3>${p.name}</h3>
                <p>$${p.price.toFixed(2)}</p>
                <button class="add-btn" data-id="${p.id}">Agregar al carrito</button>
            `;
            productList.appendChild(card);
        });
    }

    function updateCartUI() {
        cartBody.innerHTML = '';
        
        const totals = calculateTotal(cart, discountActive);
        let totalItemsCount = 0;

        cart.forEach(item => {
            totalItemsCount += item.quantity;
            const row = document.createElement('tr');
            row.className = 'cart-item';
            row.innerHTML = `
                <td class="product-info">
                    <span class="remove-btn" data-id="${item.id}">&times;</span>
                    <img src="${item.img}" onerror="this.src='https://via.placeholder.com/50'">
                    <span>${item.name}</span>
                </td>
                <td>$${item.price.toFixed(2)}</td>
                <td><input type="number" value="${item.quantity}" min="1" class="qty-input" data-id="${item.id}"></td>
                <td>$${(item.price * item.quantity).toFixed(2)}</td>
            `;
            cartBody.appendChild(row);
        });

        itemCountLabel.innerText = totalItemsCount;
        grandSubtotal.innerText = `$${totals.subtotal.toFixed(2)}`;
        grandTotal.innerText = `$${totals.total.toFixed(2)}`;

        if (discArea) {
            discArea.style.display = discountActive ? 'flex' : 'none';
            discAmountLabel.innerText = `-$${totals.discount.toFixed(2)}`;
        }
    }

    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-btn')) {
            const id = parseInt(e.target.dataset.id);
            const product = products.find(p => p.id === id);
            const itemInCart = cart.find(i => i.id === id);

            if (itemInCart) itemInCart.quantity++;
            else cart.push({ ...product, quantity: 1 });
            
            updateCartUI();
        }

        if (e.target.classList.contains('remove-btn')) {
            const id = parseInt(e.target.dataset.id);
            cart = cart.filter(item => item.id !== id);
            updateCartUI();
        }
    });

    document.addEventListener('change', (e) => {
        if (e.target.classList.contains('qty-input')) {
            const id = parseInt(e.target.dataset.id);
            cart = updateQuantityLogic(cart, id, e.target.value);
            updateCartUI();
        }
    });

    document.getElementById('apply-coupon').addEventListener('click', () => {
        const input = document.getElementById('coupon-input');
        if (input.value.trim().toLowerCase() === 'adso') {
            discountActive = true;
            alert("¡Cupón del 10% aplicado!");
        } else {
            discountActive = false;
            alert("Código inválido");
        }
        updateCartUI();
    });

    document.querySelector('.checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) return alert("El carrito está vacío");
        
        cart = [];
        discountActive = false;
        document.getElementById('coupon-input').value = '';
        updateCartUI();
        alert("¡Compra exitosa! Carrito reiniciado.");
    });

    loadCatalog();
    updateCartUI();
});