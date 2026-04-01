import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import sequelize from "../config/database.js";
import Admin from "../models/Admin.js";

dotenv.config();

async function createAdmin() {
  try {
    console.log("🔄 Connecting to DB...");

    await sequelize.authenticate();
    await sequelize.sync();   // 👈 IMPORTANT

    console.log("✅ Database connected");

    const existing = await Admin.findOne({
      where: { email: "admin@siffrum.com" }
    });

    if (existing) {
      console.log("⚠️ Admin already exists");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    await Admin.create({
      email: "admin@siffrum.com",
      password_hash: hashedPassword
    });

    console.log("✅ Admin created successfully");
    process.exit(0);

  } catch (error) {
    console.error("❌ ERROR:", error);
    process.exit(1);
  }
}

createAdmin();
