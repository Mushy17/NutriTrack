import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth.js";
import styles from "./AuthForm.module.css";

const PASSWORD_MIN = 8;

export default function RegisterPage() {
    const { user, register } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    function validate() {
        if (!name.trim()) {
            return "Name is required.";
        }

        if (name.trim().length > 100) {
            return "Name must not exceed 100 characters.";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            return "Invalid email address.";
        }

        if (password.length < PASSWORD_MIN) {
            return `Password must contain at least ${PASSWORD_MIN} characters.`;
        }

        if (password !== confirmPassword) {
            return "Passwords do not match.";
        }

        return "";
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (submitting) return;

        const validationError = validate();

        if (validationError) {
            setError(validationError);
            return;
        }

        setError("");
        setSubmitting(true);

        try {
            await register(name.trim(), email.trim(), password);
            navigate("/", { replace: true });
        } catch (err) {
            setError(err.message || "Could not create account.");
        } finally {
            setSubmitting(false);
        }
    }

    if (user) {
        return <Navigate to="/" replace />;
    }

    return (
        <section className={`panel ${styles.wrap}`}>
            <h2>Create Account</h2>

            <p className={styles.description}>
                Join NutriTrack to manage your meals and physical activities.
            </p>

            <form
                className={styles.form}
                onSubmit={handleSubmit}
                noValidate
            >
                <label>
                    Full Name
                    <input
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        autoComplete="name"
                        maxLength={100}
                        placeholder="Your full name"
                        data-testid="register-name"
                    />
                </label>

                <label>
                    Email
                    <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        autoComplete="email"
                        placeholder="you@example.com"
                        data-testid="register-email"
                    />
                </label>

                <label>
                    Password
                    <input
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        autoComplete="new-password"
                        data-testid="register-password"
                    />
                </label>

                <label>
                    Confirm Password
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(event) =>
                            setConfirmPassword(event.target.value)
                        }
                        autoComplete="new-password"
                        data-testid="register-confirm"
                    />
                </label>

                {error && (
                    <p
                        className={styles.error}
                        role="alert"
                        data-testid="register-error"
                    >
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className={styles.submitButton}
                    disabled={submitting}
                    data-testid="register-submit"
                >
                    {submitting ? "Creating Account..." : "Create Account"}
                </button>
            </form>

            <p className={styles.alt}>
                Already have an account?{" "}
                <Link to="/login">Sign In</Link>
            </p>
        </section>
    );
}
