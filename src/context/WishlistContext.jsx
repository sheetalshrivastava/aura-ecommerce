import { createContext, useContext, useState } from 'react'

const WishlistContext = createContext()

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([])

  // Add to wishlist
  const addToWishlist = (product) => {
    setWishlistItems((prev) => {
      const alreadyExists = prev.find(item => item.id === product.id)
      if (alreadyExists) return prev
      return [...prev, product]
    })
  }

  //  Remove from wishlist
  const removeFromWishlist = (id) => {
    setWishlistItems((prev) =>
      prev.filter(item => item.id !== id)
    )
  }

  //  Check product already in wishlist
  const isInWishlist = (id) => {
    return wishlistItems.some(item => item.id === id)
  }

  const wishlistCount = wishlistItems.length

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        wishlistCount
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

// custom hook
export const useWishlist = () => {
  return useContext(WishlistContext)
}
