// ======================================
// DP Food Delivery - Success Page
// ======================================

// Generate Random Order ID
function generateOrderId() {

    const orderId = "DP" + Date.now().toString().slice(-6);

    document.getElementById("orderId").textContent = orderId;

    // Save Order ID (optional)
    localStorage.setItem("lastOrderId", orderId);
}

// Load Order ID
window.onload = function () {

    const savedOrderId = localStorage.getItem("lastOrderId");

    if (savedOrderId) {
        document.getElementById("orderId").textContent = savedOrderId;
    } else {
        generateOrderId();
    }

};

// Continue Shopping
function goHome() {

    window.location.href = "index.html";

}

// My Orders
function myOrders() {

    window.location.href = "orders.html";

}

// Optional: Clear saved order after some time
setTimeout(() => {
    localStorage.removeItem("lastOrderId");
}, 300000); // 5 minutes