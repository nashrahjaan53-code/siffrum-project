import express from "express";
import { getAbout, updateAbout } from "../controllers/aboutController.js";
import {authenticateToken} from "../middlewares/authenticateToken.js";

const router = express.Router();

// Public route
router.get("/", getAbout);

// Admin route (protected)
router.put("/", authenticateToken, updateAbout);

export default router;
