import React, { useState } from "react";

const Navbar = ({
  cart,
  wishlist,
  setShowCart,
  setShowWishlist,
}) => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="logo">
        LunaFashions
      </div>


      {/* DESKTOP LINKS */}
      <div className="nav-links-container">
        <a href="#home">Home</a>

        <div className="dropdown" style={{cursor:"pointer"}}>
          Pages ▾
        </div>

        <a href="#about">About us</a>

        <a href="#contact">Contact</a>
      </div>


      {/* HAMBURGER */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>


      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mobile-menu">

          <a href="#home">Home</a>

          <a href="#">
            Pages
          </a>

          <a href="#about">
            About Us
          </a>

          <a href="#contact">
            Contact
          </a>

        </div>
      )}



      {/* RIGHT ACTIONS */}
      <div className="nav-actions-permanent">


        <button
          onClick={()=>setShowWishlist(true)}
          className="nav-btn"
        >
          ❤️ ({wishlist.length})
        </button>


        <button
          onClick={()=>setShowCart(true)}
          className="nav-btn"
        >
          🛒 ({cart.length})
        </button>

      </div>


    </nav>
  );
};


export default Navbar;