import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Auth() {
  const [isLogin, setIsLogin] = useState(true)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const handleSubmit = () => {
    localStorage.setItem('user', JSON.stringify({ email }))
    navigate('/')
  }

  return (
    <div className="page" style={{ display: "flex", justifyContent: "center" }}>
      <div className="card" style={{ width: "350px", textAlign: "center" }}>

        {/* Tabs */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
          <button
            onClick={() => setIsLogin(true)}
            style={{ flex: 1, padding: "10px", background: isLogin ? "#ff4d6d" : "#eee", color: isLogin ? "white" : "black" }}
          >
            Sign In
          </button>

          <button
            onClick={() => setIsLogin(false)}
            style={{ flex: 1, padding: "10px", background: !isLogin ? "#ff4d6d" : "#eee", color: !isLogin ? "white" : "black" }}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <h2>{isLogin ? "Welcome Back 👋" : "Create Account ✨"}</h2>

        <input
          placeholder="Email"
          style={{ width: "100%", margin: "10px 0", padding: "10px" }}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          style={{ width: "100%", margin: "10px 0", padding: "10px" }}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "10px",
            background: "#ff4d6d",
            color: "white",
            border: "none",
            marginTop: "10px"
          }}
        >
          {isLogin ? "Sign In" : "Sign Up"}
        </button>

      </div>
    </div>
  )
}

export default Auth