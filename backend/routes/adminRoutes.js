// // // import express from "express";
// // // import bcrypt from "bcrypt";
// // // import jwt from "jsonwebtoken";
// // // import Admin from "../models/Admin.js";
// // // import { authenticateToken } from "../middlewares/authenticateToken.js";
// // // import authorizeRole from "../middlewares/authorizeRole.js";

// // // const router = express.Router();

// // // /**
// // //  * POST /api/admin/login
// // //  * Admin login route (PUBLIC)
// // //  * 🔒 DO NOT TOUCH
// // //  */
// // // router.post("/login", async (req, res) => {
// // //   try {
// // //     const { email, password } = req.body;

// // //     if (!email || !password) {
// // //       return res.status(400).json({
// // //         success: false,
// // //         message: "Email and password are required",
// // //       });
// // //     }

// // //     const admin = await Admin.findOne({ where: { email, isActive: true } });

// // //     if (!admin) {
// // //       return res.status(401).json({
// // //         success: false,
// // //         message: "Invalid email or password",
// // //       });
// // //     }

// // //     const isMatch = await bcrypt.compare(password, admin.password_hash);

// // //     if (!isMatch) {
// // //       return res.status(401).json({
// // //         success: false,
// // //         message: "Invalid email or password",
// // //       });
// // //     }

// // //     const token = jwt.sign(
// // //       {
// // //         id: admin.id,
// // //         email: admin.email,
// // //         role: admin.role,
// // //       },
// // //       process.env.JWT_SECRET,
// // //       { expiresIn: "1d" }
// // //     );

// // //     res.status(200).json({
// // //       success: true,
// // //       token,
// // //       admin: {
// // //         id: admin.id,
// // //         email: admin.email,
// // //         name: admin.name,
// // //         role: admin.role,
// // //       },
// // //     });
// // //   } catch (error) {
// // //     console.error("Login error:", error);
// // //     res.status(500).json({
// // //       success: false,
// // //       message: error.message,
// // //     });
// // //   }
// // // });

// // // /**
// // //  * POST /api/admin/create-super-admin
// // //  * TEMPORARY (PUBLIC – REMOVE AFTER FIRST USE)
// // //  */
// // // router.post("/create-super-admin", async (req, res) => {
// // //   try {
// // //     const { email, password, name } = req.body;

// // //     const existingAdmin = await Admin.findOne({ where: { email } });
// // //     if (existingAdmin) {
// // //       return res.status(400).json({
// // //         success: false,
// // //         message: "Admin already exists",
// // //       });
// // //     }

// // //     const hashedPassword = await bcrypt.hash(password, 10);

// // //     const admin = await Admin.create({
// // //       email,
// // //       password_hash: hashedPassword,
// // //       name,
// // //       role: "super_admin",
// // //       isActive: true,
// // //     });

// // //     res.status(201).json({
// // //       success: true,
// // //       message: "Super admin created successfully",
// // //       admin: {
// // //         id: admin.id,
// // //         email: admin.email,
// // //         name: admin.name,
// // //         role: admin.role,
// // //       },
// // //     });
// // //   } catch (error) {
// // //     console.error("Super admin creation error:", error);
// // //     res.status(500).json({
// // //       success: false,
// // //       message: "Internal Server Error",
// // //     });
// // //   }
// // // });

// // // /**
// // //  * POST /api/admin/signup
// // //  * SUPER ADMIN ONLY
// // //  */
// // // router.post(
// // //   "/signup",
// // //   authenticateToken,
// // //   authorizeRole("super_admin"),
// // //   async (req, res) => {
// // //     try {
// // //       const { email, password, name, role = "editor" } = req.body;

// // //       const existingAdmin = await Admin.findOne({ where: { email } });
// // //       if (existingAdmin) {
// // //         return res.status(400).json({
// // //           success: false,
// // //           message: "Admin already exists",
// // //         });
// // //       }

// // //       const hashedPassword = await bcrypt.hash(password, 10);

// // //       const admin = await Admin.create({
// // //         email,
// // //         password_hash: hashedPassword,
// // //         name,
// // //         role,
// // //         isActive: true,
// // //       });

