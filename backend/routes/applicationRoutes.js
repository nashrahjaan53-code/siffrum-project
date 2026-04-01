import express from "express";
import { authenticateToken } from "../middlewares/authenticateToken.js";
import authorizeRole from "../middlewares/authorizeRole.js";
import Application from "../models/Application.js";

const router = express.Router();

/* ================= PUBLIC: APPLY FOR CAREER ================= */
router.post("/apply", async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const application = await Application.create({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      status: "submitted",
    });

    res.status(201).json({
      success: true,
      applicationId: application.id,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/* ================= ADMIN: VIEW APPLICATIONS ================= */
router.get(
  "/admin",
  authenticateToken,
  authorizeRole("admin", "super_admin"),
  async (req, res) => {
    try {
      const applications = await Application.findAll({
        order: [["created_at", "DESC"]],
      });

      res.json({ success: true, data: applications });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

/* ================= ADMIN: DELETE APPLICATION ================= */
router.delete(
  "/admin/:id",
  authenticateToken,
  authorizeRole("admin", "super_admin"),
  async (req, res) => {
    try {
      const application = await Application.findByPk(req.params.id);

      if (!application) {
        return res.status(404).json({
          success: false,
          message: "Application not found",
        });
      }

      await application.destroy();
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

export default router;
