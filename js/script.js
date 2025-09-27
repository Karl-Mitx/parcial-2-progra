let cartCount = 0;
let cartItems = [];

function Carrito(productos) {
  cartCount++;
  cartItems.push(productos);
  document.getElementById("cartCount").innerText = cartCount;
  alert(productos + " agregado al carrito");
}