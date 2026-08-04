console.log("Menu JS Loaded");

import { db } from "./firebase.js";
import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let foods = [];

let foodList = document.getElementById("foodList");

async function loadFoods() {
    try {
        const querySnapshot = await getDocs(collection(db, "foods"));
        foods = querySnapshot.docs.map(doc => ({ id: doc.id, quantity: 1, ...doc.data() }));
        displayFoods();
    } catch (error) {
        console.error("Error loading foods:", error);
        foodList.innerHTML = "<h3>Unable to load menu items.</h3>";
    }
}

loadFoods();

function displayFoods(){


    foodList.innerHTML="";


    if(foods.length === 0){

        foodList.innerHTML="<h3>No Food Available</h3>";
        return;

    }



    foods.forEach((food,index)=>{


        foodList.innerHTML += `

        <div class="food-card">

            <img src="${food.image}">

            <h3>${food.name}</h3>

            <p>Price: ₹${food.price}</p>


            <button onclick="addToCart(${index})">
                Add To Cart
            </button>

        </div>

        `;


    });


}



function addToCart(index){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const selectedFood = {
        id: foods[index].id,
        name: foods[index].name,
        price: foods[index].price,
        image: foods[index].image,
        quantity: 1
    };

    const existingItem = cart.find((item) => item.id === selectedFood.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(selectedFood);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added To Cart");

}



displayFoods();