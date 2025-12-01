const Attendance = require("../models/Attendance");

exports.mark = async (req, res) => {
  // expects array of { student, class, date, status }
  const items = req.body.records || [];
  const saved = [];
  for (const r of items) {
    const rec = await Attendance.findOneAndUpdate(
      { student: r.student, class: r.class, date: r.date },
      r,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    saved.push(rec);
  }
  res.json(saved);
};

exports.list = async (req, res) => {
  const { classId, date } = req.query;
  const filter = {};
  if (classId) filter.class = classId;
  if (date) filter.date = new Date(date);
  const data = await Attendance.find(filter).populate("student");
  res.json(data);
};
