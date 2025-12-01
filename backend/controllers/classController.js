const ClassModel = require("../models/Class");

exports.create = async (req, res) => {
  const c = await ClassModel.create(req.body);
  res.json(c);
};

exports.list = async (req, res) => {
  const classes = await ClassModel.find().populate("teacher").populate("students");
  res.json(classes);
};

exports.get = async (req, res) => {
  const c = await ClassModel.findById(req.params.id).populate("teacher").populate("students");
  res.json(c);
};

exports.update = async (req, res) => {
  const c = await ClassModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(c);
};
