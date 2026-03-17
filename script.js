// script.js

// Functionality for adding products to cart
let cart = [];

function addToCart(product) {
    cart.push(product);
    console.log(`${product.name} has been added to the cart.`);
}

// Functionality for managing shopping cart
function viewCart() {
    console.log('Items in your cart:');
    cart.forEach(item => {
        console.log(`- ${item.name}: $${item.price}`);
    });
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    console.log(`${productName} has been removed from the cart.`);
}

// Functionality for handling checkout
function checkout() {
    if(cart.length === 0) {
        console.log('Your cart is empty!');
        return;
    }
    let total = cart.reduce((acc, item) => acc + item.price, 0);
    console.log(`Your total is $${total}. Proceeding to checkout...`);
    // Add additional checkout logic here...
}