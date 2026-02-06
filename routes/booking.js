const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const { sendBookingEmails } = require("../services/mail");


// ===== PRICE TABLE =====
const carPrices = {
  "Fortuner": 5500,
  "Creta": 3200,
  "Honda City": 2400,
  "Swift": 1800
};


// =========================
// GET — Booking Page
// =========================
router.get("/", (req, res) => {
  res.render("booking");
});


// =========================
// POST — Save Booking
// =========================
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, car, pickupDate, days } = req.body;

    const carPrices = {
      Fortuner: 5500,
      Creta: 3200,
      "Honda City": 2400,
      Swift: 1800
    };

    const pricePerDay = carPrices[car] || 2000;
    const totalPrice = pricePerDay * Number(days);

    const booking = await Booking.create({
      name,
      email,
      phone,
      car,
      pickupDate,
      days,
      totalPrice
    });

    // ✅ SEND EMAILS (SMTP)
    // await sendBookingEmails(booking);

    res.render("success", { total: totalPrice });

  } catch (err) {
    console.error(err);
    res.status(500).send("Booking failed");
  }
});


module.exports = router;