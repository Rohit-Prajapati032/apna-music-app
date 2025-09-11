import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";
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

const signUpBtn = document.getElementById('signUp');
//signup 
signUpBtn.addEventListener('click', (event) => {
    event.preventDefault();
    // alert("user register");
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const auth = getAuth();
    // console.log(email, password);
    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            console.log(user);
            window.location.href = 'apnaMusic.html';
            // ...
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            // console.log(error);
            // ..
        });
});


