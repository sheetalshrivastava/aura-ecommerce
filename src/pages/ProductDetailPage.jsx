import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import './ProductDetailPage.css'

const ProductDetailPage = () => {
  const { id } = useParams()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { addToCart } = useCart()
  const [selectedColor, setSelectedColor] = useState('black')
  const [selectedSize, setSelectedSize] = useState('M')
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')

  const productId = id || '1'
  const product = { id: productId, name: 'AZURE CROP TOP', price: 2500 }
  const inWishlist = isInWishlist(productId)

  const colors = [
    { name: 'black', hex: '#000000' },
    { name: 'purple', hex: '#8e44ad' },
    { name: 'lightblue', hex: '#add8e6' },
    { name: 'pink', hex: '#ff69b4' }
  ]
  const sizes = ['S', 'M', 'L', 'XL']

  return (
    <div className="product-detail-page">
      <div className="breadcrumbs">
        <Link to="/">HOME</Link> &gt; <Link to="/explore">CLOTHING</Link> &gt; AZURE CROP TOP
      </div>

      <div className="product-main">
        <div className="product-images">
          <div className="main-image">
            <div className="placeholder-image large"></div>
          </div>
          <div className="thumbnail-images">
            {[1, 2, 3, 4].map((thumb) => (
              <div key={thumb} className="thumbnail">
                <div className="placeholder-image small"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="product-details">
          <h1>AZURE CROP TOP</h1>
          <div className="product-meta">
            <span className="sku">SKU: ADR-{id || '001'}</span>
            <div className="rating">
              {'★'.repeat(5)}
            </div>
          </div>
          
          <div className="price">RS. 2500.00</div>

          <div className="product-options">
            <div className="option-group">
              <label>Color</label>
              <div className="color-selector">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`color-swatch ${selectedColor === color.name ? 'active' : ''}`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => setSelectedColor(color.name)}
                  ></button>
                ))}
              </div>
            </div>

            <div className="option-group">
              <label>Size</label>
              <div className="size-selector">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-group">
              <label>Quantity</label>
              <div className="quantity-selector">
                <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button type="button" onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
          </div>

          <div className="add-to-cart-row">
            <button
              type="button"
              className="add-to-cart-btn"
              onClick={() => addToCart({ id: productId, name: product.name, price: 2500 }, quantity)}
            >
              ADD TO CART
            </button>
            <button
              type="button"
              className={`wishlist-btn ${inWishlist ? 'in-wishlist' : ''}`}
              onClick={() => toggleWishlist(product)}
              aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              title={inWishlist ? 'Remove from wishlist' : 'ADD TO WISHLIST'}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="similar-products">
        <h2>Similar & Trending Products</h2>
        <div className="similar-grid">
          {[1, 2, 3, 4].map((item) => (
            <Link key={item} to={`/product/${item}`} className="similar-item">
              <div className="placeholder-image"></div>
            </Link>
          ))}
        </div>
      </div>

      <div className="product-tabs">
        <div className="tab-headers">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            DESCRIPTION
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            REVIEWS
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'shipping' ? 'active' : ''}`}
            onClick={() => setActiveTab('shipping')}
          >
            SHIPPING
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'description' && (
            <div className="description-content">
              <div className="detail-item">
                <strong>Material:</strong> 100% Cotton
              </div>
              <div className="detail-item">
                <strong>Fit:</strong> Regular Fit
              </div>
              <div className="detail-item">
                <strong>Wash Care:</strong> Machine Wash Cold
              </div>
              <div className="detail-item">
                <strong>Color:</strong> Available in multiple colors
              </div>
              <div className="detail-item">
                <strong>Style:</strong> Casual, Trendy
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="reviews-content">
              <p>No reviews yet. Be the first to review this product!</p>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="shipping-content">
              <p>Free shipping for orders above 5000LKR</p>
              <p>Standard delivery: 3-5 business days</p>
              <p>Express delivery: 1-2 business days (additional charges apply)</p>
            </div>
          )}
        </div>
      </div>

      <div className="you-might-like">
        <h2>You Might Also Like</h2>
        <div className="similar-grid">
          {[1, 2, 3].map((item) => (
            <Link key={item} to={`/product/${item}`} className="similar-item">
              <div className="placeholder-image"></div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage