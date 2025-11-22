import Project from "../models/project.model.js";

const create = async (req, res) => {
  try {
    const project = await Project.create({
      userId: req.auth._id,
      title: req.body.title,
      description: req.body.description,
      year: req.body.year,
    });
    res.json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const list = async (req, res) => {
  try {
    const list = await Project.find({ userId: req.auth._id });
    res.json(list);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export default { create, list };