// // //       res.status(201).json({
// // //         success: true,
// // //         message: "Admin created successfully",
// // //         admin: {
// // //           id: admin.id,
// // //           email: admin.email,
// // //           name: admin.name,
// // //           role: admin.role,
// // //         },
// // //       });
// // //     } catch (error) {
// // //       console.error("Signup error:", error);
// // //       res.status(500).json({
// // //         success: false,
// // //         message: "Internal Server Error",
// // //       });
// // //     }
// // //   }
// // // );

// // // /**
// // //  * GET /api/admin/all
// // //  * SUPER ADMIN ONLY
// // //  */
// // // router.get(
// // //   "/all",
// // //   authenticateToken,
// // //   authorizeRole("super_admin"),
// // //   async (req, res) => {
// // //     try {
// // //       const admins = await Admin.findAll({
// // //         attributes: ["id", "email", "name", "role", "isActive"],
// // //         order: [["id", "DESC"]],
// // //       });

// // //       res.status(200).json({
// // //         success: true,
// // //         admins,
// // //       });
// // //     } catch (error) {
// // //       console.error("Error fetching admins:", error);
// // //       res.status(500).json({
// // //         success: false,
// // //         message: "Internal Server Error",
// // //       });
// // //     }
// // //   }
// // // );

// // // /**
// // //  * GET /api/admin/:id
// // //  * SUPER ADMIN ONLY
// // //  */
// // // router.get(
// // //   "/:id",
// // //   authenticateToken,
// // //   authorizeRole("super_admin"),
// // //   async (req, res) => {
// // //     try {
// // //       const admin = await Admin.findByPk(req.params.id, {
// // //         attributes: ["id", "email", "name", "role", "isActive"],
// // //       });

// // //       if (!admin) {
// // //         return res.status(404).json({
// // //           success: false,
// // //           message: "Admin not found",
// // //         });
// // //       }

// // //       res.status(200).json({
// // //         success: true,
// // //         admin,
// // //       });
// // //     } catch (error) {
// // //       console.error("Error fetching admin:", error);
// // //       res.status(500).json({
// // //         success: false,
// // //         message: "Internal Server Error",
// // //       });
// // //     }
// // //   }
// // // );

// // // /**
// // //  * PUT /api/admin/:id/role
// // //  * SUPER ADMIN ONLY
// // //  */
// // // router.put(
// // //   "/:id/role",
// // //   authenticateToken,
// // //   authorizeRole("super_admin"),
// // //   async (req, res) => {
// // //     try {
// // //       const { role } = req.body;
// // //       const validRoles = ["super_admin", "admin", "editor", "viewer"];

// // //       if (!validRoles.includes(role)) {
// // //         return res.status(400).json({
// // //           success: false,
// // //           message: "Invalid role",
// // //         });
// // //       }

// // //       const admin = await Admin.findByPk(req.params.id);
// // //       if (!admin) {
// // //         return res.status(404).json({
// // //           success: false,
// // //           message: "Admin not found",
// // //         });
// // //       }

// // //       admin.role = role;
// // //       await admin.save();

// // //       res.json({
// // //         success: true,
// // //         message: "Role updated successfully",
// // //       });
// // //     } catch (error) {
// // //       console.error("Role update error:", error);
// // //       res.status(500).json({
// // //         success: false,
// // //         message: "Internal Server Error",
// // //       });
// // //     }
// // //   }
// // // );

// // // /**
// // //  * PUT /api/admin/:id/toggle-status
// // //  * SUPER ADMIN ONLY
// // //  */
// // // router.put(
// // //   "/:id/toggle-status",
// // //   authenticateToken,
// // //   authorizeRole("super_admin"),
// // //   async (req, res) => {
// // //     try {
// // //       const admin = await Admin.findByPk(req.params.id);

// // //       if (!admin) {
// // //         return res.status(404).json({
// // //           success: false,
// // //           message: "Admin not found",
// // //         });
// // //       }

// // //       admin.isActive = !admin.isActive;
// // //       await admin.save();

