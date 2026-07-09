import { useState } from "react";

import PreviewButtons from "./components/PreviewButtons";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Collections from "./components/Collections";
import Trending from "./components/Trending";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

function App() {
  const [view, setView] = useState("desktop");

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);

  return (
    <div className={`app ${view}`}>
      
      
      <PreviewButtons setView={setView} />

      <Navbar
        cart={cart}
        wishlist={wishlist}
        setShowCart={setShowCart}
        setShowWishlist={setShowWishlist}
      />

      <Hero />
      <Features />
     <Collections
         cart={cart}
         setCart={setCart}
         wishlist={wishlist}
         setWishlist={setWishlist}
         setShowCart={setShowCart}
         setShowWishlist={setShowWishlist}
        />

      <Trending
        cart={cart}
        setCart={setCart}
        wishlist={wishlist}
        setWishlist={setWishlist}
        setShowCart={setShowCart}
        setShowWishlist={setShowWishlist}
      />

      <About />
      <Testimonials />
      <Newsletter />
      <Footer />

      {/* CART */}
      {showCart && (
        <div className="popup">
          <div className="popup-box">
            <h2>My Cart 🛒</h2>
            {cart.length === 0 ? (
              <p>No items</p>
            ) : (
              cart.map((item, i) => (
                <div key={i}>{item.name} - ₹{item.price}</div>
              ))
            )}
            <button onClick={() => setShowCart(false)}>Close</button>
          </div>
        </div>
      )}

      {/* WISHLIST */}
      {showWishlist && (
        <div className="popup">
          <div className="popup-box">
            <h2>Wishlist ❤️</h2>
            {wishlist.length === 0 ? (
              <p>No items</p>
            ) : (
              wishlist.map((item, i) => (
                <div key={i}>{item.name} - ₹{item.price}</div>
              ))
            )}
            <button onClick={() => setShowWishlist(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;