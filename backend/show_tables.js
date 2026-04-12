require("dotenv").config();
const mysql = require("mysql2");
const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "traffic_management",
  port: process.env.DB_PORT || 3306,
});

db.connect();

// Get all table names
db.query("SHOW TABLES", (err, tables) => {
  if (err) {
    console.error(err);
    db.end();
    process.exit(1);
  }

  const tableNames = tables.map((t) => Object.values(t)[0]);
  console.log("\n═══════════════════════════════════════════");
  console.log("    ALL TABLES IN DATABASE");
  console.log("═══════════════════════════════════════════\n");
  tableNames.forEach((name, i) => console.log(`${i + 1}. ${name}`));

  // Get detailed structure for each table
  console.log("\n═══════════════════════════════════════════");
  console.log("    TABLE STRUCTURES");
  console.log("═══════════════════════════════════════════");
  let completed = 0;

  tableNames.forEach((tableName) => {
    db.query(`DESCRIBE ${tableName}`, (err, columns) => {
      if (err) {
        console.error(err);
        return;
      }

      console.log(`\n┌─ TABLE: ${tableName}`);
      console.log("├" + "─".repeat(70));
      columns.forEach((col) => {
        const nullable = col.Null === "YES" ? "[NULLABLE]" : "[NOT NULL]";
        const key = col.Key ? `[${col.Key}]` : "";
        const extra = col.Extra ? `[${col.Extra}]` : "";
        const fullInfo = [col.Field, col.Type, nullable, key, extra]
          .filter((x) => x)
          .join("  ");
        console.log(`├─ ${fullInfo}`);
      });
      console.log("└" + "─".repeat(70));

      completed++;
      if (completed === tableNames.length) {
        console.log("\n═══════════════════════════════════════════\n");
        db.end();
      }
    });
  });
});
