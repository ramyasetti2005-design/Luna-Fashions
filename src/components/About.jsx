import React from "react";

import roundimage from "../assets/roundimage.jpeg";
import Lunafashions from "../assets/Lunafashions.jpeg";
import offer from "../assets/offer.jpeg";

function About() {
  return (
    <section className="about-main">

      {/* TOP ABOUT SECTION */}

      <div className="about-top">

        <div className="about-content">

         <span className="about-tag">LUXURY FASHION HOUSE</span>

     <h2>
        Elevating Everyday <br />
         <span>Luxury</span>
     </h2>

    <p>
     At Luna Fashions, every piece is thoughtfully crafted to blend
    contemporary style with timeless sophistication. From refined
    silhouettes to premium fabrics, our collections celebrate women
    who embrace confidence, elegance and individuality.
   </p>

      <button>Discover Our Story</button>

        </div>

        <div className="about-round-image">
          <img src={roundimage} alt="Fashion" />
        </div>

      </div>
 
      {/* OVERLAP SECTION */}

      <div className="fashion-overlap">

        <div className="fashion-wrapper">

          {/* LEFT IMAGE */}
          <div className="fashion-big-image">
            <img src={Lunafashions} alt="Fashion" />
          </div>

          {/* RIGHT CARD */}
          <div className="fashion-card">

        <span>EXCLUSIVE COLLECTION</span>

       <h2>Designed To Be Remembered</h2>

     <p>
       Experience fashion beyond trends. Our newest collection features
       elegant cuts, luxurious textures and statement pieces curated for
       modern women who appreciate effortless sophistication.
    </p>

     <button>Shop Collection</button>

          </div>

          {/* OVERLAP IMAGE */}
          <div className="fashion-top-image">
            <img src={offer} alt="Fashion" />
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;