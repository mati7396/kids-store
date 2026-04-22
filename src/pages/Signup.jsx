import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSignup = () => {
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!")
      return
    }

    // CHECK IF USER ALREADY EXISTS
    const existingUser = localStorage.getItem('user')
    if (existingUser) {
      const userData = JSON.parse(existingUser)
      if (userData.email === email) {
        setError("User already exists with this email")
        return
      }
    }

    const userData = { name, email, password }
    localStorage.setItem('user', JSON.stringify(userData))
    login(userData)
    navigate('/')
  }

  // ✅ SAME STYLE AS SIGNIN INPUTS
  const inputStyle = {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    border: "1px solid #ddd",
    borderRadius: "6px",
    outline: "none",
    backgroundColor: "white"
  }

  return (
    <div className="page" style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh"
    }}>
      
      <div className="card" style={{
        width: "350px",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "left"
      }}>

        <h2 style={{ textAlign: "center" }}>Sign Up</h2>

        {/* ERROR */}
        {error && (
          <p style={{ color: "red", fontSize: "14px", textAlign: "center" }}>
            {error}
          </p>
        )}

        {/* NAME */}
        <div>
          <label>Name</label>
          <input
            style={inputStyle}
            placeholder="Enter your name"
            onChange={(e) => setName(e.target.value)}
            onFocus={(e) => e.target.style.border = "1px solid #ff4d6d"}
            onBlur={(e) => e.target.style.border = "1px solid #ddd"}
          />
        </div>

        {/* EMAIL */}
        <div>
          <label>Email</label>
          <input
            style={inputStyle}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            onFocus={(e) => e.target.style.border = "1px solid #ff4d6d"}
            onBlur={(e) => e.target.style.border = "1px solid #ddd"}
          />
        </div>

        {/* PASSWORD */}
        <div>
          <label>Password</label>
          <input
            type="password"
            style={inputStyle}
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
            onFocus={(e) => e.target.style.border = "1px solid #ff4d6d"}
            onBlur={(e) => e.target.style.border = "1px solid #ddd"}
          />
        </div>

        {/* CONFIRM PASSWORD */}
        <div>
          <label>Confirm Password</label>
          <input
            type="password"
            style={inputStyle}
            placeholder="Confirm password"
            onChange={(e) => setConfirmPassword(e.target.value)}
            onFocus={(e) => e.target.style.border = "1px solid #ff4d6d"}
            onBlur={(e) => e.target.style.border = "1px solid #ddd"}
          />
        </div>

        <button
          onClick={handleSignup}
          style={{
            width: "100%",
            padding: "10px",
            background: "#ff4d6d",
            color: "white",
            border: "none",
            borderRadius: "8px",
            marginTop: "10px",
            cursor: "pointer"
          }}
        >
          Create Account
        </button>

        {/* SIGN IN LINK */}
        <p style={{ marginTop: "15px", fontSize: "14px", textAlign: "center" }}>
          Already have an account?{" "}
          <Link
            to="/signin"
            style={{
              color: "#ff4d6d",
              fontWeight: "bold",
              textDecoration: "none"
            }}
          >
            Sign In
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Signup