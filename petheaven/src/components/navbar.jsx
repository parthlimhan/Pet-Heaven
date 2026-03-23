import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/Appcontext";

function Navbar() {
  const location = useLocation();
  const { currentUser } = useContext(AppContext);

  const linkStyle = (path) => ({
    margin: "0 12px",
    textDecoration: "none",
    padding: "8px 16px",
    borderRadius: "25px",
    fontWeight: "600",
    fontSize: "15px",
    transition: "all 0.3s ease",
    background:
      location.pathname === path
        ? "linear-gradient(to right, #ff6b6b, #ff4b4b)"
        : "transparent",
    color: location.pathname === path ? "white" : "#333",
  });

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 60px",
        background: "linear-gradient(to right, #fff, #ffe0d6)",
        boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* LOGO SECTION */}
      <div
        style={{
          fontSize: "26px",
          fontWeight: "800",
          color: "#ff4b4b",
          letterSpacing: "1px",
          cursor: "pointer",
        }}
      >
        Pet Heaven 🐾
      </div>

      {/* NAV LINKS */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <Link to="/" style={linkStyle("/")}>Home</Link>
        <Link to="/browse" style={linkStyle("/browse")}>Browse</Link>
        <Link to="/adopt" style={linkStyle("/adopt")}>Adopt</Link>
        <Link to="/about" style={linkStyle("/about")}>About</Link>
        <Link to="/contact" style={linkStyle("/contact")}>Contact</Link>

        {/* Show Login if NOT logged in */}
        {!currentUser && (
          <Link
            to="/login"
            style={{
              ...linkStyle("/login"),
              border: "2px solid #ff4b4b",
              marginLeft: "15px",
            }}
          >
            Login
          </Link>
        )}

        {/* Admin Dashboard */}
        {currentUser && currentUser.role === "admin" && (
          <Link
            to="/admin-dashboard"
            style={{
              ...linkStyle("/admin"),
              marginLeft: "15px",
            }}
          >
            Admin Dashboard
          </Link>
        )}

        {/* User Dashboard */}
        {currentUser && currentUser.role === "user" && (
          <Link
            to="/user-dashboard"
            style={{
              ...linkStyle("/dashboard"),
              marginLeft: "15px",
            }}
          >
            My Dashboard
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;