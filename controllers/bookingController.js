const bookingService = require("../services/bookingService");

// Create booking
exports.createBooking = async (req, res) => {
  try {
    const bookingData = req.body;
    const result = await bookingService.createBooking(bookingData);

    res.status(201).json({
      message: "Booking created successfully",
      bookingId: result?.insertId || null
    });
  } catch (error) {
    console.error("❌ Create booking error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await bookingService.getAllBookings();
    res.status(200).json(bookings);
  } catch (error) {
    console.error("❌ Get all bookings error:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get booking by ID
exports.getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await bookingService.getBookingById(id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(booking);
  } catch (error) {
    console.error(`❌ Get booking by ID (${req.params.id}) error:`, error);
    res.status(500).json({ error: error.message });
  }
};

// Update booking (PUT)
exports.updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const bookingData = req.body;
    const result = await bookingService.updateBooking(id, bookingData);

    res.status(200).json({
      message: "Booking updated successfully",
      affectedRows: result?.affectedRows || 0
    });
  } catch (error) {
    console.error(`❌ Update booking (${req.params.id}) error:`, error);
    res.status(500).json({ error: error.message });
  }
};

// Patch booking (PATCH)
exports.patchBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const patchData = req.body;
    const result = await bookingService.patchBooking(id, patchData);

    res.status(200).json({
      message: "Booking patched successfully",
      affectedRows: result?.affectedRows || 0
    });
  } catch (error) {
    console.error(`❌ Patch booking (${req.params.id}) error:`, error);
    res.status(500).json({ error: error.message });
  }
};

// Delete booking
exports.deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await bookingService.deleteBooking(id);

    res.status(200).json({
      message: "Booking deleted successfully",
      affectedRows: result?.affectedRows || 0
    });
  } catch (error) {
    console.error(`❌ Delete booking (${req.params.id}) error:`, error);
    res.status(500).json({ error: error.message });
  }
};
