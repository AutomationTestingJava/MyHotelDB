const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");

// Create a new booking
router.post("/", bookingController.createBooking);

// Get all bookings
router.get("/", bookingController.getAllBookings);

// Get booking by ID
router.get("/:id", bookingController.getBookingById);

// Update booking (PUT)
router.put("/:id", bookingController.updateBooking);

// Patch booking (PATCH)
router.patch("/:id", bookingController.patchBooking);

// Delete booking
router.delete("/:id", bookingController.deleteBooking);

module.exports = router;
