const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.BREVO_SMTP_USER,
    pass: process.env.BREVO_SMTP_PASS
  }
});

async function sendBookingEmails(booking) {

  const adminEmail = "admin@hr34carrental.com";

  // ===== CUSTOMER MAIL =====
  await transporter.sendMail({
    from: '"HR34 Car Rental" <no-reply@hr34carrental.com>',
    to: booking.email,
    subject: "Booking Confirmation — HR34 Car Rental 🚗",
    html: `
      <h2>Booking Confirmed</h2>
      <p>Hello ${booking.name},</p>

      <p>Your booking has been received.</p>

      <ul>
        <li><b>Car:</b> ${booking.car}</li>
        <li><b>Pickup Date:</b> ${booking.pickupDate}</li>
        <li><b>Days:</b> ${booking.days}</li>
        <li><b>Total:</b> ₹${booking.totalPrice}</li>
      </ul>

      <p>Our team will contact you shortly.</p>
    `
  });


  // ===== ADMIN MAIL =====
  await transporter.sendMail({
    from: '"HR34 Car Rental" <no-reply@hr34carrental.com>',
    to: adminEmail,
    subject: "🚨 New Booking Received",
    html: `
      <h2>New Booking Alert</h2>

      <ul>
        <li>Name: ${booking.name}</li>
        <li>Phone: ${booking.phone}</li>
        <li>Email: ${booking.email}</li>
        <li>Car: ${booking.car}</li>
        <li>Date: ${booking.pickupDate}</li>
        <li>Days: ${booking.days}</li>
        <li>Total: ₹${booking.totalPrice}</li>
      </ul>
    `
  });

}

module.exports = { sendBookingEmails };