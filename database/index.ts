import path from "path";
import { app } from "electron";
import sqlite3 from "sqlite3";
import { createSchema } from "./schema.js";

// Enable verbose mode (optional - logs all queries to console)
sqlite3.verbose();

// Setup database path
const dbPath = path.join(app.getPath("userData"), "myapp.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error opening database:", err.message);
  } else {
    console.log("Connected to SQLite database at", dbPath);
    createSchema(db);
  }
});

export default db;
