const pool = require("../db/connection");

// Create booking
exports.createBooking = async (data) => {
  const {
    fullName, checkIn, checkOut, email,
    guests, nights, roomType, rooms, specialRequests = ''
  } = data;

  const query = `
    INSERT INTO hotel_bookings 
    (full_name, check_in, check_out, email, guests, nights, room_type, rooms, special_requests)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const values = [fullName, checkIn, checkOut, email, guests, nights, roomType, rooms, specialRequests];

  const [result] = await pool.query(query, values);
  return result;
};

// Get all bookings
exports.getAllBookings = async () => {
  const [results] = await pool.query("SELECT * FROM hotel_bookings");
  return results;
};

// Get booking by ID
exports.getBookingById = async (id) => {
  const [results] = await pool.query("SELECT * FROM hotel_bookings WHERE id = ?", [id]);
  return results[0];
};

// Update booking (PUT)
exports.updateBooking = async (id, data) => {
  const {
    fullName, checkIn, checkOut, email,
    guests, nights, roomType, rooms, specialRequests = ''
  } = data;

  const query = `
    UPDATE hotel_bookings SET
    full_name = ?, check_in = ?, check_out = ?, email = ?,
    guests = ?, nights = ?, room_type = ?, rooms = ?, special_requests = ?
    WHERE id = ?
  `;
  const values = [fullName, checkIn, checkOut, email, guests, nights, roomType, rooms, specialRequests, id];

  const [result] = await pool.query(query, values);
  return result;
};

// Patch booking (PATCH)
exports.patchBooking = async (id, data) => {
  const allowedFields = [
    "fullName", "checkIn", "checkOut", "email",
    "guests", "nights", "roomType", "rooms", "specialRequests"
  ];

  const updates = [];
  const values = [];

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      const column = field
        .replace("fullName", "full_name")
        .replace("checkIn", "check_in")
        .replace("checkOut", "check_out")
        .replace("roomType", "room_type")
        .replace("specialRequests", "special_requests");
      updates.push(`${column} = ?`);
      values.push(data[field]);
    }
  }

  if (updates.length === 0) {
    throw new Error("No valid fields provided for update");
  }

  const query = `UPDATE hotel_bookings SET ${updates.join(", ")} WHERE id = ?`;
  values.push(id);

  const [result] = await pool.query(query, values);
  return result;
};

// Delete booking
exports.deleteBooking = async (id) => {
  const [result] = await pool.query("DELETE FROM hotel_bookings WHERE id = ?", [id]);
  return result;
};
