const Grade = require("../models/Grade");

exports.create = async (req, res) => {
  // teacher posts grade for student
  const g = await Grade.create({ ...req.body, createdBy: req.user.id });
  res.json(g);
};

exports.listByStudent = async (req, res) => {
  const grades = await Grade.find({ student: req.params.studentId }).populate("class");
  res.json(grades);
};

exports.update = async (req, res) => {
  const g = await Grade.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(g);
};
