import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const AboutContent = sequelize.define(
  "AboutContent",
  {
    hero_title: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    hero_subtitle: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    paragraphs: {
      type: DataTypes.JSON,
      allowNull: true,
    },
  },
  {
    tableName: "about_content",
    timestamps: false,
  }
);

export default AboutContent;
