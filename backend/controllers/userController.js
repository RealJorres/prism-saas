const User = require("../models/User");

exports.getAll = async (req, res) => {
  const users = await User.find().select("-password").lean();
  res.json(users);
};

exports.getMe = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
};

exports.updateMe = async (req, res) => {
  const updates = req.body;
  const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select("-password");
  res.json(user);
};
