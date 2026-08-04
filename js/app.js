console.log("Welcome to DP Food Delivery");

const searchButton = document.querySelector(".search-box button");

searchButton.addEventListener("click", () => {

const search = document.querySelector(".search-box input").value;

if(search===""){

alert("Please enter food name.");

}
else{

alert("Searching for : " + search);

}

});