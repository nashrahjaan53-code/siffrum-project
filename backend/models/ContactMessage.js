import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const ContactMessage = sequelize.define(
  "ContactMessage",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
     subject:{ 
      type: DataTypes.STRING,
      allowNull:true, },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    tableName: "contact_messages",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);

export default ContactMessage;
