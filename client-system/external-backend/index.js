const express = require("express");
const app = express();
const apiKeyValidator = require("./middleware/apiKeyValidator");
require("dotenv").config();
const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./data.db");
const cors = require("cors");
const setupSwagger = require("./swagger.config"); // 👈 added

const PORT = 5420;

app.use(express.json());
app.use(cors());

setupSwagger(app);

// app.use(apiKeyValidator);

app.get("/", (req, res) => {
  res.send("Server Running(external backend)!");
});

app.post("/bargad/event", apiKeyValidator, (req, res) => {
  const data = req.body;

  if (!data.data.leadId || !data.data.caseId) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const query = `
    INSERT INTO closecase 
    (event,leadId,caseId, org_riskCategory, updated_riskCategory, overallscore, create_timestamp, closed_timestamp, status, source)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?,?)
  `;
  db.run(
    query,
    [
      data.event,
      data.data.leadId,
      data.data.caseId,
      data.data.riskCategory,
      data.data.updatedRiskCategory,
      data.data.score,
      data.timestamp,
      data.data.closedTimestamp,
      "Closed",
      data.source,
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

app.get("/data", apiKeyValidator, (req, res) => {
  db.all(
    "SELECT event, leadId, caseId, org_riskCategory, updated_riskCategory, overallscore, status, create_timestamp FROM closecase ORDER BY id DESC",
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
          timestamp: row.create_timestamp,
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
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});
