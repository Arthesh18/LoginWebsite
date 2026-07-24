const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// -------------------- DATABASE CONNECTION --------------------

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

db.connect((err) => {
    if (err) {
        console.log("Database Connection Error:", err);
        return;
    }

    console.log("Connected to MySQL");
});

// -------------------- SIGNUP --------------------

app.post("/signup", (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    const sql = "INSERT INTO users (username, password) VALUES (?, ?)";

    db.query(sql, [username, password], (err, result) => {

        if (err) {
            console.log(err);
            return res.send("Username already exists");
        }

        res.send("Signup Successful");
    });

});

// -------------------- LOGIN --------------------

app.post("/login", (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    const sql = "SELECT * FROM users WHERE username = ? AND password = ?";

    db.query(sql, [username, password], (err, result) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        if (result.length > 0) {
            res.send("Login Successful");
        } else {
            res.send("Invalid Username or Password");
        }

    });

});

// -------------------- HOME ROUTE --------------------

app.get("/", (req, res) => {
    res.send("LoginWebsite Backend is Running!");
});

// -------------------- START SERVER --------------------

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});