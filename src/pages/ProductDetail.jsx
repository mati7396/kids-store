import { useParams, useNavigate } from 'react-router-dom'
import { useContext, useState } from 'react'
import { CartContext } from '../context/CartContext'

// BOYS
import bshirtsImg from '../assets/bshirts.jpeg'
import bshirtImg from '../assets/bshirt.jpeg'
import bjeansImg from '../assets/bjeans.jpeg'
import bjeanImg from '../assets/bjean.jpeg'
import bhoodieImg from '../assets/bhoodie.jpeg'
import bhoodiImg from '../assets/bhoodi.jpeg'

import gdressImg from '../assets/gdres.jpeg'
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

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useContext(CartContext)

  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')

  // ✅ SAME DATA AS Clothes.jsx
  const products = [
    { id: "1", name: "Boy T-Shirt 1", price: 450, image: bshirtsImg, sizes: ["S", "M", "L", "XL"], colors: ["Red", "Blue", "Green", "Black"] },
    { id: "2", name: "Boy T-Shirt 2", price: 500, image: bshirtImg, sizes: ["S", "M", "L", "XL"], colors: ["Red", "Blue", "Green", "Black"] },

    { id: "3", name: "Boy Jeans 1", price: 800, image: bjeansImg, sizes: ["S", "M", "L", "XL"], colors: ["Blue", "Black", "Gray"] },
    { id: "4", name: "Boy Jeans 2", price: 850, image: bjeanImg, sizes: ["S", "M", "L", "XL"], colors: ["Blue", "Black", "Gray"] },

    { id: "5", name: "Boy Hoodie 1", price: 1000, image: bhoodiImg, sizes: ["S", "M", "L", "XL"], colors: ["Red", "Blue", "Green", "Black"] },
    { id: "6", name: "Boy Hoodie 2", price: 1100, image: bhoodieImg, sizes: ["S", "M", "L", "XL"], colors: ["Red", "Blue", "Green", "Black"] },

    { id: "7", name: "Girl Dress 1", price: 700, image: gdressImg, sizes: ["S", "M", "L", "XL"], colors: ["Pink", "Purple", "Yellow", "White"] },
    { id: "8", name: "Girl Dress 2", price: 750, image: gdresImg, sizes: ["S", "M", "L", "XL"], colors: ["Pink", "Purple", "Yellow", "White"] },

    { id: "9", name: "Girl Skirt 1", price: 500, image: gskirtsImg, sizes: ["S", "M", "L", "XL"], colors: ["Pink", "Purple", "Blue", "Black"] },
    { id: "10", name: "Girl Skirt 2", price: 550, image: gskirtImg, sizes: ["S", "M", "L", "XL"], colors: ["Pink", "Purple", "Blue", "Black"] },

    { id: "11", name: "Girl Shoes 1", price: 900, image: gshoesImg, sizes: ["6", "7", "8", "9", "10"], colors: ["Pink", "White", "Black"] },
    { id: "12", name: "Girl Shoes 2", price: 950, image: gshoeImg, sizes: ["6", "7", "8", "9", "10"], colors: ["Pink", "White", "Black"] },

    { id: "13", name: "Toy Car 1", price: 300, image: tcarsImg, sizes: ["One Size"], colors: ["Red", "Blue", "Yellow"] },
    { id: "14", name: "Toy Car 2", price: 350, image: tcarImg, sizes: ["One Size"], colors: ["Red", "Blue", "Yellow"] },

    { id: "15", name: "Teddy Bear 1", price: 600, image: tteddyImg, sizes: ["One Size"], colors: ["Brown", "White", "Pink"] },
    { id: "16", name: "Teddy Bear 2", price: 650, image: ttedyImg, sizes: ["One Size"], colors: ["Brown", "White", "Pink"] },

    { id: "17", name: "Lego Set 1", price: 1200, image: tlegoImg, sizes: ["One Size"], colors: ["Multicolor"] },
    { id: "18", name: "Lego Set 2", price: 1300, image: tlegoImg, sizes: ["One Size"], colors: ["Multicolor"] },
  ]

  const product = products.find(p => p.id === id)

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Product not found</h2>
  }

  return (
    <div style={{ padding: "30px" }}>

      {/* BACK */}
      <button onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div style={{
        display: "flex",
        gap: "30px",
        flexWrap: "wrap",
        marginTop: "20px"
      }}>

        {/* IMAGE */}
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "300px",
            borderRadius: "15px"
          }}
        />

        {/* DETAILS */}
        <div>
          <h1>{product.name}</h1>

          <p style={{ fontSize: "18px", color: "#ff4d6d" }}>
            ETB {product.price}
          </p>

          {/* SIZE SELECTION */}
          <div style={{ marginTop: "20px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>Size:</label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "5px",
                border: "1px solid #ccc",
                width: "100%"
              }}
            >
              <option value="">Select Size</option>
              {product.sizes.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>

          {/* COLOR SELECTION */}
          <div style={{ marginTop: "20px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>Color:</label>
            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "5px",
                border: "1px solid #ccc",
                width: "100%"
              }}
            >
              <option value="">Select Color</option>
              {product.colors.map(color => (
                <option key={color} value={color}>{color}</option>
              ))}
            </select>
          </div>

          {/* ADD TO CART */}
          <button
            onClick={() => {
              if (!selectedSize || !selectedColor) {
                alert('Please select size and color')
                return
              }
              addToCart({ ...product, selectedSize, selectedColor })
              navigate('/cart')
            }}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              background: "#ff4d6d",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Add to Cart 🛒
          </button>

        </div>

      </div>

    </div>
  )
}

export default ProductDetail