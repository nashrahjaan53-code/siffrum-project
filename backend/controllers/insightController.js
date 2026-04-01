import Insight from "../models/Insight.js";

/**
 * CREATE insight (ADMIN)
 */
export const createInsight = async (req, res) => {
  try {
    const { title, excerpt, content, image_url, is_published } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const insight = await Insight.create({
      title,
      excerpt,
      content,
      image_url,
      is_published,
    });

    res.status(201).json(insight);
  } catch (error) {
    console.error("Create Insight Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET all published insights (PUBLIC)
 */
export const getPublishedInsights = async (req, res) => {
  try {
    const insights = await Insight.findAll({
      where: { is_published: true },
      order: [["published_at", "DESC"]],
    });

    res.json(insights);
  } catch (error) {
    console.error("Get Insights Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET all insights (ADMIN)
 */
export const getAllInsights = async (req, res) => {
  try {
    const insights = await Insight.findAll({
      order: [["published_at", "DESC"]],
    });

    res.json(insights);
  } catch (error) {
    console.error("Admin Get Insights Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * UPDATE insight (ADMIN)
 */
export const updateInsight = async (req, res) => {
  try {
    const { id } = req.params;

    const insight = await Insight.findByPk(id);
    if (!insight) {
      return res.status(404).json({ message: "Insight not found" });
    }

    await insight.update(req.body);
    res.json(insight);
  } catch (error) {
    console.error("Update Insight Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * DELETE insight (ADMIN)
 */
export const deleteInsight = async (req, res) => {
  try {
    const { id } = req.params;

    const insight = await Insight.findByPk(id);
    if (!insight) {
      return res.status(404).json({ message: "Insight not found" });
    }

    await insight.destroy();
    res.json({ message: "Insight deleted successfully" });
  } catch (error) {
    console.error("Delete Insight Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
