const express = require("express");
// import mongoose
const mongoose = require("mongoose");
const product = require("./routes/product");
const cors = require("cors");

const PORT = 3000;
// setup an express app
const app = express();

app.use(cors());

// setup a middleware to handle JSON request
app.use(express.json());

// connect to MongoDB using Mongoose
mongoose
  .connect("mongodb://localhost:27017/ecommmerce")
  .then(() => {
    app.listen(PORT, () => {
      console.log("Connected to MongoDB, Express running 3000");
    });
  })
  .catch((err) => {
    console.log(err);
  });

// setup root route
app.get("/api", (req, res) => {
  res.send("Happy coding!");
});

app.use("/product", product);