// // //       res.json({
// // //         success: true,
// // //         isActive: admin.isActive,
// // //       });
// // //     } catch (error) {
// // //       console.error("Toggle status error:", error);
// // //       res.status(500).json({
// // //         success: false,
// // //         message: "Internal Server Error",
// // //       });
// // //     }
// // //   }
// // // );

// // // /**
// // //  * DELETE /api/admin/:id
// // //  * SUPER ADMIN ONLY
// // //  */
// // // router.delete(
// // //   "/:id",
// // //   authenticateToken,
// // //   authorizeRole("super_admin"),
// // //   async (req, res) => {
// // //     try {
// // //       const admin = await Admin.findByPk(req.params.id);

// // //       if (!admin) {
// // //         return res.status(404).json({
// // //           success: false,
// // //           message: "Admin not found",
// // //         });
// // //       }

// // //       await admin.destroy();

// // //       res.json({
// // //         success: true,
// // //         message: "Admin deleted successfully",
// // //       });
// // //     } catch (error) {
// // //       console.error("Delete admin error:", error);
// // //       res.status(500).json({
// // //         success: false,
// // //         message: "Internal Server Error",
// // //       });
// // //     }
// // //   }
// // // );

// // // /**
// // //  * GET /api/admin/profile/me
// // //  * ANY AUTHENTICATED ADMIN
// // //  */
// // // router.get(
// // //   "/profile/me",
// // //   authenticateToken,
// // //   async (req, res) => {
// // //     try {
// // //       const admin = await Admin.findByPk(req.user.id, {
// // //         attributes: ["id", "email", "name", "role", "isActive"],
// // //       });

// // //       res.json({
// // //         success: true,
// // //         admin,
// // //       });
// // //     } catch (error) {
// // //       console.error("Profile error:", error);
// // //       res.status(500).json({
// // //         success: false,
// // //         message: "Internal Server Error",
// // //       });
// // //     }
// // //   }
// // // );

// // // export default router;
// // import express from "express";
// // import bcrypt from "bcrypt";
// // import jwt from "jsonwebtoken";
// // import Admin from "../models/Admin.js";
// // import { authenticateToken } from "../middlewares/authenticateToken.js";
// // import authorizeRole from "../middlewares/authorizeRole.js";

// // const router = express.Router();

// // // ==================== PUBLIC ROUTES ====================

// // /**
// //  * POST /api/admin/login
// //  * Admin login
// //  */
// // router.post("/login", async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     // Validation
// //     if (!email || !password) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "Email and password are required"
// //       });
// //     }

// //     // Find admin by email
// //     const admin = await Admin.findOne({ 
// //       where: { email: email.trim() } 
// //     });

// //     // Check if admin exists
// //     if (!admin) {
// //       return res.status(401).json({
// //         success: false,
// //         message: "Invalid email or password"
// //       });
// //     }

// //     // Check if admin is active
// //     if (!admin.isActive) {
// //       return res.status(403).json({
// //         success: false,
// //         message: "Account is deactivated. Contact super admin."
// //       });
// //     }

// //     // Verify password
// //     const isValidPassword = await bcrypt.compare(password, admin.password_hash);
    
// //     if (!isValidPassword) {
// //       return res.status(401).json({
// //         success: false,
// //         message: "Invalid email or password"
// //       });
// //     }

// //     // Update last login
// //     await admin.update({ lastLogin: new Date() });

// //     // Generate JWT token
// //     const token = jwt.sign(
// //       { 
// //         id: admin.id, 
// //         email: admin.email, 
// //         role: admin.role 
// //       },
// //       process.env.JWT_SECRET,
// //       { expiresIn: "24h" }
// //     );

// //     // Return success response
// //     res.status(200).json({
// //       success: true,
// //       message: "Login successful",
// //       token,
// //       admin: {
// //         id: admin.id,
// //         email: admin.email,
// //         name: admin.name,
// //         role: admin.role
// //       }
// //     });

// //   } catch (error) {
// //     console.error("Login error:", error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Internal server error"
// //     });
// //   }
// // });

// // /**
// //  * POST /api/admin/create-super-admin
// //  * ONE-TIME SETUP - Remove after first use
// //  */
// // router.post("/create-super-admin", async (req, res) => {
// //   try {
// //     const { email, password, name } = req.body;

