const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

exports.register = async (req, res) => {
  try {
    const { email, password, role, profile } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password required" });

    if (await User.findOne({ email })) return res.status(400).json({ message: "Email exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashed, role: role || "student", profile });

    res.json({
      _id: user._id, email: user.email, role: user.role, token: generateToken(user)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: "Invalid credentials" });
    res.json({ _id: user._id, email: user.email, role: user.role, token: generateToken(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
