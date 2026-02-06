require('dotenv').config()
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// ===== DATABASE =====
try{
  mongoose.connect(process.env.mongo_uri);
  console.log("mongodb connected successfully")
} catch(error){
  console.log("mongo db connection error")
}

// // ===== MODEL =====
// const Booking = mongoose.model("Booking", {
//   name: String,
//   email: String,
//   phone: String,
//   car: String,
//   days: Number,
//   pickupDate: String,
//   createdAt: { type: Date, default: Date.now }
// });

// const Booking = mongoose.model("Booking", {
//   name: String,
//   email: String,
//   phone: String,
//   car: String,
//   days: Number,
//   pickupDate: String,
//   totalPrice: Number,
//   createdAt: { type: Date, default: Date.now }
// });

// ===== SETTINGS =====
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

// ===== ROUTES =====
app.get("/", (req, res) => res.render("index"));

const adminRoutes = require("./routes/admin");
app.use("/admin", adminRoutes);

const bookingRoutes = require("./routes/booking");
app.use("/booking", bookingRoutes);


app.get("/cars", (req, res) => res.render("cars"));
app.get("/booking", (req, res) => res.render("booking"));
app.get("/about", (req, res) => res.render("about"));
app.get("/contact", (req, res) => res.render("contact"));
app.get("/success", (req, res) => res.render("success"));


// ===== START =====
app.listen(3000, () =>
  console.log("🚗 HR34CARRENTAL running on http://localhost:3000")
);