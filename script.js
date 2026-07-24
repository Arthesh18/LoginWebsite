// -------------------- SIGNUP --------------------

function signup() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    fetch("https://loginwebsite-o9e8.onrender.com/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username,
            password: password
        })
    })
    .then(response => response.text())
    .then(data => {

        alert(data);

        if (data === "Signup Successful") {
            window.location.href = "login.html";
        }

    })
    .catch(error => {
        console.error(error);
        alert("Unable to connect to server.");
    });

}

// -------------------- LOGIN --------------------

function login() {

    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    fetch("https://loginwebsite-o9e8.onrender.com/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username,
            password: password
        })
    })
    .then(response => response.text())
    .then(data => {

        if (data === "Login Successful") {
            window.location.href = "dashboard.html";
        } else {
            alert(data);
        }

    })
    .catch(error => {
        console.error(error);
        alert("Unable to connect to server.");
    });

}