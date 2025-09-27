let cartCount = 0;
let cartItems = [];

function carrito(productos) {
    cartCount++;
    cartItems.push(productos);
    document.getElementById('cartCount').innerText = cartCount;
    alert(productos + " ha sido agregado al carrito.");
}