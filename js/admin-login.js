// ======================================
// DP Food Delivery - Admin Login
// ======================================

import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Change this to your admin email
const ADMIN_EMAIL = "admin@gmail.com";

const form = document.getElementById("adminLoginForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    try {

        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        if (user.email !== ADMIN_EMAIL) {

            alert("Access Denied! You are not an Admin.");

            await auth.signOut();

            return;

        }

        alert("Admin Login Successful");

        window.location.href = "admin.html";

    } catch (error) {

        alert(error.message);

    }

});