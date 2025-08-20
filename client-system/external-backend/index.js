const express = require("express");
const app = express();
const apiKeyValidator = require("./middleware/apiKeyValidator");
require("dotenv").config();
const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./data.db");
const cors = require("cors");

const PORT = 5420;

app.use(express.json());

app.use(cors());

app.use(apiKeyValidator);

app.post("/data", (req, res) => {
  const {
    message,
    leadId,
    caseId,
    riskCategory,
    overallscore,
    timestamp,
    status,
    lastAction,
  } = req.body;

  if (!leadId || !caseId) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  const updated_riskCategory = lastAction === "Pass" ? "P5" : "P1";

  const closed_timestamp = new Date().toISOString();

  const query = `
    INSERT INTO closecase 
    (event,leadId,caseId, org_riskCategory, updated_riskCategory, overallscore, create_timestamp, closed_timestamp, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.run(
    query,
    [
      message,
      leadId,
      caseId,
      riskCategory,
      updated_riskCategory,
      overallscore,
      timestamp,
      closed_timestamp,
      status,
    ],
    function (err) {
      if (err) {
        console.error("Insert error:", err);
        return res.status(500).json({ message: "Failed to insert data" });
      }
      console.log("result", this.lastID);
      res.status(201).json({ message: "Data inserted", id: this.lastID });
    }
  );
});

app.get("/data", (req, res) => {
  db.all(
    "SELECT event, leadId, caseId, org_riskCategory, updated_riskCategory, overallscore, status, closed_timestamp FROM closecase ORDER BY id DESC",
    [],
    (err, rows) => {
      if (err) {
        console.error("Read error:", err);
        return res
          .status(500)
          .json({ message: "Failed to retrieve data", error: err.message });
      }

      const casesWithMessages = rows.map((row) => {
        return {
          event: row.event,
          timestamp: row.closed_timestamp,
          data: {
            leadId: row.leadId,
            caseId: row.caseId,
            riskCategory: row.riskCategory,
            org_riskCategory: row.org_riskCategory,
            updated_riskCategory: row.updated_riskCategory,
            score: row.overallscore,
          },
          source: "Bargad.ai",
        };
      });

      res.status(200).json({
        cases: casesWithMessages,
      });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
