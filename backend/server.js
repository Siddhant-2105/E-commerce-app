const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("./models/User");
const Product = require("./models/Product");
const Order = require("./models/Order");
const auth = require("./middleware/auth");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/ecommerceDB")
    .then(() => console.log("DB Connected"))
    .catch(err => console.log(err));

/* ---------------- AUTH ---------------- */

// Register
app.post("/register", async (req, res) => {
    const hashed = await bcrypt.hash(req.body.password, 10);

    const user = new User({
        email: req.body.email,
        password: hashed
    });

    await user.save();
    res.json({ message: "Registered" });
});

// Login
app.post("/login", async (req, res) => {
    const user = await User.findOne({ email: req.body.email });

    if (!user) return res.send("User not found");

    const match = await bcrypt.compare(req.body.password, user.password);

    if (!match) return res.send("Wrong password");

    const token = jwt.sign({ id: user._id }, "secretkey");

    res.json({ token });
});

/* ---------------- PRODUCTS ---------------- */

app.get("/products", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

app.post("/product", async (req, res) => {
    const p = new Product(req.body);
    await p.save();
    res.json(p);
});

/* ---------------- CART (TEMP) ---------------- */

let cart = [];

app.post("/cart", (req, res) => {
    cart.push(req.body);
    res.json(cart);
});

app.get("/cart", (req, res) => {
    res.json(cart);
});

/* ---------------- ORDERS ---------------- */

app.post("/order", auth, async (req, res) => {
    const order = new Order({
        userId: req.user.id,
        products: req.body.products,
        amount: req.body.amount
    });

    await order.save();
    res.json({ message: "Order placed" });
});

app.get("/orders", auth, async (req, res) => {
    const orders = await Order.find({ userId: req.user.id });
    res.json(orders);
});

app.listen(3000, () => console.log("Server running"));