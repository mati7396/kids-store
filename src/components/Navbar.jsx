import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth()

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      background: "#fff",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>

      {/* LOGO */}
      <h2 style={{ color: "#ff4d6d" }}>Kiddo</h2>

      {/* LINKS */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "20px"
      }}>
        <Link to="/" style={{ textDecoration: "none", color: "#333" }}>
          Home
        </Link>

        <Link to="/products" style={{ textDecoration: "none", color: "#333" }}>
          Products
        </Link>
         <Link to="/contact" style={{ textDecoration: "none", color: "#333" }}>
         contact
        </Link>
         <Link to="/about" style={{ textDecoration: "none", color: "#333" }}>
         About
        </Link>
        <Link to="/cart" style={{ textDecoration: "none", color: "#333" }}>
          Cart 🛒
        </Link>

        {/* AUTHENTICATION SECTION */}
        {isAuthenticated() ? (
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <span style={{ color: "#333", fontWeight: "bold" }}>
              Welcome, {user?.name || user?.email}!
            </span>
            <button
              onClick={logout}
              style={{
                padding: "8px 16px",
                background: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", gap: "10px" }}>
            <Link
              to="/signin"
              style={{
                padding: "8px 16px",
                background: "#ff4d6d",
                color: "white",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "bold"
              }}
            >
              Login
            </Link>
            <Link
              to="/signup"
              style={{
                padding: "8px 16px",
                background: "#28a745",
                color: "white",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "bold"
              }}
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar