import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import EntryForm from "../Components/EntryForm.jsx";
import {
    deleteEntry,
    fetchCategories,
    fetchEntry,
    updateEntry
} from "../api.js";
import styles from "./EntryDetailPage.module.css";

export default function EntryDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [entry, setEntry] = useState(null);
    const [categories, setCategories] = useState([]);
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [actionError, setActionError] = useState(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        let ignore = false;

        async function loadEntry() {
            setLoading(true);
            setError(null);
            setActionError(null);
            setEditing(false);

            try {
                const [entryData, categoriesData] = await Promise.all([
                    fetchEntry(id),
                    fetchCategories()
                ]);

                if (!ignore) {
                    setEntry(entryData);
                    setCategories(categoriesData);
                }
            } catch (err) {
                if (!ignore) {
                    setError(err.message);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        loadEntry();

        return () => {
            ignore = true;
        };
    }, [id]);

    async function handleSave(updatedData) {
        const updatedEntry = await updateEntry(id, updatedData);

        setEntry(updatedEntry);
        setActionError(null);
        setEditing(false);
    }

    async function handleDelete() {
        if (deleting) return;

        setDeleting(true);
        setActionError(null);

        try {
            await deleteEntry(id);
            navigate("/");
        } catch (err) {
            setActionError(err.message || "Could not delete entry.");
            setDeleting(false);
        }
    }

    if (error) {
        return (
            <section className={`panel ${styles.detail}`}>
                <p className="error" data-testid="error">
                    Could not load entry: {error}
                </p>

                <Link to="/" className={styles.back}>
                    Back to Dashboard
                </Link>
            </section>
        );
    }

    if (loading || !entry || String(entry.id) !== id) {
        return (
            <p className="info" data-testid="loading">
                Loading entry...
            </p>
        );
    }

    return (
        <section
            className={`panel ${styles.detail}`}
            data-testid="detail"
        >
            <Link to="/" className={styles.back}>
                Back to Dashboard
            </Link>

            {editing ? (
                <>
                    <EntryForm
                        key={entry.id}
                        initial={entry}
                        categories={categories}
                        onSubmit={handleSave}
                        submitLabel="Save Changes"
                        resetAfterSave={false}
                        showStatus={true}
                    />

                    <button
                        type="button"
                        className={styles.cancelButton}
                        onClick={() => setEditing(false)}
                    >
                        Cancel
                    </button>
                </>
            ) : (
                <>
                    <h2
                        className={
                            entry.completed ? styles.done : ""
                        }
                        data-testid="detail-title"
                    >
                        {entry.name}
                    </h2>

                    <dl className={styles.fields}>
                        <dt>Type</dt>
                        <dd>{entry.type}</dd>

                        <dt>Category</dt>
                        <dd>{entry.category ?? "No Category"}</dd>

                        <dt>Calories</dt>
                        <dd>
                            {entry.calories} kcal
                            {entry.type === "Activity"
                                ? " burned"
                                : ""}
                        </dd>

                        <dt>Status</dt>
                        <dd>
                            {entry.completed
                                ? "Completed"
                                : "Active"}
                        </dd>

                        <dt>Date</dt>
                        <dd>{entry.date}</dd>

                        <dt>User</dt>
                        <dd>{entry.user}</dd>

                        <dt>Entry ID</dt>
                        <dd>{entry.id}</dd>
                    </dl>

                    <div className={styles.actions}>
                        <button
                            type="button"
                            className={styles.editButton}
                            onClick={() => {
                                setActionError(null);
                                setEditing(true);
                            }}
                            data-testid="detail-edit"
                        >
                            Edit Entry
                        </button>

                        <button
                            type="button"
                            className={styles.deleteButton}
                            onClick={handleDelete}
                            disabled={deleting}
                            data-testid="detail-delete"
                        >
                            {deleting
                                ? "Deleting..."
                                : "Delete Entry"}
                        </button>
                    </div>
                </>
            )}

            {actionError && (
                <p
                    className="error"
                    role="alert"
                    data-testid="error"
                >
                    {actionError}
                </p>
            )}
        </section>
    );
}
