

import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./HomePage.css";


import heroImg from "../assets/hero-model.png";


import wrap from "../assets/Rectangle 26.png";
import formal from "../assets/Rectangle 28.png";
import holiday from "../assets/image 2.png";
import party from "../assets/image 5.png";
import tank from "../assets/image 6.png";
import casual from "../assets/image 3.png";

import bridal1 from "../assets/image 10.jpg";
import bridal2 from "../assets/image 9.jpg";
import bridal3 from "../assets/image 7.jpg";


import deal1 from "../assets/Mask group.png";
import deal2 from "../assets/image-removebg-preview (4) 1.png";
import deal3 from "../assets/baby-blue-see-through-you-ribbed-crop-cardigan-removebg-preview 1.png";

const STYLE_CATEGORIES = [
  { id: 1, name: "Wrap Dresses", image: wrap, size: "large" },
  { id: 2, name: "Formal Dresses", image: formal, size: "medium" },
  { id: 3, name: "Holiday Dresses", image: holiday, size: "medium" },
  { id: 4, name: "Party Dresses", image: party, size: "small" },
  { id: 5, name: "Tank Top Dresses", image: tank, size: "small" },
  { id: 6, name: "Casual Dresses", image: casual, size: "large" }
];

const bridalImages = [bridal1, bridal2, bridal3];

const HomePage = () => {
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex(index === 0 ? bridalImages.length - 1 : index - 1);
  };

  const nextSlide = () => {
    setIndex(index === bridalImages.length - 1 ? 0 : index + 1);
  };

  return (
    <div className="home-page">

      {/* HERO */}
      <section className="hero-banner">
        <div className="hero-circle">
          <h1>AURA</h1>
          <h2>CLOTHING</h2>
          <Link to="/explore" className="hero-btn">EXPLORE</Link>
        </div>
        <img src={heroImg} className="hero-model" />
      </section>

      {/* STYLE */}
      <section className="style-section">
        <h2 className="section-title">Style Perfected</h2>
        <p className="section-tagline">
          Unleash your inner fashionista with our curated collections
        </p>

        <div className="style-grid">
          {STYLE_CATEGORIES.map(item => (
            <div key={item.id} className={`style-card ${item.size}`}>
              <img src={item.image} alt={item.name} />
              <span className="style-label">{item.name}</span>

              <button onClick={() => addToCart(item)} className="cart-btn">🛒</button>
              <button
                onClick={() => addToWishlist(item)}
                className={`wish-btn ${isInWishlist(item.id) ? "active" : ""}`}
              >
                ❤️
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* BRIDAL BLISS */}
      <section className="bridal-section">
        <h2>Bridal Bliss</h2>
        <p>Discover the dress that will make your special day unforgettable.</p>

        <div className="bridal-slider">
          <button className="arrow" onClick={prevSlide}>◀</button>

          <img
            src={bridalImages[index]}
            className="bridal-main-img"
            alt="Bridal"
          />

          <button className="arrow" onClick={nextSlide}>▶</button>
        </div>

        <Link to="/explore" className="explore-btn">
          EXPLORE DRESSES
        </Link>
      </section>

      {/* EXCLUSIVE DEALS */}
      <section className="exclusive-section">
        <h2>Exclusive Deals</h2>

        <div className="deal-grid">
          <div className="deal-card pink">
            <img src={deal1} />
            <h3>NEW USER SIGN IN BONUS</h3>
            <p>UP TO 70%</p>
            <button>REGISTER</button>
          </div>

          <div className="deal-card green">
            <img src={deal2} />
            <h3>FREE SHIPPING</h3>
            <p>FOR ORDERS ABOVE 8000 LKR</p>
            <button>CONTINUE SHOPPING</button>
          </div>

          <div className="deal-card brown">
            <img src={deal3} />
            <h3>VIP REWARDS</h3>
            <button>SIGN FOR VIP</button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;