import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

/* ================= LOGIN ================= */
export const loginAdmin = async (req, res) => {
  try {
    // 🔒 Sanitize input (CRITICAL FIX)
    const email = req.body.email?.trim();
    const password = req.body.password?.trim();

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const admin = await Admin.findOne({ where: { email } });

    console.log("LOGIN EMAIL:", email);
    console.log("ADMIN FOUND:", !!admin);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!admin.isActive) {
      return res.status(403).json({
        success: false,
        message: "Account is deactivated",
      });
    }

    console.log("HASH FROM DB:", admin.password_hash);

    const isMatch = await bcrypt.compare(password, admin.password_hash);
    console.log("PASSWORD MATCH:", isMatch);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { id: admin.id, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      success: true,
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

/* ============ CREATE SUPER ADMIN (ONCE) ============ */
export const createSuperAdmin = async (req, res) => {
  try {
    const count = await Admin.count();
    if (count > 0) {
      return res.status(403).json({
        success: false,
        message: "Super admin already exists",
      });
    }

    const name = req.body.name?.trim();
    const email = req.body.email?.trim();
    const password = req.body.password?.trim();

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const hashed = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      name,
      email,
      password_hash: hashed,
      role: "super_admin",
      isActive: true,
    });

    return res.status(201).json({
      success: true,
      admin: {
        id: admin.id,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ================= PROFILE ================= */
export const getProfile = async (req, res) => {
  const admin = await Admin.findByPk(req.user.id, {
    attributes: { exclude: ["password_hash"] },
  });

  return res.json({ success: true, admin });
};

/* ================= CHANGE PASSWORD ================= */
export const changePassword = async (req, res) => {
  const currentPassword = req.body.currentPassword?.trim();
  const newPassword = req.body.newPassword?.trim();

  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      message: "Both passwords are required",
    });
  }

  const admin = await Admin.findByPk(req.user.id);

  const match = await bcrypt.compare(
    currentPassword,
    admin.password_hash
  );

  if (!match) {
    return res.status(401).json({
      success: false,
      message: "Wrong current password",
    });
  }

  admin.password_hash = await bcrypt.hash(newPassword, 10);
  await admin.save();

  return res.json({ success: true });
};

/* ================= LOGOUT ================= */
export const logout = async (_, res) => {
  return res.json({ success: true });
};

/* ================= GET ALL ADMINS (SUPER ADMIN) ================= */
export const getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.findAll({
      attributes: { exclude: ["password_hash"] },
      order: [["id", "DESC"]],
    });

    return res.json({ success: true, admins });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch admins",
    });
  }
};

/* ================= CREATE ADMIN (SUPER ADMIN) ================= */
export const createAdmin = async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const email = req.body.email?.trim();
    const password = req.body.password?.trim();
    const role = req.body.role || "admin";

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const exists = await Admin.findOne({ where: { email } });
    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Admin already exists",
      });
    }

    const hashed = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      name,
      email,
      password_hash: hashed,
      role,
      isActive: true,
    });

    return res.status(201).json({ success: true, admin });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Failed to create admin",
    });
  }
};

/* ================= TOGGLE ADMIN STATUS (SUPER ADMIN) ================= */
export const toggleAdminStatus = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    admin.isActive = !admin.isActive;
    await admin.save();

    return res.json({
      success: true,
      isActive: admin.isActive,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Failed to update status",
    });
  }
};

/* ================= DELETE ADMIN (SUPER ADMIN) ================= */
export const deleteAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    await admin.destroy();
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete admin",
    });
  }
};
