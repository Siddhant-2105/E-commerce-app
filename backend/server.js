const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const User = require("./models/User");
const Product = require("./models/Product");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce");

// Routes
app.get("/", (req, res) => {
    res.send("API Running");
});

// Register
app.post("/register", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.send(user);
});

// Login
app.post("/login", async (req, res) => {
    const user = await User.findOne(req.body);
    if (user) res.send(user);
    else res.send({ error: "Invalid Credentials" });
});

// Add Product
app.post("/add-product", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.send(product);
});

// Get Products
app.get("/products", async (req, res) => {
    const products = await Product.find();
    res.send(products);
});

app.listen(3000, () => console.log("Server running on port 3000"));