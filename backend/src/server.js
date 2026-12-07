import "dotenv/config";
import app from "./app.js";
import { pool } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    console.error("JWT_SECRET is missing or too short (minimum 32 characters).");
    process.exit(1);
}

try {
    await pool.query("SELECT 1");
    console.log("Connected to MariaDB");
} catch (err) {
    console.error("Could not connect to MariaDB:", err.message);
    process.exit(1);
}

app.listen(PORT, () => {
    console.log(`NutriTrack API running at http://localhost:${PORT}`);
});
