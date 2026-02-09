

import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import products from '../data/product'
import './ExplorePage.css'

const categories = [
  'BEST SELLERS',
  'STREET WEAR',
  'CONCERT OUTFITS',
  'HOLIDAY OUTFITS',
  'FORMAL',
  'WEDDING DRESSES'
]

const ExplorePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('DRESSES')

  const { addToCart } = useCart()
  const { addToWishlist, isInWishlist } = useWishlist()

  const filteredProducts = products.filter(
    (item) => item.category === selectedCategory
  )

  return (
    <div className="explore-layout">

      {/* LEFT SIDEBAR */}
      <aside className="explore-sidebar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? 'active' : ''}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </aside>

   
      <section className="explore-content">
        <h2>{selectedCategory}</h2>

        <div className="product-grid">
          {filteredProducts.map((item) => (
            <div className="product-card" key={item.id}>

              <div className="product-image">
                <img src={item.image} alt={item.name} />

                <button
                  className="cart-quick-btn"
                  onClick={() => addToCart(item)}
                >
                  🛒
                </button>

                <button
                  className={`wishlist-quick-btn ${
                    isInWishlist(item.id) ? 'active' : ''
                  }`}
                  onClick={() => addToWishlist(item)}
                >
                  ♥
                </button>

                <button className="quick-view-btn">
                  QUICK VIEW
                </button>
              </div>

              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ExplorePage