// //     // Check if any admin exists
// //     const adminCount = await Admin.count();
    
// //     if (adminCount > 0) {
// //       return res.status(403).json({
// //         success: false,
// //         message: "Super admin can only be created when no admins exist"
// //       });
// //     }

// //     // Validation
// //     if (!email || !password || !name) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "Email, password, and name are required"
// //       });
// //     }

// //     // Check if email already exists
// //     const existingAdmin = await Admin.findOne({ where: { email } });
// //     if (existingAdmin) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "Email already exists"
// //       });
// //     }

// //     // Hash password
// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     // Create super admin
// //     const admin = await Admin.create({
// //       email: email.trim(),
// //       password_hash: hashedPassword,
// //       name: name.trim(),
// //       role: "super_admin",
// //       isActive: true
// //     });

// //     res.status(201).json({
// //       success: true,
// //       message: "Super admin created successfully",
// //       admin: {
// //         id: admin.id,
// //         email: admin.email,
// //         name: admin.name,
// //         role: admin.role
// //       }
// //     });

// //   } catch (error) {
// //     console.error("Super admin creation error:", error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Internal server error"
// //     });
// //   }
// // });

// // // ==================== PROTECTED ROUTES ====================

// // /**
// //  * GET /api/admin/profile
// //  * Get current admin profile
// //  */
// // router.get("/profile", authenticateToken, async (req, res) => {
// //   try {
// //     const admin = await Admin.findByPk(req.user.id, {
// //       attributes: { exclude: ['password_hash'] }
// //     });

// //     if (!admin) {
// //       return res.status(404).json({
// //         success: false,
// //         message: "Admin not found"
// //       });
// //     }

// //     res.json({
// //       success: true,
// //       admin
// //     });

// //   } catch (error) {
// //     console.error("Profile error:", error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Internal server error"
// //     });
// //   }
// // });

// // /**
// //  * POST /api/admin/change-password
// //  * Change admin password
// //  */
// // router.post("/change-password", authenticateToken, async (req, res) => {
// //   try {
// //     const { currentPassword, newPassword } = req.body;

// //     // Validation
// //     if (!currentPassword || !newPassword) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "Current password and new password are required"
// //       });
// //     }

// //     if (newPassword.length < 6) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "New password must be at least 6 characters"
// //       });
// //     }

// //     // Get admin with password
// //     const admin = await Admin.findByPk(req.user.id);

// //     // Verify current password
// //     const isValidPassword = await bcrypt.compare(currentPassword, admin.password_hash);
    
// //     if (!isValidPassword) {
// //       return res.status(401).json({
// //         success: false,
// //         message: "Current password is incorrect"
// //       });
// //     }

// //     // Hash new password
// //     const hashedPassword = await bcrypt.hash(newPassword, 10);

// //     // Update password
// //     await admin.update({ password_hash: hashedPassword });

// //     res.json({
// //       success: true,
// //       message: "Password changed successfully"
// //     });

// //   } catch (error) {
// //     console.error("Change password error:", error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Internal server error"
// //     });
// //   }
// // });

// // /**
// //  * POST /api/admin/logout
// //  * Logout admin (client-side only - just for API completeness)
// //  */
// // router.post("/logout", authenticateToken, (req, res) => {
// //   res.json({
// //     success: true,
// //     message: "Logged out successfully"
// //   });
// // });

// // // ==================== SUPER ADMIN ONLY ROUTES ====================

// // /**
// //  * GET /api/admin/all
// //  * Get all admins (Super Admin only)
// //  */
// // router.get("/all", authenticateToken, authorizeRole("super_admin"), async (req, res) => {
// //   try {
// //     const admins = await Admin.findAll({
// //       attributes: { exclude: ['password_hash'] },
// //       order: [["id", "DESC"]]
// //     });

// //     res.json({
// //       success: true,
// //       admins
// //     });

// //   } catch (error) {
// //     console.error("Error fetching admins:", error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Internal server error"
// //     });
// //   }
// // });

