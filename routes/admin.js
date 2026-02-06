const express = require("express");
const Booking = require("../models/Booking");

const router = express.Router();

// ===== DASHBOARD =====
router.get("/", async (req, res) => {
  const bookings = await Booking.find().sort({ createdAt: -1 });

  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
  const pending = bookings.filter(b => b.status === "Pending").length;
  const confirmed = bookings.filter(b => b.status === "Confirmed").length;
  const completed = bookings.filter(b => b.status === "Completed").length;

  const today = new Date().toDateString();
  const todayCount = bookings.filter(
    b => new Date(b.createdAt).toDateString() === today
  ).length;

  res.render("admin/dashboard", {
    bookings,
    stats: {
      totalRevenue,
      pending,
      confirmed,
      completed,
      todayCount
    }
  });
});


// ===== STATUS UPDATE =====
router.post("/status/:id", async (req, res) => {
  await Booking.findByIdAndUpdate(req.params.id, {
    status: req.body.status
  });
  res.redirect("/admin");
});


// ===== DELETE =====
router.post("/delete/:id", async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.redirect("/admin");
});


// ===== EXPORT CSV =====
router.get("/export", async (req, res) => {
  const bookings = await Booking.find();

  let csv = "Name,Phone,Car,Days,Total,Status,Date\n";

  bookings.forEach(b => {
    csv += `${b.name},${b.phone},${b.car},${b.days},${b.totalPrice},${b.status},${b.pickupDate}\n`;
  });

  res.header("Content-Type", "text/csv");
  res.attachment("bookings.csv");
  res.send(csv);
});

module.exports = router;