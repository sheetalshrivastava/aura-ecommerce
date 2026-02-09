
import "./Footer.css";

import model from "../assets/model.png";
import logo from "../assets/image 11.png";
import fb from "../assets/image 11.png";
import tw from "../assets/image 11.png";
import ig from "../assets/image 11.png";
import yt from "../assets/image 11.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-wrapper">

        {/* LEFT */}
        <div className="footer-left">
          <div className="footer-circle"></div>

          <img src={model} className="footer-model" alt="model" />
          <img src={logo} className="footer-logo" alt="AURA logo" />

          <div className="social-icons">
            <img src={fb} alt="fb" />
            <img src={tw} alt="tw" />
            <img src={ig} alt="ig" />
            <img src={yt} alt="yt" />
          </div>
        </div>

        {/* RIGHT */}
        <div className="footer-right">

          <div className="footer-about">
            <h3>ABOUT US</h3>
            <p>
              Elevate your style with AURA Clothing. At AURA CLOTHING,
              we pride ourselves on offering exquisite fashion that transcends borders.
              Discover the latest trends crafted for confidence, elegance
              and everyday comfort.
            </p>
          </div>

          <div className="footer-contact">
            <h3>CONTACT</h3>
            <p>45 Fashion Street, Colombo 03, Sri Lanka</p>
            <p>support@auraclothing.com</p>
            <p>+94 77 123 4567</p>
          </div>

          <div className="footer-news">
            <h3>GET LATEST UPDATES</h3>

            <div className="newsletter-box">
              <input type="email" placeholder="Enter your email" />
              <button>SIGN UP</button>
            </div>
          </div>

        </div>
      </div>

      <p className="footer-bottom">
        © 2026 AURA Clothing. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
