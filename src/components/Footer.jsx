function Footer() {
  return (
    <footer
      style={{
        marginTop: "60px",
        padding: "50px 20px",
        background: "#111",
        color: "white"
      }}
    >
      {/* CONTAINER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          gap: "30px"
        }}
      >

        {/* BRAND */}
        <div>
          <h2 style={{ color: "#ff4d6d" }}>Kiddo Store</h2>
          <p style={{ color: "#ccc", maxWidth: "200px" }}>
            Kids fashion, toys and accessories store. Quality products for your children.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3>Quick Links</h3>
          <ul style={{ listStyle: "none", padding: 0, color: "#ccc" }}>
            <li>Home</li>
            <li>Products</li>
            <li>Cart</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3>Contact</h3>
          <ul style={{ listStyle: "none", padding: 0, color: "#ccc" }}>
            <li>📞 +251 912 345 678</li>
            <li>📧 support@kiddostore.com</li>
            <li>📍 Addis Ababa, Ethiopia</li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h3>Follow Us</h3>
          <ul style={{ listStyle: "none", padding: 0, color: "#ccc" }}>
            <li>📘 Facebook</li>
            <li>📸 Instagram</li>
            <li>🐦 Twitter</li>
            <li>▶ YouTube</li>
          </ul>
        </div>

      </div>

      {/* DIVIDER */}
      <div
        style={{
          height: "1px",
          background: "#333",
          margin: "30px 0"
        }}
      />

      {/* BOTTOM */}
      <p style={{ textAlign: "center", color: "#aaa", fontSize: "14px" }}>
        © {new Date().getFullYear()} Kiddo Store. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer