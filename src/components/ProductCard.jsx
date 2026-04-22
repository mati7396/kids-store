import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

function ProductCard({ id, name, price, image }) {
  const { addToCart } = useContext(CartContext)
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/product/${id}`)}
      style={{
        width: "220px",
        background: "white",
        borderRadius: "15px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        padding: "15px",
        textAlign: "center",
        cursor: "pointer"
      }}
    >
      <img
        src={image}
        alt={name}
        style={{
          width: "100%",
          height: "160px",
          objectFit: "cover",
          borderRadius: "10px"
        }}
      />

      <h3 style={{ margin: "10px 0" }}>{name}</h3>

      <p style={{ color: "#555" }}>ETB {price}</p>

      <button
        onClick={(e) => {
          e.stopPropagation()
          navigate(`/product/${id}`)
        }}
        style={{
          marginTop: "10px",
          width: "100%",
          padding: "10px",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        View Details 👀
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation()
          addToCart({ id, name, price, image })
        }}
        style={{
          marginTop: "10px",
          width: "100%",
          padding: "10px",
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
  )
}

export default ProductCard