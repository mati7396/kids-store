import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext)
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  return (
    <div style={{
      padding: "30px",
      minHeight: "80vh"
    }}>
      
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Your Cart 🛒
      </h1>

      {/* EMPTY CART STATE */}
      {cart.length === 0 ? (
        <div style={{ textAlign: "center" }}>
          <p>Your cart is empty 😢</p>

          <button
            onClick={() => navigate('/products')}
            style={{
              marginTop: "10px",
              padding: "10px 15px",
              background: "#ff4d6d",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Go Shopping
          </button>
        </div>
      ) : (
        <>
          {/* CLEAR CART */}
          <div style={{ textAlign: "center", marginBottom: "20px", display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
            <button
              onClick={clearCart}
              style={{
                padding: "10px 15px",
                background: "#333",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Clear Cart
            </button>
            <button
              onClick={() => navigate('/products')}
              style={{
                padding: "10px 15px",
                background: "#ff4d6d",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Continue Shopping
            </button>
          </div>

          {/* CART LAYOUT */}
          <div style={{
            display: "flex",
            gap: "40px",
            alignItems: "flex-start"
          }}>
            {/* CART ITEMS - VERTICAL LIST */}
            <div style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: "20px"
            }}>
              {cart.map((item, index) => (
                <div
                  key={index}
                  style={{
                    background: "white",
                    borderRadius: "15px",
                    padding: "10px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    width: "100%",
                    maxWidth: "620px",
                    margin: "0 auto"
                  }}
                >
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <div style={{ display: "grid", gap: "8px", textAlign: "center" }}>
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: "150px",
                          height: "150px",
                          objectFit: "cover",
                          borderRadius: "10px"
                        }}
                      />
                      {item.selectedSize && (
                        <span style={{ fontSize: "12px", color: "#555" }}>
                          Size: {item.selectedSize}
                        </span>
                      )}
                      {item.selectedColor && (
                        <span style={{ fontSize: "12px", color: "#555" }}>
                          Color: {item.selectedColor}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 style={{ margin: "0 0 10px 0" }}>
                        {item.name}
                      </h3>

                      <p style={{ color: "#555", margin: "5px 0" }}>
                        {item.price} ETB each
                      </p>

                      {item.selectedSize && (
                        <p style={{ color: "#555", margin: "5px 0" }}>
                          Size: {item.selectedSize}
                        </p>
                      )}

                      <p style={{ color: "#555", margin: "5px 0" }}>
                        Quantity: {item.quantity || 1}
                      </p>

                      <p style={{ color: "#ff4d6d", fontWeight: "bold", margin: "5px 0" }}>
                        Total: {(item.price * (item.quantity || 1))} ETB
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      padding: "8px 12px",
                      background: "#ff4d6d",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer"
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* CHECKOUT SUMMARY - RIGHT SIDE */}
            <div style={{
              width: "300px",
              padding: "20px",
              background: "#f9f9f9",
              borderRadius: "15px",
              position: "sticky",
              top: "20px"
            }}>
              <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Order Summary</h2>

              {(() => {
                const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0)
                const vat = subtotal * 0.15
                const total = subtotal + vat

                return (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <span>Subtotal:</span>
                      <span>{subtotal.toFixed(2)} ETB</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <span>VAT (15%):</span>
                      <span>{vat.toFixed(2)} ETB</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "18px", marginBottom: "20px" }}>
                      <span>Total:</span>
                      <span>{total.toFixed(2)} ETB</span>
                    </div>

                    <button
                      onClick={() => {
                        if (!isAuthenticated()) {
                          navigate('/signin')
                          return
                        }
                        navigate('/payment')
                      }}
                      style={{
                        width: "100%",
                        padding: "15px",
                        background: "#28a745",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontSize: "16px"
                      }}
                    >
                      Proceed to Payment 💳
                    </button>
                  </>
                )
              })()}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart