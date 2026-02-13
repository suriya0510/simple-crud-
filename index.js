require("dns").setDefaultResultOrder("ipv4first");

const express = require('express')
const mongoose = require('mongoose');
const Product = require('./models/product.model.js');
const productRoutes = require("./routes/product.route.js");
const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: false }));


app.use("/api/products", productRoutes);


app.get('/', (req, res) => {
    res.send("hello from Node API");
});


app.get('/api/products/:id', async (req, res) => {


});


mongoose.connect("mongodb+srv://suriya:suriya371@crud.k0a0ur7.mongodb.net/?appName=crud")

    .then(() => {
        console.log("connected to database");
        app.listen(3000, () => {
            console.log('server is running on port 3000')
        });
    })
    .catch((err) => {
        console.log("connection failed");
        console.error("real error", err.message);

    });