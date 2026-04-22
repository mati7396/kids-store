import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

// IMAGES
import bshirtsImg from '../assets/bshirts.jpeg'
import bshirtImg from '../assets/bshirt.jpeg'
import bhoodieImg from '../assets/bhoodie.jpeg'
import bhoodiImg from '../assets/bhoodi.jpeg'
import bjeanImg from '../assets/bjean.jpeg'
import bjeansImg from '../assets/bjeans.jpeg'

import gdressImg from '../assets/gdress.jpg'
import gdresImg from '../assets/gdres.jpeg'
import gskirtsImg from '../assets/gskirts.jpg'
import gskirtImg from '../assets/gskirt.jpeg'
import gshoesImg from '../assets/gshoes.jpg'
import gshoeImg from '../assets/gshoe.jpeg'

import tcarsImg from '../assets/tcars.jpg'
import tcarImg from '../assets/tcar.jpeg'
import ttedyImg from '../assets/ttedy.jpeg'
import tteddyImg from '../assets/tteddy.jpeg'
import tlegoImg from '../assets/tlego.jpg'
import tlegooImg from '../assets/tlegoo.jpeg'
import tteddiesImg from '../assets/tteddies.jpg'

function Clothes() {
  const { category } = useParams()
  const navigate = useNavigate()
  console.log("CATEGORY FROM URL:", category)

  const [activeSub, setActiveSub] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setActiveSub(null)
    window.scrollTo(0, 0)
  }, [category])

  const data = {
    boys: {
      "T-Shirts": {
        image: bshirtsImg, // ✅ FIXED
        items: [
          { id: "1", name: "Boy T-Shirt 1", price: "450", image: bshirtsImg },
          { id: "2", name: "Boy T-Shirt 2", price: "500", image: bshirtImg },
        ]
      },
      "Jeans": {
        image: bjeansImg, // ✅ FIXED
        items: [
          { id: "3", name: "Boy Jeans 1", price: "800", image: bjeansImg },
          { id: "4", name: "Boy Jeans 2", price: "850", image: bjeanImg },
        ]
      },
      "Hoodies": {
        image: bhoodieImg, // ✅ FIXED
        items: [
          { id: "5", name: "Boy Hoodie 1", price: "1000", image: bhoodieImg },
          { id: "6", name: "Boy Hoodie 2", price: "1100", image: bhoodiImg },
        ]
      },
    },

    girls: {
      "Dresses": {
        image: gdressImg, // ✅ FIXED
        items: [
          { id: "7", name: "Girl Dress 1", price: "700", image: gdressImg },
          { id: "8", name: "Girl Dress 2", price: "750", image: gdresImg },
        ]
      },
      "Skirts": {
        image: gskirtsImg, // ✅ FIXED
        items: [
          { id: "9", name: "Girl Skirt 1", price: "500", image: gskirtsImg },
          { id: "10", name: "Girl Skirt 2", price: "550", image: gskirtImg },
        ]
      },
      "Shoes": {
        image: gshoesImg, // ✅ FIXED
        items: [
          { id: "11", name: "Girl Shoes 1", price: "900", image: gshoesImg },
          { id: "12", name: "Girl Shoes 2", price: "950", image: gshoeImg },
        ]
      },
    },

    toys: {
      "Cars": {
        image: tcarsImg, // ✅ FIXED
        items: [
          { id: "13", name: "Toy Car 1", price: "300", image: tcarsImg },
          { id: "14", name: "Toy Car 2", price: "350", image: tcarImg },
        ]
      },
      "Teddies": {
        image: tteddiesImg, // ✅ FIXED
        items: [
          { id: "15", name: "Teddy Bear 1", price: "600", image: tteddyImg },
          { id: "16", name: "Teddy Bear 2", price: "650", image: ttedyImg },
        ]
      },
      "Lego": {
        image: tlegoImg, // ✅ FIXED
        items: [
          { id: "17", name: "Lego Set 1", price: "1200", image: tlegoImg },
          { id: "18", name: "Lego Set 2", price: "1300", image: tlegooImg },
        ]
      },
    }
  }

  const subCategories = data[category] || {}

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* SIDEBAR */}
      <div style={{
        width: menuOpen ? "220px" : "60px",
        background: "#111",
        color: "white",
        transition: "0.3s",
        paddingTop: "10px"
      }}>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            width: "100%",
            padding: "10px",
            background: "#ff4d6d",
            border: "none",
            color: "white"
          }}
        >
          ☰
        </button>

        <div
          onClick={() => navigate('/')}
          style={{ padding: "15px", cursor: "pointer", borderBottom: "1px solid #333" }}
        >
          🏠 {menuOpen && "Home"}
        </div>

       {Object.keys(data).map((cat) => (
  <div
    key={cat}
    onClick={() => {
      setActiveSub(null)   // ✅ VERY IMPORTANT FIX
      navigate(`/clothes/${cat}`)
    }}
    style={{
      padding: "15px",
      cursor: "pointer",
      borderBottom: "1px solid #333",
      background: category === cat ? "#222" : "transparent"
    }}
  >
    {menuOpen && cat}
  </div>
))}
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: "30px" }}>

        <h1 style={{ textAlign: "center" }}>
          {category?.toUpperCase()} COLLECTION
        </h1>

        {!activeSub && (
          <div style={{ display: "flex", gap: "15px", overflowX: "auto" }}>
            {Object.entries(subCategories).map(([sub, value]) => (
              <div
                key={sub}
                onClick={() => setActiveSub(sub)}
                style={{
                  minWidth: "200px",
                  height: "160px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  position: "relative",
                  backgroundImage: `url(${value.image})`, // ✅ FIXED
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              >
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(0,0,0,0.4)"
                }} />

                <h3 style={{
                  position: "absolute",
                  color: "white",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)"
                }}>
                  {sub}
                </h3>
              </div>
            ))}
          </div>
        )}

        {activeSub && (
          <div>

            <h2 style={{ textAlign: "center" }}>{activeSub}</h2>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, 250px)",
              gap: "15px",
              justifyContent: "center"
            }}>

              {subCategories[activeSub].items.map((item) => (
                <div key={item.id} style={{
                  background: "white",
                  borderRadius: "10px",
                  padding: "10px",
                  textAlign: "center"
                }}>
                  <img
                    src={item.image}
                    style={{
                      width: "100%",
                      height: "150px",
                      objectFit: "cover"
                    }}
                  />

                  <h4>{item.name}</h4>
                  <p>ETB {item.price}</p>

                  <button
                    onClick={() => navigate(`/product/${item.id}`)}
                    style={{
                      width: "100%",
                      padding: "8px",
                      background: "#333",
                      color: "white",
                      border: "none"
                    }}
                  >
                    View Details
                  </button>
                </div>
              ))}

            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default Clothes