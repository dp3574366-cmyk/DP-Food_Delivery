// ======================================
// DP Food Delivery - Orders Page
// ======================================

import { auth, db } from "./firebase.js";

import {
    collection,
    query,
    where,
    getDocs,
    deleteDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const ordersContainer = document.getElementById("ordersContainer");

// Load Orders
async function loadOrders() {

    if (!auth.currentUser) {

        ordersContainer.innerHTML = `
            <div class="empty">
                <h2>Please Login First</h2>
            </div>
        `;

        return;
    }

    const q = query(
        collection(db, "orders"),
        where("userId", "==", auth.currentUser.uid)
    );

    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {

        ordersContainer.innerHTML = `
            <div class="empty">
                <h2>No Orders Found 🍔</h2>
            </div>
        `;

        return;
    }

    ordersContainer.innerHTML = "";

    querySnapshot.forEach((documentData) => {

        const order = documentData.data();

        let itemsHTML = "";

        order.items.forEach(item => {

            itemsHTML += `
                <div class="order-item">
                    <span>${item.name} × ${item.quantity}</span>
                    <span>₹${item.price * item.quantity}</span>
                </div>
            `;

        });

        const orderDate = order.createdAt
            ? order.createdAt.toDate().toLocaleString()
            : "N/A";

        let statusClass = "pending";

        if (order.status === "Preparing") {
            statusClass = "preparing";
        }

        if (order.status === "Out For Delivery") {
            statusClass = "delivery";
        }

        if (order.status === "Delivered") {
            statusClass = "delivered";
        }

        ordersContainer.innerHTML += `

        <div class="order-card">

            <div class="order-header">

                <div>

                    <div class="order-id">
                        Order ID: ${documentData.id}
                    </div>

                    <div class="order-date">
                        ${orderDate}
                    </div>

                </div>

                <span class="status ${statusClass}">
                    ${order.status}
                </span>

            </div>

            <div class="order-items">

                ${itemsHTML}

            </div>

            <div class="order-footer">

                <div class="total">

                    ₹${order.total.toFixed(2)}

                </div>

                <div class="btn-group">

                    <button
                    class="btn view-btn"
                    onclick="viewOrder('${documentData.id}')">

                    View Details

                    </button>

                    <button
                    class="btn cancel-btn"
                    onclick="cancelOrder('${documentData.id}')">

                    Cancel Order

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

loadOrders();


// View Details
window.viewOrder = function(orderId){

    alert("Order ID : " + orderId);

}


// Cancel Order
window.cancelOrder = async function(orderId){

    const confirmDelete =
    confirm("Are you sure you want to cancel this order?");

    if(!confirmDelete) return;

    try{

        await deleteDoc(doc(db,"orders",orderId));

        alert("Order Cancelled Successfully!");

        loadOrders();

    }catch(error){

        alert(error.message);

    }

}