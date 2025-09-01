// middleware/apiKeyValidator.js
// Load .env file
require("dotenv").config();

module.exports = function apiKeyValidator(req, res, next) {
  const apiKey = req.header("x-api-key");
    console.log("xxxxxxxxxxxxxxxxxxxx",apiKey)


  if (!apiKey.trim() || apiKey.trim() !== process.env.API_KEY?.trim()) {
    console.log("apiKey:", apiKey.trim());
    console.log("process.env.API_KEY:", process.env.API_KEY);
    console.log("Invalid or missing API key");
    return res
      .status(403)
      .json({ message: "Forbidden: Invalid or missing API key" });
  }

  next();
};
