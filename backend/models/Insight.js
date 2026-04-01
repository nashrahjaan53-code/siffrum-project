import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Insight = sequelize.define(
  "Insight",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    excerpt: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    image_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    is_published: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "insights",
    timestamps: true,
    createdAt: "published_at",
    updatedAt: false,
  }
);

export default Insight;
