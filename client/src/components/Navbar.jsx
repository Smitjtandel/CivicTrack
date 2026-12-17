
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user") || "null");
  });

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("user") || "null"));
  }, [location]);

  function scrollToSection(sectionId) {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }

  useEffect(() => {
    if (location.pathname === "/" && location.state?.scrollTo) {
      const sectionId = location.state.scrollTo;

      const timer = setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
        });

        window.history.replaceState({}, document.title, "/");
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [location]);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="text-2xl font-bold text-blue-700">
          CivicTrack
        </Link>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-600">
          <button
            onClick={() => {
              if (location.pathname !== "/") {
                navigate("/");
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="hover:text-blue-600"
          >
            Home
          </button>

          <button
            onClick={() => scrollToSection("issues")}
            className="hover:text-blue-600"
          >
            Issues
          </button>

          <button
            onClick={() => scrollToSection("how-it-works")}
            className="hover:text-blue-600"
          >
            How It Works
          </button>

          <Link to="/report-complaint" className="hover:text-blue-600">
            Report Issue
          </Link>

          <Link to="/track-complaint" className="hover:text-blue-600">
            Track Complaint
          </Link>

          {user && user.role === "citizen" && (
            <Link to="/dashboard" className="hover:text-blue-600">
              Citizen Dashboard
            </Link>
          )}

          {user && user.role === "admin" && (
            <Link to="/admin-dashboard" className="hover:text-blue-600">
              Admin
            </Link>
          )}
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="font-semibold text-slate-700">
                Hi, {user.name}
              </span>

              <button
                onClick={handleLogout}
                className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg border border-blue-600 px-4 py-2 font-semibold text-blue-600 hover:bg-blue-50"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;




