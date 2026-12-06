import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

router.get("/", async (req, res) => {
    const [rows] = await pool.query(
        "SELECT id, name, type FROM categories ORDER BY type, name"
    );

    res.json(rows);
});

export default router;
