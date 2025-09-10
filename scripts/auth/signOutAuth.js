import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCdMEIa6SAKHmkE-BUhzuqJzH5zQlvwhG0",
    authDomain: "song-app-66742.firebaseapp.com",
    projectId: "song-app-66742",
    storageBucket: "song-app-66742.firebasestorage.app",
    messagingSenderId: "91893482897",
    appId: "1:91893482897:web:3fb301cc86d4a4f3a54630"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const signOut = ()=>{
const auth = getAuth();
onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed in, see docs for a list of available properties
    // https://firebase.google.com/docs/reference/js/auth.user
    const uid = user.uid;
    // console.log("signOut");
    // console.log(user);
    // console.log(user.uid);
    // console.log(user.email);
    window.location.href = 'login.html';
    // ...
  } else {
    // User is signed out
    // ...
  }
});
}


