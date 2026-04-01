import dotenv from "dotenv";
import sequelize from "./config/database.js";
import Project from "./models/Project.js";

dotenv.config();

async function seedProjects() {
  try {
    console.log("🔌 Connecting to database...");
    await sequelize.authenticate();
    console.log("✅ Database connected");

    // ❗ NO sequelize.sync() here (important)

    const count = await Project.count();

    if (count > 0) {
      console.log("ℹ️ Projects already exist. No action needed.");
      process.exit(0);
    }

    await Project.bulkCreate([
      {
        title: "Siffrum Website",
        description: "Official company website built with modern stack",
        image_url: "https://via.placeholder.com/600x400",
        is_published: true,
      },
      {
        title: "Admin Dashboard",
        description: "Internal admin panel for managing content",
        image_url: "https://via.placeholder.com/600x400",
        is_published: true,
      },
      {
        title: "Client Platform",
        description: "Custom platform built for enterprise clients",
        image_url: "https://via.placeholder.com/600x400",
        is_published: true,
      },
    ]);

    console.log("🎉 Projects seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Project seed failed:", error);
    process.exit(1);
  }
}

seedProjects();
