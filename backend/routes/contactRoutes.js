import express from "express";
import {
  createMessage,
  getMessages,
} from "../controllers/contactController.js";
import {authenticateToken} from "../middlewares/authenticateToken.js";

const router = express.Router();

// Public contact form
router.post("/", createMessage);

// Admin can only READ
router.get("/", authenticateToken, getMessages);

export default router;
