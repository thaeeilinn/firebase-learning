import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getFirestore,collection,addDoc,getDocs } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCPM4kp8dHgdsii8Z9D-kBwCg-rjtknQm0",
  authDomain: "fir-2c1e3.firebaseapp.com",
  projectId: "fir-2c1e3",
  storageBucket: "fir-2c1e3.firebasestorage.app",
  messagingSenderId: "265431422761",
  appId: "1:265431422761:web:5891665e7dfc3db4838938",
  measurementId: "G-R2KEVZVDKS"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

console.log(db);

const saveBtn = document.getElementById("save-btn");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");

saveBtn.addEventListener("click", () => {
    const userData = {
      name: nameInput.value,
      age: parseInt(ageInput.value)
      
    };

    
    addDoc(collection(db, "users"), userData);
    
    nameInput.value = "";
    ageInput.value = "";
    
});
async function getUsers() {
    const docs = await getDocs(collection(db, "users"));
    docs.forEach((doc) => {
        const user = doc.data();
        studentUl.innerHTML += `<li>${user.name} - ${user.age}</li>`;
        
    });
}
getUsers();