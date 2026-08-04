import { db } from "../firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc
} 
from 
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


let foodTable = document.getElementById("foodTable");


// Add Food
async function addFood(){

    let name = document.getElementById("foodName").value;
    let price = document.getElementById("foodPrice").value;
    let image = document.getElementById("foodImage").value;


    if(name=="" || price=="" || image==""){
        alert("Fill all details");
        return;
    }


    await addDoc(collection(db,"foods"),{

        name:name,
        price:price,
        image:image

    });


    alert("Food Added Successfully");


    displayFoods();

}


// Display Food

async function displayFoods(){

    foodTable.innerHTML="";


    let data = await getDocs(collection(db,"foods"));


    data.forEach((item)=>{


        let food=item.data();


        foodTable.innerHTML += `

        <tr>

        <td>
        <img src="${food.image}" width="80">
        </td>

        <td>${food.name}</td>

        <td>₹${food.price}</td>


        <td>
        <button onclick="deleteFood('${item.id}')">
        Delete
        </button>
        </td>


        </tr>

        `;


    });


}


// Delete Food

async function deleteFood(id){

    await deleteDoc(doc(db,"foods",id));

    displayFoods();

}



window.addFood = addFood;
window.deleteFood = deleteFood;


displayFoods();