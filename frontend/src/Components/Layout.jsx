import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth.js";
import styles from "./Layout.module.css";

function navClass({ isActive }) {
    return isActive
        ? `${styles.navLink} ${styles.active}`
        : styles.navLink;
}

export default function Layout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/login", { replace: true });
    }

    return (
        <div className={styles.layout}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <div className={styles.brand}>
                        <span className={styles.brandIcon}>N</span>
                        <div>
                            <h1>NutriTrack</h1>
                            <p>Nutrition &amp; Activity Tracker</p>
                        </div>
                    </div>

                    <nav className={styles.nav} data-testid="nav">
                        {user && (
                            <NavLink to="/" end className={navClass}>
                                Dashboard
                            </NavLink>
                        )}

                        <NavLink
                            to="/how-to-use"
                            className={navClass}
                        >
                            How to Use
                        </NavLink>

                        <NavLink to="/about" className={navClass}>
                            About
                        </NavLink>

                        {user ? (
                            <>
                                <span className={styles.userName}>
                                    {user.name}
                                </span>

                                <button
                                    type="button"
                                    className={styles.logoutButton}
                                    onClick={handleLogout}
                                    data-testid="logout"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink
                                    to="/login"
                                    className={navClass}
                                >
                                    Login
                                </NavLink>

                                <NavLink
                                    to="/register"
                                    className={navClass}
                                >
                                    Register
                                </NavLink>
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <main className={styles.main}>
                <Outlet />
            </main>

            <footer className={styles.footer}>
                NutriTrack · Web Technologies Project
            </footer>
        </div>
    );
}
