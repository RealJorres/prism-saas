const Student = require("../models/Student");

exports.create = async (req, res) => {
  const s = await Student.create(req.body);
  res.json(s);
};

exports.list = async (req, res) => {
  const { page = 1, limit = 20, q } = req.query;
  const filter = {};
  if (q) filter["name.first"] = new RegExp(q, "i");
  const data = await Student.find(filter).skip((page-1)*limit).limit(Number(limit));
  const total = await Student.countDocuments(filter);
  res.json({ data, total });
};

exports.get = async (req, res) => {
  const s = await Student.findById(req.params.id).populate("enrollments").populate("docs");
  res.json(s);
};

exports.update = async (req, res) => {
  const s = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(s);
};

exports.remove = async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
};
