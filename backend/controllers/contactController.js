import ContactMessage from "../models/ContactMessage.js";

// CREATE message (public – contact form)
export const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing",
      });
    }

    const saved = await ContactMessage.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      data: saved,
    });
  } catch (error) {
    console.error("CREATE MESSAGE ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// GET messages (admin only – read only)
export const getMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.findAll({
      order: [["created_at", "DESC"]],
    });

    res.json({
      success: true,
      data: messages,
    });
  } catch (error) {
    console.error("GET MESSAGE ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
