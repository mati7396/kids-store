import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import bshirtsImg from '../assets/bshirts.jpeg'
import bshirtImg from '../assets/bshirt.jpeg'
import bjeansImg from '../assets/bjeans.jpeg'
import bjeanImg from '../assets/bjean.jpeg'
import bhoodieImg from '../assets/bhoodie.jpeg'
import bhoodiImg from '../assets/bhoodi.jpeg'

import gdressImg from '../assets/gdress.jpg'
import gdresImg from '../assets/gdres.jpeg'
import gskirtsImg from '../assets/gskirts.jpg'
import gskirtImg from '../assets/gskirt.jpeg'
import gshoesImg from '../assets/gshoes.jpg'
import gshoeImg from '../assets/gshoe.jpeg'

import toysImg from '../assets/toys.jpg'
import tcarsImg from '../assets/tcars.jpg'
import tcarImg from '../assets/tcar.jpeg'
import tlegoImg from '../assets/tlego.jpg'
import tteddiesImg from '../assets/tteddies.jpg'
import tteddyImg from '../assets/tteddy.jpeg'
import ttedyImg from '../assets/ttedy.jpeg'
import tlegooImg from '../assets/tlegoo.jpeg'

function Products() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const products = [
    { id: "1", name: "Boy T-Shirt", price: 450, image: bshirtsImg },
    { id: "2", name: "Boy T-Shirt", price: 450, image: bshirtImg },
    { id: "3", name: "Boy Jeans", price: 800, image: bjeansImg },
    { id: "4", name: "Boy Jeans", price: 800, image: bjeanImg },
    { id: "5", name: "Boy Hoodie", price: 1000, image: bhoodieImg },
    { id: "6", name: "Boy Hoodie", price: 1000, image: bhoodiImg },
    { id: "7", name: "Girl Dress", price: 700, image: gdressImg },
    { id: "8", name: "Girl Dress", price: 700, image: gdresImg },
    { id: "9", name: "Girl Skirt", price: 500, image: gskirtsImg },
    { id: "10", name: "Girl Skirt", price: 500, image: gskirtImg },
    { id: "11", name: "Girl Shoes", price: 900, image: gshoesImg },
    { id: "12", name: "Girl Shoes", price: 900, image: gshoeImg },
    { id: "13", name: "Toy Car", price: 300, image: tcarsImg },
    { id: "14", name: "Toy Car", price: 300, image: tcarImg },
    { id: "15", name: "Teddy Bear", price: 600, image: tteddyImg },
    { id: "16", name: "Teddy Bear", price: 600, image: ttedyImg },
    { id: "17", name: "Lego", price: 600, image: tlegoImg },
    { id: "18", name: "Lego", price: 600, image: tlegooImg }
  ]

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{ padding: "30px" }}>

      {/* TITLE */}
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        🛍️ All Products
      </h1>

      {/* SEARCH */}
      <div style={{ textAlign: "center", marginBottom: "25px" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "60%",
            maxWidth: "400px",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ddd"
          }}
        />
      </div>

      {/* PRODUCTS GRID */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px"
      }}>

        {filtered.map((product) => (
          <div
            key={product.id}
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "15px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              textAlign: "center"
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />

            <h3>{product.name}</h3>
            <p style={{ color: "#555" }}>ETB {product.price}</p>

            {/* VIEW DETAILS */}
            <button
              onClick={() => navigate(`/product/${product.id}`)}
              style={{
                marginTop: "10px",
                width: "100%",
                padding: "10px",
                background: "#555",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              View Details 👀
            </button>

          </div>
        ))}

      </div>
    </div>
  )
}

export default Products