const mongoose = require("mongoose");

const schema = new mongoose.Schema({
    userId: String,
    products: Array,
    amount: Number
});

module.exports = mongoose.model("Order", schema);