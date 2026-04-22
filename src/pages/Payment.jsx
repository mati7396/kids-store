import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

function Payment() {
  const navigate = useNavigate()
  const { clearCart } = useContext(CartContext)
  const { isAuthenticated, isLoading } = useAuth()
  const [paymentMethod, setPaymentMethod] = useState('Telebirr')
  const [payerName, setPayerName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('+251 9')

  // CHECK AUTHENTICATION ON COMPONENT MOUNT
  useEffect(() => {
    if (!isLoading && !isAuthenticated()) {
      navigate('/signin')
    }
  }, [isAuthenticated, isLoading, navigate])

  // SHOW LOADING WHILE CHECKING AUTH
  if (isLoading) {
    return (
      <div style={{ padding: '30px', textAlign: 'center' }}>
        <p>Loading...</p>
      </div>
    )
  }

  // DON'T RENDER IF NOT AUTHENTICATED
  if (!isAuthenticated()) {
    return null
  }

  const getPrefix = (method) => (method === 'Telebirr' ? '+251 9' : '+251 7')

  const handlePaymentMethodChange = (method) => {
    const prefix = getPrefix(method)
    setPaymentMethod(method)
    setPhoneNumber((current) => {
      const numberPart = current.replace(/^\+251\s*[97]\s*/, '').replace(/\s/g, '')
      return prefix + (numberPart ? ' ' + numberPart.match(/.{1,3}/g).join(' ') : '')
    })
  }

  const handlePhoneNumberChange = (e) => {
    const value = e.target.value
    const prefix = getPrefix(paymentMethod)
    if (!value.startsWith(prefix)) {
      setPhoneNumber(prefix)
      return
    }
    const numberPart = value.slice(prefix.length).replace(/\D/g, '').slice(0, 9)
    const formatted = numberPart.match(/.{1,3}/g)?.join(' ') || ''
    setPhoneNumber(prefix + (formatted ? ' ' + formatted : ''))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    clearCart()
    alert('Payment completed successfully! Thank you for your order.')
    navigate('/')
  }

  return (
    <div style={{ padding: '30px', minHeight: '80vh' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Payment</h1>
      <div style={{ maxWidth: '540px', margin: '0 auto', background: '#fff', padding: '30px', borderRadius: '18px', boxShadow: '0 12px 30px rgba(0,0,0,0.08)' }}>
        <p style={{ marginBottom: '20px', color: '#555' }}>
          Enter your payment details below to complete your checkout.
        </p>
        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
            Payment method
          </label>
          <select
            value={paymentMethod}
            onChange={(e) => handlePaymentMethodChange(e.target.value)}
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', marginBottom: '18px' }}
          >
            <option value="Telebirr">Telebirr</option>
            <option value="M-Pesa">M-Pesa</option>
          </select>

          <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
            Payer name
          </label>
          <textarea
            value={payerName}
            onChange={(e) => setPayerName(e.target.value)}
            required
            placeholder="Enter the payer's name"
            rows="3"
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', marginBottom: '18px', resize: 'vertical' }}
          />

          <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
            Phone number
          </label>
          <input
            type="text"
            value={phoneNumber}
            onChange={handlePhoneNumberChange}
            required
            placeholder={`${getPrefix(paymentMethod)} XXX XXX XXX`}
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', marginBottom: '18px' }}
          />

          <button
            type="submit"
            style={{
              marginTop: '24px',
              width: '100%',
              padding: '14px',
              background: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '600'
            }}
          >
            Pay Now
          </button>

          <button
            type="button"
            onClick={() => navigate('/cart')}
            style={{
              marginTop: '12px',
              width: '100%',
              padding: '12px',
              background: '#f5f5f5',
              color: '#333',
              border: '1px solid #ddd',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '15px'
            }}
          >
            Back to Cart
          </button>
        </form>
      </div>
    </div>
  )
}

export default Payment
