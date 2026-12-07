import { useState } from "react";
import {
    Link,
    Navigate,
    useLocation,
    useNavigate
} from "react-router-dom";
import { useAuth } from "../auth/useAuth.js";
import styles from "./AuthForm.module.css";

export default function LoginPage() {
    const { user, login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const destination = location.state?.from?.pathname || "/";

    if (user) {
        return <Navigate to={destination} replace />;
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!email.trim() || !password) {
            setError("Please enter your email and password.");
            return;
        }

        setError("");
        setSubmitting(true);

        try {
            await login(email, password);
            navigate(destination, { replace: true });
        } catch (err) {
            setError(err.message || "Login failed.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section className={`panel ${styles.wrap}`}>
            <h2>Welcome Back</h2>

            <p className={styles.description}>
                Sign in to manage your nutrition and activities.
            </p>

            <form
                className={styles.form}
                onSubmit={handleSubmit}
                noValidate
            >
                <label>
                    Email
                    <input
                        type="email"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                        autoComplete="email"
                        placeholder="you@example.com"
                        data-testid="login-email"
                    />
                </label>

                <label>
                    Password
                    <input
                        type="password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                        autoComplete="current-password"
                        data-testid="login-password"
                    />
                </label>

                {error && (
                    <p
                        className={styles.error}
                        role="alert"
                        data-testid="login-error"
                    >
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className={styles.submitButton}
                    disabled={submitting}
                    data-testid="login-submit"
                >
                    {submitting ? "Signing in..." : "Sign In"}
                </button>
            </form>

            <p className={styles.alt}>
                Don't have an account?{" "}
                <Link to="/register">Create Account</Link>
            </p>

            <p className={styles.demo}>
                Demo account: ana@nutritrack.local / parola123
            </p>
        </section>
    );
}
