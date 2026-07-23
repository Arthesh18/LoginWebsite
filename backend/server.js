const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "arthesh@18",
    database: "login_db"
});

db.connect((err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("Connected to MySQL");
});

// -------------------- SIGNUP --------------------

app.post("/signup", (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    const sql = "INSERT INTO users(username,password) VALUES (?,?)";

    db.query(sql, [username, password], (err, result) => {

        if (err) {
            res.send("Username already exists");
            return;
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
            res.send("Database Error");
            return;
        }

        if (result.length > 0) {
            res.send("Login Successful");
        } else {
            res.send("Invalid Username or Password");
        }

    });

});

// -------------------- START SERVER --------------------

app.listen(3000, () => {
    console.log("Server Running");
});