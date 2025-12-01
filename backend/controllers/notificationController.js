const Notification = require("../models/Notification");

exports.send = async (req, res) => {
  const { to, title, message, payload } = req.body;
  const n = await Notification.create({ to, title, message, payload });
  // TODO: integrate real-time push (socket) or email
  res.json(n);
};

exports.listForUser = async (req, res) => {
  const items = await Notification.find({ to: req.user.id }).sort({ createdAt: -1 });
  res.json(items);
};
