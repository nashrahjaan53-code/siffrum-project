import express from "express";
import {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";

import { authenticateToken } from "../middlewares/authenticateToken.js";
import authorizeRole from "../middlewares/authorizeRole.js";

const router = express.Router();

/**
 * 🌍 PUBLIC ROUTES
 * Anyone can view projects
 */
router.get("/", getAllProjects);
router.get("/:id", getProjectById);

/**
 * 🔐 ADMIN ROUTES
 * Only admin roles can modify projects
 */
router.post(
  "/",
  authenticateToken,
  authorizeRole("super_admin", "admin", "editor"),
  createProject
);

router.put(
  "/:id",
  authenticateToken,
  authorizeRole("super_admin", "admin", "editor"),
  updateProject
);

router.delete(
  "/:id",
  authenticateToken,
  authorizeRole("super_admin", "admin"),
  deleteProject
);

export default router;
