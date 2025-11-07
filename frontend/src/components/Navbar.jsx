import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null);

  // ✅ عند تحميل الصفحة: نقرأ وضع اللون والمستخدم
  useEffect(() => {
    const savedTheme = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedTheme);
    document.body.classList.toggle("dark-mode", savedTheme);

    const savedUser = JSON.parse(localStorage.getItem("user"));
    setUser(savedUser);
  }, []);

  // ✅ لتبديل الوضع الداكن والفاتح
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.body.classList.toggle("dark-mode", newMode);
    localStorage.setItem("darkMode", newMode);
  };

  // ✅ لتسجيل الخروج
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"
      } shadow-sm`}
    >
      <div className="container">
        {/* LOGO */}
        <Link className="navbar-brand fw-bold" to="/">
          💼 InvestBox
        </Link>

        {/* Bouton pour mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Liens */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Accueil
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/market">
                Marché
              </Link>
            </li>
            {user && (
              <li className="nav-item">
                <Link className="nav-link" to="/dashboard">
                  Tableau
                </Link>
              </li>
            )}

            {/* ✅ Si utilisateur connecté */}
            {user ? (
              <>
                <li className="nav-item d-flex align-items-center ms-3">
                  <span className="nav-link fw-semibold">
                    👤 {user.name} <br />
                    <small className="text-muted">{user.email}</small>
                  </span>
                </li>
                <li className="nav-item ms-2">
                  <Link className="btn btn-outline-primary btn-sm" to="/profile">
                    Profil
                  </Link>
                </li>
                <li className="nav-item ms-2">
                  <button
                    onClick={handleLogout}
                    className="btn btn-outline-danger btn-sm"
                  >
                    Déconnexion
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Connexion
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">
                    Créer un compte
                  </Link>
                </li>
              </>
            )}

            {/* Bouton Dark Mode */}
            <li className="nav-item ms-3">
              <button
                onClick={toggleDarkMode}
                className={`btn btn-sm ${
                  darkMode ? "btn-light" : "btn-dark"
                }`}
              >
                {darkMode ? "☀️ Light" : "🌙 Dark"}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
