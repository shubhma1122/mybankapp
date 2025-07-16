const express = require("express");
const app = express();
const PORT = 5420; // 👈 Set your custom port here

app.use(express.json());

app.post("/data", (req, res) => {
  console.log("Received body:", req.body);
  res.status(200).json({ message: "Body logged successfully" });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
