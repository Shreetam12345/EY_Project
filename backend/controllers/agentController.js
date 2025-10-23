const axios = require("axios");
const { sendReportEmail } = require("../utils/emailService");

exports.uploadAndAnalyze = async (req, res) => {
  const file = req.file; // using multer for file upload
  if (!file) return res.status(400).json({ message: "No file uploaded" });

  // Call Python AI agent API
  const response = await axios.post("http://localhost:8000/analyze", file, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  // Send report link via email
  await sendReportEmail(req.user.email, response.data.report_url);

  res.json({ message: "Analysis complete. Check your email for the report." });
};
