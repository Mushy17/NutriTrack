import { useState } from "react";
import styles from "./EntryForm.module.css";

const FALLBACK_CATEGORIES = {
    Meal: ["Breakfast", "Lunch", "Dinner", "Snack"],
    Activity: ["Cardio", "Strength", "Flexibility", "Other"]
};

function getLocalDate() {
    const now = new Date();

    return [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("-");
}

function categoryValue(category) {
    return category.id != null
        ? `id:${category.id}`
        : `name:${category.name}`;
}

export default function EntryForm({
                                      categories = [],
                                      initial = null,
                                      onSubmit,
                                      onAdd,
                                      submitLabel = "+ Add Entry",
                                      resetAfterSave = true,
                                      showStatus = false
                                  }) {
    const [name, setName] = useState(initial?.name ?? "");
    const [type, setType] = useState(initial?.type ?? "Meal");
    const [calories, setCalories] = useState(
        initial?.calories != null ? String(initial.calories) : ""
    );
    const [completed, setCompleted] = useState(
        initial?.completed ?? false
    );
    const [categoryChoice, setCategoryChoice] = useState(() => {
        if (initial?.category_id != null) {
            return `id:${initial.category_id}`;
        }

        if (initial?.category) {
            return `name:${initial.category}`;
        }

        return initial ? "none" : "";
    });
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const availableCategories = categories.length > 0
        ? categories
        : Object.entries(FALLBACK_CATEGORIES).flatMap(
            ([categoryType, names]) =>
                names.map((categoryName) => ({
                    name: categoryName,
                    type: categoryType
                }))
        );

    const typeCategories = availableCategories.filter(
        (category) => category.type === type
    );

    const selectedCategory = typeCategories.find((category) => {
        return categoryValue(category) === categoryChoice ||
            `name:${category.name}` === categoryChoice;
    }) ?? typeCategories[0];

    const selectedValue = categoryChoice === "none"
        ? "none"
        : selectedCategory
            ? categoryValue(selectedCategory)
            : "none";

    function handleTypeChange(event) {
        const nextType = event.target.value;

        setType(nextType);

        const nextCategory = availableCategories.find(
            (category) => category.type === nextType
        );

        setCategoryChoice(
            nextCategory ? categoryValue(nextCategory) : "none"
        );
    }

    function validate() {
        const trimmedName = name.trim();
        const caloriesValue = Number(calories);

        if (!trimmedName) {
            return "Entry name is required.";
        }

        if (trimmedName.length > 100) {
            return "Entry name must not exceed 100 characters.";
        }

        if (
            calories.trim() === "" ||
            !Number.isInteger(caloriesValue) ||
            caloriesValue <= 0
        ) {
            return "Calories must be a positive whole number.";
        }

        return "";
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (saving) return;

        const validationError = validate();

        if (validationError) {
            setError(validationError);
            return;
        }

        setError("");
        setSaving(true);

        const entryData = {
            name: name.trim(),
            completed,
            type,
            user: "demo-user",
            calories: Number(calories),
            date: initial?.date ?? getLocalDate()
        };

        if (selectedValue === "none") {
            entryData.category_id = null;
        } else if (selectedCategory?.id != null) {
            entryData.category_id = Number(selectedCategory.id);
        } else {
            entryData.category = selectedCategory.name;
        }

        try {
            const saveEntry = onSubmit ?? onAdd;

            if (!saveEntry) {
                throw new Error("Save function is missing.");
            }

            await saveEntry(entryData);

            if (resetAfterSave) {
                setName("");
                setType("Meal");
                setCategoryChoice("");
                setCalories("");
                setCompleted(false);
            }
        } catch (err) {
            setError(err.message || "Could not save entry.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <section className={`panel ${styles.formPanel}`}>
            <h2>{initial ? "Edit Entry" : "Add New Entry"}</h2>

            <p className={styles.description}>
                {initial
                    ? "Update your meal or physical activity."
                    : "Track a meal or physical activity."}
            </p>

            <form
                className={styles.form}
                onSubmit={handleSubmit}
                noValidate
                data-testid="form"
            >
                <label>
                    Entry Name
                    <input
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="e.g. Chicken and Rice"
                        maxLength={100}
                        aria-invalid={Boolean(error) && !name.trim()}
                        data-testid="form-title"
                    />
                </label>

                <label>
                    Entry Type
                    <select
                        value={type}
                        onChange={handleTypeChange}
                        data-testid="form-type"
                    >
                        <option value="Meal">Meal</option>
                        <option value="Activity">Activity</option>
                    </select>
                </label>

                <label>
                    Category
                    <select
                        value={selectedValue}
                        onChange={(event) =>
                            setCategoryChoice(event.target.value)
                        }
                        data-testid="form-category_id"
                    >
                        <option value="none">No Category</option>

                        {typeCategories.map((category) => (
                            <option
                                key={categoryValue(category)}
                                value={categoryValue(category)}
                            >
                                {category.name}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    Calories
                    <input
                        type="number"
                        min="1"
                        step="1"
                        value={calories}
                        onChange={(event) =>
                            setCalories(event.target.value)
                        }
                        aria-invalid={
                            Boolean(error) &&
                            (
                                calories.trim() === "" ||
                                !Number.isInteger(Number(calories)) ||
                                Number(calories) <= 0
                            )
                        }
                        data-testid="form-calories"
                    />
                </label>

                {showStatus && (
                    <label className={styles.statusRow}>
                        <input
                            type="checkbox"
                            checked={completed}
                            onChange={(event) =>
                                setCompleted(event.target.checked)
                            }
                            data-testid="form-completed"
                        />
                        Completed
                    </label>
                )}

                {error && (
                    <p
                        className={styles.formError}
                        role="alert"
                        data-testid="form-error"
                    >
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className={styles.addButton}
                    disabled={saving}
                    data-testid="form-submit"
                >
                    {saving ? "Saving..." : submitLabel}
                </button>
            </form>
        </section>
    );
}
