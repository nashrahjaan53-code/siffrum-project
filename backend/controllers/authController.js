// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import pool from "../config/database.js";

// /* =========================
//    ADMIN SIGN IN
// ========================= */
// export const signin = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(400).json({ message: "Email and password required" });
//     }

//     const result = await pool.query(
//       "SELECT id, email, password_hash, \"isActive\" FROM admins WHERE email = $1",
//       [email.trim()]
//     );

//     if (result.rows.length === 0) {
//       return res.status(401).json({ message: "Invalid email or password" });
//     }

//     const admin = result.rows[0];

//     // ✅ FIX: use admin.password_hash
//     const validPassword = await bcrypt.compare(
//       password,
//       admin.password_hash
//     );

//     if (!validPassword) {
//       return res.status(401).json({ message: "Invalid email or password" });
//     }

//     if (admin.isActive !== true) {
//       return res.status(403).json({ message: "Admin disabled" });
//     }

//     const token = jwt.sign(
//       { id: admin.id, role: "admin" },
//       process.env.JWT_SECRET,
//       { expiresIn: "1h" }
//     );

//     res.json({ token });

//   } catch (err) {
//     console.error("LOGIN ERROR:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };
