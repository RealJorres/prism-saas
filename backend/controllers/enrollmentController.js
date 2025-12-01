const Enrollment = require("../models/Enrollment");
const Student = require("../models/Student");

exports.create = async (req, res) => {
  const payload = req.body; // expects student id
  const e = await Enrollment.create(payload);
  await Student.findByIdAndUpdate(e.student, { $push: { enrollments: e._id } });
  res.json(e);
};

exports.list = async (req, res) => {
  const items = await Enrollment.find().populate("student").sort({ createdAt: -1 });
  res.json(items);
};

exports.updateStatus = async (req, res) => {
  const e = await Enrollment.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json(e);
};
