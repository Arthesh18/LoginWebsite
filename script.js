async function signup() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const response = await fetch("http://localhost:3000/signup", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            username,
            password
        })

    });

    const result = await response.text();

    document.getElementById("message").innerHTML = result;

    if (result === "Signup Successful") {
        window.location.href = "login.html";
    }
}

async function login() {

    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    const response = await fetch("http://localhost:3000/login", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            username,
            password
        })

    });

    const result = await response.text();

    document.getElementById("loginMessage").innerHTML = result;

    if (result === "Login Successful") {
        window.location.href = "dashboard.html";
    }
}