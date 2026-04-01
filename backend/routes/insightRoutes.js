import express from "express";
import {
  createInsight,
  getPublishedInsights,
  getAllInsights,
  updateInsight,
  deleteInsight,
} from "../controllers/insightController.js";

// (optional) admin auth middleware
 //import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * PUBLIC ROUTES
 */
router.get("/", getPublishedInsights);

/**
 * ADMIN ROUTES
 * (protectAdmin can be added later)
 */
router.get("/admin", getAllInsights);
router.post("/", createInsight);
router.put("/:id", updateInsight);
router.delete("/:id", deleteInsight);

export default router;
