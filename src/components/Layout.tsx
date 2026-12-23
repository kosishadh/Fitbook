import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

type Theme = "light" | "dark";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem("fitbook-theme");
  return saved === "dark" ? "dark" : "light";
}

export default function Layout() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("fitbook-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="announcement-bar">
        Demo data. Changes reset when you refresh the page.
      </div>

      <div className="site-header-shell">
        <header className="site-header">
          <div className="header-inner">
            <NavLink to="/" className="brand-link" onClick={closeMenu}>
              <span className="brand-mark" aria-hidden="true">
                <span className="brand-dot" />
              </span>
              <span>FitBook</span>
            </NavLink>

            <nav
              id="primary-navigation"
              className={menuOpen ? "main-nav is-open" : "main-nav"}
              aria-label="Main navigation"
            >
              <NavLink
                to="/gyms"
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Gyms
              </NavLink>
              <NavLink
                to="/classes"
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Classes
              </NavLink>
              <NavLink
                to="/trainers"
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Trainers
              </NavLink>
            </nav>

            <div className="header-actions">
              <button
                type="button"
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor" />
                </svg>
              </button>

              <button
                type="button"
                className="menu-toggle"
                aria-expanded={menuOpen}
                aria-controls="primary-navigation"
                aria-label={
                  menuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                ) : (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 6h16" />
                    <path d="M4 12h16" />
                    <path d="M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </header>
      </div>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>FitBook · Kathmandu &amp; Lalitpur Fitness Directory</span>
          <span>Discover and book your next session.</span>
        </div>
      </footer>
    </>
  );
}
