import {
  auth,
  signOut,
  deleteUser,
  createUserWithEmailAndPassword,
} from "./config.js";

let myForm = document.querySelector("form");
let email = document.getElementById("email");
let password = document.getElementById("password");
let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");

myForm.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("Submitted this form");

  let isValid = true;
  let emailValue = email.value.trim();
  let passValue = password.value.trim();

  // console.log("user written email:", emailValue);
  // console.log("user written password:", passValue);

  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailValue === "") {
    emailError.textContent = "please fill this email field";
    isValid = false;
  } else if (!emailPattern.test(emailValue)) {
    emailError.textContent = "Please enter a valid Email address";
    isValid = false;
  } else {
    emailError.textContent = "";
  }

  if (passValue === "") {
    passwordError.textContent = "please fill this password field";
    isValid = false;
  } else if (passValue.length < 6) {
    passwordError.textContent = "Password must be at least 6 character long!";
    isValid = false;
  } else {
    passwordError.textContent = "";
  }

  if (isValid) {
    console.log("Validation pass");

    createUserWithEmailAndPassword(auth, emailValue, passValue)
      .then(function (userCredential) {
        let user = userCredential.user;
        console.log("Login Successful! User Info:", user);

        myForm.reset();

        alert("Welcome back!");

        window.location.href = "dashboard.html";
      })
      .catch(function (error) {
        let errorCode = error.code;
        let errorMessage = error.message;

        console.log("firebase error code:", errorCode);
        alert("Error: " + errorMessage);
      });
  }
});