// // /**
// //  * POST /api/admin/create
// //  * Create new admin (Super Admin only)
// //  */
// // router.post("/create", authenticateToken, authorizeRole("super_admin"), async (req, res) => {
// //   try {
// //     const { email, password, name, role = "editor" } = req.body;

// //     // Validation
// //     if (!email || !password || !name) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "Email, password, and name are required"
// //       });
// //     }

// //     // Check if email exists
// //     const existingAdmin = await Admin.findOne({ where: { email } });
// //     if (existingAdmin) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "Email already exists"
// //       });
// //     }

// //     // Hash password
// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     // Create admin
// //     const admin = await Admin.create({
// //       email: email.trim(),
// //       password_hash: hashedPassword,
// //       name: name.trim(),
// //       role,
// //       isActive: true
// //     });

// //     res.status(201).json({
// //       success: true,
// //       message: "Admin created successfully",
// //       admin: {
// //         id: admin.id,
// //         email: admin.email,
// //         name: admin.name,
// //         role: admin.role,
// //         isActive: admin.isActive
// //       }
// //     });

// //   } catch (error) {
// //     console.error("Create admin error:", error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Internal server error"
// //     });
// //   }
// // });

// // /**
// //  * PUT /api/admin/:id/toggle-status
// //  * Toggle admin active status (Super Admin only)
// //  */
// // router.put("/:id/toggle-status", authenticateToken, authorizeRole("super_admin"), async (req, res) => {
// //   try {
// //     const admin = await Admin.findByPk(req.params.id);

// //     if (!admin) {
// //       return res.status(404).json({
// //         success: false,
// //         message: "Admin not found"
// //       });
// //     }

// //     // Don't allow deactivating yourself
// //     if (admin.id === req.user.id) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "You cannot deactivate your own account"
// //       });
// //     }

// //     await admin.update({ isActive: !admin.isActive });

// //     res.json({
// //       success: true,
// //       message: `Admin ${admin.isActive ? 'activated' : 'deactivated'} successfully`,
// //       isActive: admin.isActive
// //     });

// //   } catch (error) {
// //     console.error("Toggle status error:", error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Internal server error"
// //     });
// //   }
// // });

// // /**
// //  * DELETE /api/admin/:id
// //  * Delete admin (Super Admin only)
// //  */
// // router.delete("/:id", authenticateToken, authorizeRole("super_admin"), async (req, res) => {
// //   try {
// //     const admin = await Admin.findByPk(req.params.id);

// //     if (!admin) {
// //       return res.status(404).json({
// //         success: false,
// //         message: "Admin not found"
// //       });
// //     }

// //     // Don't allow deleting yourself
// //     if (admin.id === req.user.id) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "You cannot delete your own account"
// //       });
// //     }

// //     await admin.destroy();

// //     res.json({
// //       success: true,
// //       message: "Admin deleted successfully"
// //     });

// //   } catch (error) {
// //     console.error("Delete admin error:", error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Internal server error"
// //     });
// //   }
// // });

// // export default router;

// import express from "express";
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import Admin from "../models/Admin.js";
// import { authenticateToken } from "../middlewares/authenticateToken.js";
// import authorizeRole from "../middlewares/authorizeRole.js";

// const router = express.Router();

// // ==================== PUBLIC ROUTES ====================

// /**
//  * POST /api/admin/login
//  * Admin login with DEBUGGING
//  */
// router.post("/login", async (req, res) => {
//   try {
//     console.log("\n========== 🔐 LOGIN ATTEMPT ==========");
//     console.log("📨 Request body:", req.body);
    
//     const { email, password } = req.body;
//     console.log("📧 Email received:", email);
//     console.log("🔑 Password received:", password ? "✓ Provided" : "✗ Missing");

//     // Validation
//     if (!email || !password) {
//       console.log("❌ Validation failed: Missing fields");
//       return res.status(400).json({
//         success: false,
//         message: "Email and password are required"
//       });
//     }

//     // Find admin by email
//     console.log("🔍 Searching for admin with email:", email.trim());
//     const admin = await Admin.findOne({ 
//       where: { email: email.trim() } 
//     });

