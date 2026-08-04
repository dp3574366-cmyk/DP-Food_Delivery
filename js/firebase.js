import { initializeApp } from 
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getFirestore } from 
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from 
"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";




  const firebaseConfig = {
  apiKey: "AIzaSyCzheT8_lnOD-h6iKD-jkpcGpXYqtNK70o",
  authDomain: "dp-food-delivery-63c51.firebaseapp.com",
  projectId: "dp-food-delivery-63c51",
  storageBucket: "dp-food-delivery-63c51.firebasestorage.app",
  messagingSenderId: "1072636588772",
  appId: "1:1072636588772:web:ffbcb7b5713cebe2d732f1"
};




const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };