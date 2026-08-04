// ===============================
// DP Food Delivery
// Restaurant Page JavaScript
// ===============================

// Restaurant Data

const restaurants = [

{
    id:1,
    name:"Pizza House",
    image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    rating:"⭐ 4.8",
    time:"30 min",
    offer:"20% OFF"
},

{
    id:2,
    name:"Burger Point",
    image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    rating:"⭐ 4.7",
    time:"25 min",
    offer:"10% OFF"
},

{
    id:3,
    name:"KFC Style",
    image:"https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=600&q=80",
    rating:"⭐ 4.9",
    time:"35 min",
    offer:"Free Delivery"
},

{
    id:4,
    name:"Biryani King",
    image:"https://images.unsplash.com/photo-1563379091339-03246963d29a?auto=format&fit=crop&w=600&q=80",
    rating:"⭐ 4.6",
    time:"40 min",
    offer:"15% OFF"
},

{
    id:5,
    name:"Chinese Corner",
    image:"https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80",
    rating:"⭐ 4.5",
    time:"20 min",
    offer:"Free Coke"
},

{
    id:6,
    name:"Cake World",
    image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    rating:"⭐ 4.8",
    time:"18 min",
    offer:"25% OFF"
},

{
    id:7,
    name:"South Indian",
    image:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    rating:"⭐ 4.7",
    time:"22 min",
    offer:"Flat ₹100 OFF"
},

{
    id:8,
    name:"Roll Express",
    image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80",
    rating:"⭐ 4.6",
    time:"28 min",
    offer:"Buy 1 Get 1"
}

];


// Display Restaurants

function displayRestaurants(list){

const container=document.getElementById("restaurantContainer");

container.innerHTML="";

list.forEach((restaurant)=>{

container.innerHTML+=`

<div class="restaurant-card">

<img src="${restaurant.image}" alt="${restaurant.name}">

<div class="card-content">

<h3>${restaurant.name}</h3>

<p class="rating">${restaurant.rating}</p>

<p class="time">⏱ ${restaurant.time}</p>

<span class="offer">${restaurant.offer}</span>

<button onclick="viewMenu(${restaurant.id})">
View Menu
</button>

</div>

</div>

`;

});

}

displayRestaurants(restaurants);


// Search Restaurant

const search=document.getElementById("search");

search.addEventListener("keyup",()=>{

const value=search.value.toLowerCase();

const filter=restaurants.filter((restaurant)=>{

return restaurant.name.toLowerCase().includes(value);

});

displayRestaurants(filter);

});


// View Menu

function viewMenu(id){

localStorage.setItem("restaurantId",id);

window.location.href="restaurant.html";

}