//     // Check if admin exists
//     if (!admin) {
//       console.log("❌ Admin NOT found in database");
//       return res.status(401).json({
//         success: false,
//         message: "Email not found in database" // SPECIFIC: Email wrong
//       });
//     }

//     console.log("✅ Admin found:", {
//       id: admin.id,
//       email: admin.email,
//       name: admin.name,
//       role: admin.role,
//       isActive: admin.isActive,
//       hasPasswordHash: admin.password_hash ? "Yes" : "No"
//     });

//     // Check if admin is active
//     if (!admin.isActive) {
//       console.log("❌ Admin account is inactive");
//       return res.status(403).json({
//         success: false,
//         message: "Account is deactivated. Contact super admin."
//       });
//     }

//     // Verify password
//     console.log("🔐 Verifying password...");
//     const isValidPassword = await bcrypt.compare(password, admin.password_hash);
//     console.log("Password match:", isValidPassword ? "✅ CORRECT" : "❌ INCORRECT");
    
//     if (!isValidPassword) {
//       return res.status(401).json({
//         success: false,
//         message: "Password is incorrect" // SPECIFIC: Password wrong
//       });
//     }

//     // Update last login (if the column exists)
//     try {
//       await admin.update({ lastLogin: new Date() });
//       console.log("✅ Last login updated");
//     } catch (updateError) {
//       console.log("⚠️ Could not update lastLogin (column might not exist):", updateError.message);
//     }

//     // Generate JWT token
//     console.log("🔑 Generating JWT token...");
//     const token = jwt.sign(
//       { 
//         id: admin.id, 
//         email: admin.email, 
//         role: admin.role 
//       },
//       process.env.JWT_SECRET,
//       { expiresIn: "24h" }
//     );

//     console.log("✅ Login successful for:", admin.email);
//     console.log("=====================================\n");

//     // Return success response
//     res.status(200).json({
//       success: true,
//       message: "Login successful",
//       token,
//       admin: {
//         id: admin.id,
//         email: admin.email,
//         name: admin.name,
//         role: admin.role
//       }
//     });

//   } catch (error) {
//     console.error("❌ LOGIN ERROR:", error);
//     console.error("Error stack:", error.stack);
//     res.status(500).json({
//       success: false,
//       message: "Server error: " + error.message
//     });
//   }
// });

// /**
//  * POST /api/admin/create-super-admin
//  * ONE-TIME SETUP - Remove after first use
//  */
// router.post("/create-super-admin", async (req, res) => {
//   try {
//     console.log("\n========== 👑 CREATE SUPER ADMIN ==========");
//     const { email, password, name } = req.body;
//     console.log("Creating super admin with email:", email);

//     // Check if any admin exists
//     const adminCount = await Admin.count();
//     console.log("Existing admins count:", adminCount);
    
//     if (adminCount > 0) {
//       console.log("❌ Super admin creation blocked - admins already exist");
//       return res.status(403).json({
//         success: false,
//         message: "Super admin can only be created when no admins exist"
//       });
//     }

//     // Validation
//     if (!email || !password || !name) {
//       console.log("❌ Missing required fields");
//       return res.status(400).json({
//         success: false,
//         message: "Email, password, and name are required"
//       });
//     }

//     // Check if email already exists
//     const existingAdmin = await Admin.findOne({ where: { email } });
//     if (existingAdmin) {
//       console.log("❌ Email already exists:", email);
//       return res.status(400).json({
//         success: false,
//         message: "Email already exists"
//       });
//     }

//     // Hash password
//     console.log("🔐 Hashing password...");
//     const hashedPassword = await bcrypt.hash(password, 10);
//     console.log("✅ Password hashed successfully");

//     // Create super admin
//     const admin = await Admin.create({
//       email: email.trim(),
//       password_hash: hashedPassword,
//       name: name.trim(),
//       role: "super_admin",
//       isActive: true
//     });

//     console.log("✅ Super admin created with ID:", admin.id);
//     console.log("==========================================\n");

//     res.status(201).json({
//       success: true,
//       message: "Super admin created successfully",
//       admin: {
//         id: admin.id,
//         email: admin.email,
//         name: admin.name,
//         role: admin.role
//       }
//     });

