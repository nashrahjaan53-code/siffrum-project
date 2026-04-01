import express from "express";
import {
  getAllBookings,
  updateBookingStatus,
} from "../controllers/bookingController.js";

const router = express.Router();

router.get("/bookings", getAllBookings);
router.put("/bookings/:id/status", updateBookingStatus);

export default router;
