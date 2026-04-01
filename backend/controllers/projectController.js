import Project from "../models/Project.js";

// ================= CREATE PROJECT =================
export const createProject = async (req, res, next) => {
  try {
    const { title, industry, description, image_url, project_url } = req.body;

    if (!title || !industry || !description) {
      return res.status(400).json({
        success: false,
        message: "Title, industry and description are required",
      });
    }

    const project = await Project.create({
      title,
      industry,
      description,
      image_url,
      project_url,
    });

    res.status(201).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET ALL PROJECTS =================
export const getAllProjects = async (req, res, next) => {
  try {
    const projects = await Project.findAll({
      order: [["created_at", "DESC"]],
    });

    res.status(200).json({
      success: true,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET SINGLE PROJECT =================
export const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// ================= UPDATE PROJECT =================
export const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    await project.update(req.body);

    res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// ================= DELETE PROJECT =================
export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    await project.destroy();

    res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
