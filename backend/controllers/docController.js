const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const s3 = require("../utils/s3Service");
const Document = require("../models/Document");
const Student = require("../models/Student");

exports.uploadMiddleware = upload.single("file");

exports.upload = async (req, res) => {
  try {
    const { studentId, type } = req.body;
    if (!req.file) return res.status(400).json({ message: "No file" });

    const key = `students/${studentId}/${Date.now()}_${req.file.originalname}`;
    const result = await s3.uploadBuffer(req.file.buffer, key, req.file.mimetype);

    const doc = await Document.create({
      student: studentId,
      type,
      url: result.Location,
      key,
      uploadedBy: req.user ? req.user.id : null
    });

    await Student.findByIdAndUpdate(studentId, { $push: { docs: doc._id } });

    res.json(doc);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSignedUrl = async (req, res) => {
  const { key } = req.params;
  try {
    const url = await s3.getSignedUrl(key);
    res.json({ url });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
