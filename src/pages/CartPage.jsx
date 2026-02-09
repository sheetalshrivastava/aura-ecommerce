import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './CartPage.css'

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart()

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>MY CART</h1>
        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <Link to="/explore" className="explore-btn">EXPLORE NOW</Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-card">
                  <div className="cart-image">
                    <div className="placeholder-image"></div>
                  </div>
                  <div className="cart-info">
                    <h3>{item.name || `Product ${item.id}`}</h3>
                    <p className="cart-price">RS. {(parseFloat(item.price || 0) * item.quantity).toFixed(2)}</p>
                    <div className="cart-quantity">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button
                      className="remove-cart-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <h3>Order Summary</h3>
              <p className="cart-total">Total: RS. {cartTotal.toFixed(2)}</p>
              <Link to="/explore" className="continue-shopping">Continue Shopping</Link>
              <button className="checkout-btn">CHECKOUT</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default CartPage
