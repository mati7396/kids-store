function About() {
  return (
    <div style={{ padding: "40px" }}>

      <h1 style={{ textAlign: "center" }}>
        About Kiddo Store 🧸
      </h1>

      <p style={{
        textAlign: "center",
        maxWidth: "600px",
        margin: "20px auto",
        color: "#555"
      }}>
        Welcome to Kiddo Store — we sell kids clothing, shoes, and toys
        at affordable prices with high quality.
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        marginTop: "30px"
      }}>

        <div style={cardStyle}>
          <h2>Our Story</h2>
          <p>We started to make kids fashion affordable and fun.</p>
        </div>

        <div style={cardStyle}>
          <h2>Mission</h2>
          <p>Provide safe, stylish and affordable kids products.</p>
        </div>

        <div style={cardStyle}>
          <h2>Why Us</h2>
          <p>✔ Cheap prices<br />✔ Fast delivery<br />✔ Quality products</p>
        </div>

      </div>

    </div>
  )
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
}

export default About