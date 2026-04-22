function Contact() {
  return (
    <div style={{ padding: "30px", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Contact Us 📞</h1>

      {/* CONTACT INFORMATION */}
      <div style={{ marginBottom: "40px" }}>
        <h2>Get in Touch</h2>
        <p><strong>Phone:</strong> +251 911 123 456</p>
        <p><strong>Email:</strong> info@kidsstore.et</p>
        <p><strong>Business Hours:</strong> Mon-Fri 9AM-6PM, Sat 10AM-4PM, Sun Closed</p>
      </div>

      {/* LOCATIONS */}
      <div>
        <h2>Our Locations</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* LOCATION 1 */}
          <div style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            background: "#f9f9f9"
          }}>
            <h3>Addis Ababa Main Store</h3>
            <p><strong>Address:</strong> Bole Road, Addis Ababa, Ethiopia</p>
            <p><strong>Phone:</strong> +251 911 123 456</p>
            <p><strong>Hours:</strong> Mon-Fri 9AM-6PM, Sat 10AM-4PM</p>
          </div>

          {/* LOCATION 2 */}
          <div style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            background: "#f9f9f9"
          }}>
            <h3>Dire Dawa Branch</h3>
            <p><strong>Address:</strong> Kebele 05, Dire Dawa, Ethiopia</p>
            <p><strong>Phone:</strong> +251 911 654 321</p>
            <p><strong>Hours:</strong> Mon-Fri 9AM-6PM, Sat 10AM-4PM</p>
          </div>

          {/* LOCATION 3 */}
          <div style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            background: "#f9f9f9"
          }}>
            <h3>Hawassa Outlet</h3>
            <p><strong>Address:</strong> Hawassa City Center, Hawassa, Ethiopia</p>
            <p><strong>Phone:</strong> +251 911 789 012</p>
            <p><strong>Hours:</strong> Mon-Fri 9AM-6PM, Sat 10AM-4PM</p>
          </div>
        </div>
      </div>

      {/* CONTACT FORM */}
      <div style={{ marginTop: "40px" }}>
        <h2>Send us a Message</h2>
        <form style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <input type="text" placeholder="Your Name" style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} />
          <input type="email" placeholder="Your Email" style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} />
          <textarea placeholder="Your Message" rows="5" style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}></textarea>
          <button type="submit" style={{
            padding: "10px",
            background: "#ff4d6d",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}>Send Message</button>
        </form>
      </div>
    </div>
  )
}

export default Contact