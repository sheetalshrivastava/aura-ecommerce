import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import './ExplorePage.css'

const ExplorePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('NEW ARRIVALS')
  const { addToCart } = useCart()
  const { addToWishlist, isInWishlist } = useWishlist()

  const categories = ['NEW ARRIVALS', 'TOPS', 'DRESSES', 'OUTERWEAR', 'BOTTOMS', 'ACCESSORIES', 'SALE']
  const categoryColors = {
    'NEW ARRIVALS': '#ff6b9d',
    'TOPS': '#e91e63',
    'DRESSES': '#9c27b0',
    'OUTERWEAR': '#673ab7',
    'BOTTOMS': '#ff8fab',
    'ACCESSORIES': '#ad1457',
    'SALE': '#c2185b'
  }

  const filters = ['SALE', 'NEW ARRIVALS', "WOMEN'S", "MEN'S", 'KIDS']

  return (
    <div className="explore-page">
      <div className="explore-header">
        <div className="search-bar-container">
          <input type="text" placeholder="Search products..." className="search-input" />
          <button type="button" className="view-more-btn">VIEW MORE</button>
        </div>
        
        <div className="filter-pills">
          {filters.map((filter) => (
            <button key={filter} type="button" className="filter-pill">{filter}</button>
          ))}
        </div>
      </div>

      <div className="category-filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            style={{ backgroundColor: categoryColors[category] }}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((product) => (
          <div key={product} className="product-card">
            <div className="product-link">
              <div className="product-image">
                <Link to={`/product/${product}`} className="product-image-link">
                  <div className="placeholder-image"></div>
                </Link>
                <button
                  type="button"
                  className="cart-quick-btn"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    addToCart({ id: product, name: `Product ${product}`, price: 2500 + product * 100 })
                  }}
                  aria-label="Add to cart"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                </button>
                <button
                  type="button"
                  className={`wishlist-quick-btn ${isInWishlist(product) ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    addToWishlist({ id: product, name: `Product ${product}`, price: 2500 + product * 100 })
                  }}
                  aria-label="Add to wishlist"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={isInWishlist(product) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </button>
                <Link to={`/product/${product}`} className="quick-view-btn">QUICK VIEW</Link>
              </div>
              <Link to={`/product/${product}`} className="product-info">
                <h4>Product {product}</h4>
                <p className="product-price">RS. {2500 + product * 100}.00</p>
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button type="button" className="page-btn">«</button>
        <button type="button" className="page-btn active">1</button>
        <button type="button" className="page-btn">2</button>
        <button type="button" className="page-btn">»</button>
      </div>
    </div>
  )
}

export default ExplorePage




