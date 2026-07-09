import React from "react";
import heroimage from "../assets/heroimage.jpeg";

function Hero() {
  return (
    <section className="hero" id="home">
      {/* LEFT SIDE: Pure Local Asset Image */}

      <div className="hero-img-container">
        <img className="hero-img" src={heroimage} alt="Luna Fashions Hero" />
      </div>

      {/* RIGHT SIDE: Premium Content */}
      <div className="hero-content">
        
       <p className="tagline">NEW COLLECTION 2026</p>

       <h1>Discover Elegant <br /> Fashion For Women  </h1>
  
  
         <p className="hero-desc">

        Explore premium collections designed to bring
       elegance, confidence and comfort to every woman.
       </p>

       <button className="shop-btn">
  View Collection
</button>
      </div>
    </section>
  );
}

export default Hero;



