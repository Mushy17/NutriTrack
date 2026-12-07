
import { Router } from "express";
import { pool } from "../db.js";
import { parseId, validateEntry } from "../validation.js";

const router = Router();

const SELECT_ENTRY = `
    SELECT
        e.id,
        e.name,
        e.completed,
        e.type,
        e.calories,
        DATE_FORMAT(e.date, '%Y-%m-%d') AS date,
        e.category_id,
        c.name AS category,
        c.name AS category_name,
        e.user_id AS user,
        e.created_at
    FROM entries e
    LEFT JOIN categories c ON c.id = e.category_id
`;

function mapEntry(row) {
    return {
        ...row,
        completed: Boolean(row.completed)
    };
}

async function getEntry(id, userId) {
    const [rows] = await pool.query(
        `${SELECT_ENTRY} WHERE e.id = ? AND e.user_id = ?`,
        [id, userId]
    );

    return rows.length > 0 ? mapEntry(rows[0]) : null;
}

async function loadEntry(req, res) {
    const id = parseId(req.params.id);

    if (!id) {
        res.status(400).json({
            error: "Invalid entry ID."
        });
        return null;
    }

    const entry = await getEntry(id, req.user.id);

    if (!entry) {
        res.status(404).json({
            error: "Entry not found."
        });
        return null;
    }

    return entry;
}

async function resolveCategoryId(data, currentEntry = null) {
    if (data.category_id !== undefined) {
        return data.category_id;
    }

    if (data.category === undefined) {
        return currentEntry?.category_id ?? null;
    }

    const type = data.type ?? currentEntry?.type;

    const [rows] = await pool.query(
        "SELECT id FROM categories WHERE name = ? AND type = ?",
        [data.category, type]
    );

    if (rows.length === 0) {
        return undefined;
    }

    return rows[0].id;
}

router.get("/", async (req, res) => {
    const [rows] = await pool.query(
        `${SELECT_ENTRY}
         WHERE e.user_id = ?
         ORDER BY e.completed ASC, e.created_at DESC, e.id DESC`,
        [req.user.id]
    );

    res.json(rows.map(mapEntry));
});

router.get("/:id", async (req, res) => {
    const entry = await loadEntry(req, res);

    if (entry) {
        res.json(entry);
    }
});

router.post("/", async (req, res) => {
    const { errors, data } = validateEntry(req.body ?? {});

    if (errors.length > 0) {
        return res.status(400).json({
            error: errors.join("; ")
        });
    }

    const categoryId = await resolveCategoryId(data);

    if (categoryId === undefined) {
        return res.status(400).json({
            error: "Invalid category."
        });
    }

    const [result] = await pool.query(
        `INSERT INTO entries
         (user_id, category_id, name, completed, type, calories, date)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            req.user.id,
            categoryId,
            data.name,
            data.completed,
            data.type,
            data.calories,
            data.date
        ]
    );

    res.status(201).json(await getEntry(result.insertId, req.user.id));
});

router.patch("/:id", async (req, res) => {
    const entry = await loadEntry(req, res);

    if (!entry) return;

    const { errors, data } = validateEntry(req.body ?? {}, {
        partial: true
    });

    if (errors.length > 0) {
        return res.status(400).json({
            error: errors.join("; ")
        });
    }

    const categoryId = await resolveCategoryId(data, entry);

    if (categoryId === undefined) {
        return res.status(400).json({
            error: "Invalid category."
        });
    }

    const updated = {
        name: data.name ?? entry.name,
        completed: data.completed ?? entry.completed,
        type: data.type ?? entry.type,
        calories: data.calories ?? entry.calories,
        date: data.date ?? entry.date,
        category_id: categoryId
    };

    if (Object.keys(data).length === 0) {
        return res.status(400).json({
            error: "Nothing to update."
        });
    }

    await pool.query(
        `UPDATE entries
         SET name = ?, completed = ?, type = ?,
             calories = ?, date = ?, category_id = ?
         WHERE id = ? AND user_id = ?`,
        [
            updated.name,
            updated.completed,
            updated.type,
            updated.calories,
            updated.date,
            updated.category_id,
            entry.id,
            req.user.id
        ]
    );

    res.json(await getEntry(entry.id, req.user.id));
});

router.delete("/:id", async (req, res) => {
    const entry = await loadEntry(req, res);

    if (!entry) return;

    await pool.query(
        "DELETE FROM entries WHERE id = ? AND user_id = ?",
        [entry.id, req.user.id]
    );

    res.status(204).end();
});

export default router;
