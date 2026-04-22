import { useNavigate } from 'react-router-dom'

import boysImg from '../assets/boys.jpg'
import girlsImg from '../assets/girls.jpg'
import toysImg from '../assets/toys.jpg'
import heroImg from '../assets/hero-banner.jpg'

function Home() {
  const navigate = useNavigate()

  const categories = [
    { key: "boys", title: "👦 Boys", image: boysImg },
    { key: "girls", title: "👧 Girls", image: girlsImg },
    { key: "toys", title: "🧸 Toys", image: toysImg },
  ]

  return (
    <div className="page">

      {/* HERO SECTION */}
      <div
        style={{
          position: "relative",
          height: "400px",
          borderRadius: "20px",
          overflow: "hidden",
          marginBottom: "30px",

          backgroundImage: `url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.45)"
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            color: "white",
            textAlign: "center",
            top: "50%",
            transform: "translateY(-50%)"
          }}
        >
          <h1 style={{ fontSize: "42px" }}>Kids Collection 👕</h1>
          <p style={{ fontSize: "18px" }}>
            Find the best clothes & toys for your kids
          </p>
        </div>
      </div>

      {/* CATEGORY CONTAINER */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "25px",
          maxWidth: "1000px",
          margin: "0 auto",
          width: "100%"   // ✅ FIXED (was 500%)
        }}
      >

        {categories.map((cat) => (
          <div
            key={cat.key}
            onClick={() => navigate(`/clothes/${cat.key}`)}  // ✅ FIXED: Changed to match expected route
            style={{
              position: "relative",
              height: "350px",  // balanced size
              borderRadius: "18px",
              cursor: "pointer",
              overflow: "hidden",
              boxShadow: "0 6px 18px rgba(0,0,0,0.2)",

              backgroundImage: `url(${cat.image})`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundSize: "cover"
            }}
          >

            {/* DARK OVERLAY */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "rgba(0,0,0,0.35)"
              }}
            />

            {/* TEXT */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                color: "white",
                textAlign: "center"
              }}
            >
              <h2 style={{ fontSize: "30px" }}>{cat.title}</h2>
              
            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Home