//   } catch (error) {
//     console.error("❌ Super admin creation error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error"
//     });
//   }
// });

// // ==================== PROTECTED ROUTES ====================

// /**
//  * GET /api/admin/profile
//  * Get current admin profile
//  */
// router.get("/profile", authenticateToken, async (req, res) => {
//   try {
//     console.log("📊 Profile fetch for admin ID:", req.user.id);
    
//     const admin = await Admin.findByPk(req.user.id, {
//       attributes: { exclude: ['password_hash'] }
//     });

//     if (!admin) {
//       console.log("❌ Admin not found for ID:", req.user.id);
//       return res.status(404).json({
//         success: false,
//         message: "Admin not found"
//       });
//     }

//     console.log("✅ Profile fetched for:", admin.email);
//     res.json({
//       success: true,
//       admin
//     });

//   } catch (error) {
//     console.error("❌ Profile error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error"
//     });
//   }
// });

// /**
//  * POST /api/admin/change-password
//  * Change admin password
//  */
// router.post("/change-password", authenticateToken, async (req, res) => {
//   try {
//     const { currentPassword, newPassword } = req.body;
//     console.log("🔐 Password change request for admin ID:", req.user.id);

//     // Validation
//     if (!currentPassword || !newPassword) {
//       return res.status(400).json({
//         success: false,
//         message: "Current password and new password are required"
//       });
//     }

//     if (newPassword.length < 6) {
//       return res.status(400).json({
//         success: false,
//         message: "New password must be at least 6 characters"
//       });
//     }

//     // Get admin with password
//     const admin = await Admin.findByPk(req.user.id);

//     // Verify current password
//     const isValidPassword = await bcrypt.compare(currentPassword, admin.password_hash);
    
//     if (!isValidPassword) {
//       console.log("❌ Current password incorrect for admin:", req.user.id);
//       return res.status(401).json({
//         success: false,
//         message: "Current password is incorrect"
//       });
//     }

//     // Hash new password
//     const hashedPassword = await bcrypt.hash(newPassword, 10);

//     // Update password
//     await admin.update({ password_hash: hashedPassword });
//     console.log("✅ Password changed for admin:", req.user.id);

//     res.json({
//       success: true,
//       message: "Password changed successfully"
//     });

//   } catch (error) {
//     console.error("❌ Change password error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error"
//     });
//   }
// });

// /**
//  * POST /api/admin/logout
//  * Logout admin
//  */
// router.post("/logout", authenticateToken, (req, res) => {
//   console.log("🚪 Logout for admin ID:", req.user.id);
//   res.json({
//     success: true,
//     message: "Logged out successfully"
//   });
// });

// // ==================== SUPER ADMIN ONLY ROUTES ====================

// /**
//  * GET /api/admin/all
//  * Get all admins (Super Admin only)
//  */
// router.get("/all", authenticateToken, authorizeRole("super_admin"), async (req, res) => {
//   try {
//     console.log("📋 Fetching all admins by super admin ID:", req.user.id);
    
//     const admins = await Admin.findAll({
//       attributes: { exclude: ['password_hash'] },
//       order: [["id", "DESC"]]
//     });

//     console.log("✅ Found", admins.length, "admins");
//     res.json({
//       success: true,
//       admins
//     });

//   } catch (error) {
//     console.error("❌ Error fetching admins:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error"
//     });
//   }
// });

// /**
//  * POST /api/admin/create
//  * Create new admin (Super Admin only)
//  */
// router.post("/create", authenticateToken, authorizeRole("super_admin"), async (req, res) => {
//   try {
//     const { email, password, name, role = "editor" } = req.body;
//     console.log("📝 Creating new admin by:", req.user.email);

//     // Validation
//     if (!email || !password || !name) {
//       return res.status(400).json({
//         success: false,
//         message: "Email, password, and name are required"
//       });
//     }

