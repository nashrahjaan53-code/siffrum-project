import express from "express";
import {authenticateToken} from "../middlewares/authenticateToken.js";

import Project from "../models/Project.js";
import Insight from "../models/Insight.js";
import Application from "../models/Application.js";
import Booking from "../models/Booking.js";

const router = express.Router();

// ================= ADMIN DASHBOARD STATS =================
router.get("/admin/stats", authenticateToken, async (req, res) => {
  try {
    const projects = await Project.count();
    const insights = await Insight.count();
    const applications = await Application.count();
    const bookings = await Booking.count();

    res.json({
      projects,
      insights,
      applications,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;
