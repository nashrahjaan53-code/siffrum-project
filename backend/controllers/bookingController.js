import Booking from "../models/Booking.js";

// ✅ GET all bookings (ADMIN)
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll(); // ✅ remove order

    res.status(200).json({
      success: true,
      bookings,
    });
  } catch (error) {
    console.error("GET BOOKINGS ERROR:", error);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};

// ✅ UPDATE booking status
export const updateBookingStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const booking = await Booking.findByPk(id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.status = status;
    await booking.save();

    res.status(200).json({
      success: true,
      message: "Status updated",
      booking,
    });
  } catch (error) {
    console.error("UPDATE STATUS ERROR:", error);
    res.status(500).json({ message: "Failed to update booking status" });
  }
};