//     // Check if email exists
//     const existingAdmin = await Admin.findOne({ where: { email } });
//     if (existingAdmin) {
//       console.log("❌ Email already exists:", email);
//       return res.status(400).json({
//         success: false,
//         message: "Email already exists"
//       });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create admin
//     const admin = await Admin.create({
//       email: email.trim(),
//       password_hash: hashedPassword,
//       name: name.trim(),
//       role,
//       isActive: true
//     });

//     console.log("✅ Admin created with ID:", admin.id);
//     res.status(201).json({
//       success: true,
//       message: "Admin created successfully",
//       admin: {
//         id: admin.id,
//         email: admin.email,
//         name: admin.name,
//         role: admin.role,
//         isActive: admin.isActive
//       }
//     });

//   } catch (error) {
//     console.error("❌ Create admin error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error"
//     });
//   }
// });

// /**
//  * PUT /api/admin/:id/toggle-status
//  * Toggle admin active status (Super Admin only)
//  */
// router.put("/:id/toggle-status", authenticateToken, authorizeRole("super_admin"), async (req, res) => {
//   try {
//     console.log("🔄 Toggling status for admin ID:", req.params.id);
    
//     const admin = await Admin.findByPk(req.params.id);

//     if (!admin) {
//       console.log("❌ Admin not found for ID:", req.params.id);
//       return res.status(404).json({
//         success: false,
//         message: "Admin not found"
//       });
//     }

//     // Don't allow deactivating yourself
//     if (admin.id === req.user.id) {
//       console.log("❌ Cannot toggle own status");
//       return res.status(400).json({
//         success: false,
//         message: "You cannot deactivate your own account"
//       });
//     }

//     await admin.update({ isActive: !admin.isActive });
//     console.log("✅ Admin status toggled to:", admin.isActive);

//     res.json({
//       success: true,
//       message: `Admin ${admin.isActive ? 'activated' : 'deactivated'} successfully`,
//       isActive: admin.isActive
//     });

//   } catch (error) {
//     console.error("❌ Toggle status error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error"
//     });
//   }
// });

// /**
//  * DELETE /api/admin/:id
//  * Delete admin (Super Admin only)
//  */
// router.delete("/:id", authenticateToken, authorizeRole("super_admin"), async (req, res) => {
//   try {
//     console.log("🗑️ Deleting admin ID:", req.params.id);
    
//     const admin = await Admin.findByPk(req.params.id);

//     if (!admin) {
//       console.log("❌ Admin not found for ID:", req.params.id);
//       return res.status(404).json({
//         success: false,
//         message: "Admin not found"
//       });
//     }

//     // Don't allow deleting yourself
//     if (admin.id === req.user.id) {
//       console.log("❌ Cannot delete own account");
//       return res.status(400).json({
//         success: false,
//         message: "You cannot delete your own account"
//       });
//     }

//     await admin.destroy();
//     console.log("✅ Admin deleted successfully");

//     res.json({
//       success: true,
//       message: "Admin deleted successfully"
//     });

//   } catch (error) {
//     console.error("❌ Delete admin error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error"
//     });
//   }
// });

// export default router;

import express from "express";
import {
  loginAdmin,
  createSuperAdmin,
  getProfile,
  changePassword,
  logout,
  getAllAdmins,
  createAdmin,
  toggleAdminStatus,
  deleteAdmin
} from "../controllers/adminController.js";

import { authenticateToken } from "../middlewares/authenticateToken.js";
import authorizeRole from "../middlewares/authorizeRole.js";

const router = express.Router();

/* ========== PUBLIC ========== */
router.post("/login", loginAdmin);
router.post("/create-super-admin", createSuperAdmin);

/* ========== AUTHENTICATED ========== */
router.get("/profile", authenticateToken, getProfile);
router.post("/change-password", authenticateToken, changePassword);
router.post("/logout", authenticateToken, logout);

/* ========== SUPER ADMIN ONLY ========== */
router.get("/all", authenticateToken, authorizeRole("super_admin"), getAllAdmins);
router.post("/create", authenticateToken, authorizeRole("super_admin"), createAdmin);
router.put("/:id/toggle-status", authenticateToken, authorizeRole("super_admin"), toggleAdminStatus);
router.delete("/:id", authenticateToken, authorizeRole("super_admin"), deleteAdmin);

export default router;
