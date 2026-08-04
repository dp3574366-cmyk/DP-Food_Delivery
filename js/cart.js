// =======================================
// DP Food Delivery - Cart Page
// =======================================

// Get Cart Data
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");

// Display Cart
function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>Your Cart is Empty 🛒</h2>
                <p>Add delicious food to continue.</p>
            </div>
        `;

        document.getElementById("subtotal").innerHTML = "₹0";
        document.getElementById("gst").innerHTML = "₹0";
        document.getElementById("grandTotal").innerHTML = "₹0";

        return;
    }

    let subtotal = 0;

    cart.forEach((item, index) => {

        subtotal += item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="cart-card">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-info">

                <h3>${item.name}</h3>

                <p>Price : ₹${item.price}</p>

                <div class="quantity">

                    <button onclick="decreaseQuantity(${index})">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="increaseQuantity(${index})">+</button>

                </div>

            </div>

            <button class="remove-btn"
            onclick="removeItem(${index})">
            Remove
            </button>

        </div>

        `;

    });

    let delivery = 40;
    let gst = subtotal * 0.05;
    let total = subtotal + delivery + gst;

    document.getElementById("subtotal").innerHTML =
        "₹" + subtotal.toFixed(2);

    document.getElementById("gst").innerHTML =
        "₹" + gst.toFixed(2);

    document.getElementById("grandTotal").innerHTML =
        "₹" + total.toFixed(2);

}

displayCart();


// ==============================
// Increase Quantity
// ==============================

function increaseQuantity(index){

    cart[index].quantity++;

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}


// ==============================
// Decrease Quantity
// ==============================

function decreaseQuantity(index){

    if(cart[index].quantity>1){

        cart[index].quantity--;

    }else{

        cart.splice(index,1);

    }

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();

}


// ==============================
// Remove Item
// ==============================

function removeItem(index){

    if(confirm("Remove this item from cart?")){

        cart.splice(index,1);

        localStorage.setItem("cart",JSON.stringify(cart));

        displayCart();

    }

}


// ==============================
// Checkout
// ==============================

document
.getElementById("checkoutBtn")
.addEventListener("click",()=>{

    if(cart.length===0){

        alert("Your cart is empty!");

        return;

    }

    window.location.href="checkout.html";

});