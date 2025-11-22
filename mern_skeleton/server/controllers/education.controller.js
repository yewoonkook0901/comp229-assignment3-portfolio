// server/controllers/education.controller.js
import Education from "../models/education.model.js";

const create = async (req, res) => {
  try {
    const edu = await Education.create({
      userId: req.auth._id, // requireSignin 放進去的 user 資訊
      school: req.body.school,
      program: req.body.program,
      startYear: req.body.startYear,
      endYear: req.body.endYear,
    });
    res.json(edu);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const list = async (req, res) => {
  try {
    const list = await Education.find({ userId: req.auth._id });
    res.json(list);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export default { create, list };
