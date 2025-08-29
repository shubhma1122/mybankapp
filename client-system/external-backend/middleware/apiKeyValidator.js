// middleware/apiKeyValidator.js
// Load .env file
require("dotenv").config();

module.exports = function apiKeyValidator(req, res, next) {
  if (req.path.startsWith("/api-docs")) return next();
  const apiKey = req.header("x-api-key");
  if (!apiKey) {
    return res
      .status(403)
      .json({ message: "Forbidden: Invalid or missing API key" });
  }

  if (!apiKey?.trim() || apiKey !== process.env.API_KEY) {
    console.log("apiKey:", apiKey.trim());
    console.log("process.env.API_KEY:", process.env.API_KEY);
    console.log("Invalid or missing API key");
    return res
      .status(403)
      .json({ message: "Forbidden: Invalid or missing API key" });
  }

  next();
};
