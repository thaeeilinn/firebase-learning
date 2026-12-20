
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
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

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);


