const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./data.db");

db.serialize(() => {
  db.run(`
        CREATE TABLE IF NOT EXISTS closecase (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event TEXT NOT NULL,
    create_timestamp TEXT DEFAULT CURRENT_TIMESTAMP,
    closed_timestamp TEXT DEFAULT CURRENT_TIMESTAMP,
    leadId TEXT NOT NULL,
    caseId TEXT NOT NULL,
    org_riskCategory TEXT NOT NULL,
    updated_riskCategory TEXT NOT NULL,
    overallscore REAL,
    status TEXT,
    source TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
  console.log("Table Initialized");
});

db.close();
