import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore.js";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) =>
    location.pathname === path ? "text-primary-600 font-semibold" : "text-slate-600";

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-primary-600 font-bold">
            SM
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-slate-900">ShreeMatch</span>
            <span className="text-[11px] uppercase tracking-wide text-slate-500">
              Premium Matrimonial
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm">
          <Link to="/" className={isActive("/")}>
            Home
          </Link>
          <Link to="/about" className={isActive("/about")}>
            About
          </Link>
          <Link to="/contact" className={isActive("/contact")}>
            Contact
          </Link>
          {isAuthenticated && (
            <Link to="/dashboard" className={isActive("/dashboard")}>
              Dashboard
            </Link>
          )}
          {isAuthenticated && user?.role === "user" && (
            <>
              <Link to="/browse" className={isActive("/browse")}>
                Browse
              </Link>
              <Link to="/matches" className={isActive("/matches")}>
                Matches
              </Link>
              <Link to="/interests" className={isActive("/interests")}>
                Interests
              </Link>
            </>
          )}
          {isAuthenticated && user?.role === "admin" && (
            <>
              <Link to="/admin" className={isActive("/admin")}>
                Admin
              </Link>
              <Link to="/admin/users" className={isActive("/admin/users")}>
                Users
              </Link>
              <Link to="/admin/profiles" className={isActive("/admin/profiles")}>
                Profiles
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-3 text-sm">
          {isAuthenticated ? (
            <>
              <span className="hidden sm:inline text-slate-600">
                Hi, <span className="font-semibold">{user?.name}</span>
              </span>
              <button type="button" onClick={handleLogout} className="btn-primary px-3 py-1.5">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-slate-700">
                Login
              </Link>
              <Link to="/register" className="btn-primary px-3 py-1.5">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

