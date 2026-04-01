import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import sequelize from "./config/database.js";
import Admin from "./models/Admin.js";

dotenv.config();

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || "admin@siffrum.com";
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || "admin123";

async function seedAdmin() {
  try {
    console.log("🔌 Connecting to database...");
    await sequelize.authenticate();
    console.log("✅ Database connected");

    // ❗ DO NOT sync schema in seed files
    // await sequelize.sync();  <-- intentionally removed

    console.log("🔍 Checking if admin exists...");

    const existingAdmin = await Admin.findOne({
      where: { email: ADMIN_EMAIL },
    });

    if (existingAdmin) {
      console.log("ℹ️ Admin already exists. No action needed.");
      process.exit(0);
    }

    console.log("🔐 Hashing password...");
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

    await Admin.create({
      email: ADMIN_EMAIL,
      password_hash: hashedPassword,
      role: "admin",
      isActive: true,
    });

    console.log("🎉 Admin created successfully!");
    console.log(`📧 Email: ${ADMIN_EMAIL}`);
    console.log(`🔑 Password: ${ADMIN_PASSWORD}`);
    console.log("⚠️ Change the password after first login.");

    process.exit(0);
  } catch (error) {
    console.error("❌ Admin seed failed:", error);
    process.exit(1);
  }
}

seedAdmin();
