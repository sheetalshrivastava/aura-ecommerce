import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import './WishlistPage.css'

const WishlistPage = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-empty">
        <h2>Your Wishlist is Empty 💔</h2>
        <p>Add items you love to your wishlist</p>
      </div>
    )
  }

  return (
    <div className="wishlist-page">
      <h2 className="wishlist-title">My Wishlist</h2>

      <div className="wishlist-grid">
        {wishlistItems.map((item) => (
          <div key={item.id} className="wishlist-card">
            <div className="wishlist-image">
              <div className="image-placeholder"></div>
            </div>

            <div className="wishlist-info">
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>

              <div className="wishlist-actions">
                <button
                  className="add-cart-btn"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>

                <button
                  className="remove-btn"
                  onClick={() => removeFromWishlist(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WishlistPage
