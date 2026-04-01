import AboutContent from "../models/AboutContent.js";

// GET public about
export const getAbout = async (req, res) => {
  try {
    const about = await AboutContent.findOne();

    if (!about) {
      return res.json(null);
    }

    res.json(about);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch about" });
  }
};

// UPDATE about (admin only)
export const updateAbout = async (req, res) => {
  try {
    const { hero_title, hero_subtitle, paragraphs } = req.body;

    let about = await AboutContent.findOne();

    if (!about) {
      about = await AboutContent.create({
        hero_title,
        hero_subtitle,
        paragraphs,
      });
    } else {
      await about.update({
        hero_title,
        hero_subtitle,
        paragraphs,
      });
    }

    res.json({ success: true, about });
  } catch (error) {
    res.status(500).json({ error: "Failed to update about" });
  }
};
