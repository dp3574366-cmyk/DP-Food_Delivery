import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// ==========================
// Load Cart
// ==========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const orderItems = document.getElementById("orderItems");

let subtotal = 0;


// ==========================
// Display Order
// ==========================

function displayOrder() {

    orderItems.innerHTML = "";

    subtotal = 0;

    if (cart.length === 0) {

        orderItems.innerHTML = "<p>Your cart is empty.</p>";

        return;

    }

    cart.forEach(item => {

        subtotal += item.price * item.quantity;

        orderItems.innerHTML += `

        <div class="order-item">

            <span>${item.name} x ${item.quantity}</span>

            <span>₹${item.price * item.quantity}</span>

        </div>

        `;

    });

    let gst = subtotal * 0.05;

    let delivery = 40;

    let total = subtotal + gst + delivery;

    document.getElementById("subtotal").innerHTML =
        "₹" + subtotal.toFixed(2);

    document.getElementById("gst").innerHTML =
        "₹" + gst.toFixed(2);

    document.getElementById("grandTotal").innerHTML =
        "₹" + total.toFixed(2);

}

displayOrder();


// ==========================
// Place Order
// ==========================

document
.getElementById("checkoutForm")
.addEventListener("submit", async function(e){

e.preventDefault();

const name =
document.getElementById("name").value;

const phone =
document.getElementById("phone").value;

const email =
document.getElementById("email").value;

const address =
document.getElementById("address").value;

const city =
document.getElementById("city").value;

const pincode =
document.getElementById("pincode").value;

const payment =
document.querySelector(
'input[name="payment"]:checked'
).value;

if(cart.length===0){

alert("Cart is Empty!");

return;

}

let gst = subtotal * 0.05;

let delivery = 40;

let total = subtotal + gst + delivery;

try{

await addDoc(collection(db,"orders"),{

userId: auth.currentUser ? auth.currentUser.uid : null,

customerName:name,

phone:phone,

email:email,

address:address,

city:city,

pincode:pincode,

paymentMethod:payment,

items:cart,

subtotal:subtotal,

gst:gst,

delivery:delivery,

total:total,

status:"Pending",

createdAt:serverTimestamp()

});

localStorage.removeItem("cart");

alert("Order Placed Successfully!");

window.location.href="success.html";

}catch(error){

alert(error.message);

}

});