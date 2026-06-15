import { auth, signOut, deleteUser } from "./config.js";

let logoutBtn = document.getElementById("logoutBtn");
let deleteBtn = document.getElementById("deleteBtn");

logoutBtn.addEventListener("click", function () {
  signOut(auth)
    .then(function () {
      console.log("Sign-out successful.");
      window.location.href = "./index.html";
    })
    .catch(function (error) {
      console.log("Error during sign-out:", error.message);
    });
});

deleteBtn.addEventListener("click", function () {
  let confirmDelete = confirm("what you delete this account?");

  if (confirmDelete) {
    let user = auth.currentUser;

    if (user) {
      deleteUser(user)
        .then(function () {
          console.log("User deleted successfully.");
          alert("account deleted sucessfully.");
          window.location.href = "./index.html";
        })
        .catch(function (error) {
          if (error.code === "auth/requires-recent-login") {
            alert("Security problem: please login again .");
            window.location.href = "./index.html";
          } else {
            alert("Error: " + error.message);
          }
        });
    } else {
      alert("No user login!");
    }
  }
});
