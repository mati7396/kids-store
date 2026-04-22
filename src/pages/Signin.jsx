import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Signin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()
  const { login } = useAuth()

  const handleLogin = () => {
    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }

    // CHECK IF USER EXISTS IN LOCALSTORAGE
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      if (userData.email === email && (!userData.password || userData.password === password)) {
        login(userData)
        navigate('/')
        return
      }
    }

    setError("Invalid email or password")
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
        textAlign: "left"   // ✅ changed from center to left
      }}>

        <h2 style={{ textAlign: "center" }}>Sign In</h2>

        {/* ERROR MESSAGE */}
        {error && (
          <p style={{ color: "red", fontSize: "14px", textAlign: "center" }}>
            {error}
          </p>
        )}

        {/* EMAIL */}
        <div style={{ marginBottom: "12px" }}>
          <label>Email</label>
          <input
            style={{ width: "100%", padding: "10px", marginTop: "5px" }}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* PASSWORD */}
        <div style={{ marginBottom: "12px" }}>
          <label>Password</label>
          <input
            type="password"
            style={{ width: "100%", padding: "10px", marginTop: "5px" }}
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={handleLogin}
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
          Sign In
        </button>

        {/* SIGN UP LINK */}
        <p style={{ marginTop: "15px", fontSize: "14px", textAlign: "center" }}>
          Don’t have an account?{" "}
          <Link
            to="/signup"
            style={{
              color: "#ff4d6d",
              fontWeight: "bold",
              textDecoration: "none"
            }}
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Signin