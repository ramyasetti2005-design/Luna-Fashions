import western1 from "../assets/western1.jpeg";
import western2 from "../assets/western2.jpeg";
import western3 from "../assets/western3.jpeg";

import traditional1 from "../assets/traditional1.jpeg";
import traditional2 from "../assets/traditional2.jpeg";
import traditional3 from "../assets/traditional3.jpeg";

import bag1 from "../assets/bag1.jpeg";
import bag2 from "../assets/bag2.jpeg";
import bag3 from "../assets/bag3.jpeg";

import shoe1 from "../assets/shoe1.jpeg";
import shoe2 from "../assets/shoe2.jpeg";
import shoe3 from "../assets/shoe3.jpeg";

import acc1 from "../assets/accessory1.jpeg";
import acc2 from "../assets/accessory2.jpeg";
import acc3 from "../assets/accessory3.jpeg";

function Collections({
  cart,
  setCart,
  wishlist,
  setWishlist,
  setShowCart,
  setShowWishlist
}) {
  const handleCart = (item) => {
    setCart([...cart, item]);
    setShowCart(true);
    setTimeout(() => setShowCart(false), 1000);
  };

  const handleWishlist = (item) => {
    setWishlist([...wishlist, item]);
    setShowWishlist(true);
    setTimeout(() => setShowWishlist(false), 1000);
  };

  const ProductCard = ({ img, name, price }) => (
    <div className="product-card">
      
      <img src={img} alt={name} />

      <h4>{name}</h4>
      <p>₹{price}</p>

      <button
        className="wishlist-btn"
        onClick={() => handleWishlist({ name, price })}
      >
        ❤️ Wishlist
      </button>

      <button onClick={() => handleCart({ name, price })}>
        Add to Cart
      </button>
    </div>
  );

  return (
    <section className="collection-section" id="collections">

      <div className="section-title">
        <span>WOMEN COLLECTION</span>
        <h2>Style That Defines You ✨</h2>
      </div>

      {/* WESTERN */}
      <h3 className="category-title">👗 Western Wear</h3>
      <div className="category-row">
        <ProductCard img={western1} name="Casual" price={1499} />
        <ProductCard img={western2} name="Party Wear" price={1799} />
        <ProductCard img={western3} name="Korean Wear" price={2299} />
      </div>

      {/* TRADITIONAL */}
      <h3 className="category-title">🌸 Traditional Wear</h3>
      <div className="category-row">
        <ProductCard img={traditional1} name="Half Saree" price={5999} />
        <ProductCard img={traditional2} name="Sharara Dress" price={4999} />
        <ProductCard img={traditional3} name="Reception Wear" price={6999} />
      </div>

      {/* BAGS */}
      <h3 className="category-title">👜 Hand Bags</h3>
      <div className="category-row">
        <ProductCard img={bag1} name="Sling Bag" price={2699} />
        <ProductCard img={bag2} name="Tote Bag" price={4499} />
        <ProductCard img={bag3} name="Shoulder Bag" price={3499} />
      </div>

      {/* FOOTWEAR */}
      <h3 className="category-title">👠 Footwear</h3>
      <div className="category-row">
        <ProductCard img={shoe1} name="Sandals" price={3299} />
        <ProductCard img={shoe2} name="Heels" price={2199} />
        <ProductCard img={shoe3} name="Flat Sandals" price={3499} />
      </div>

      {/* ACCESSORIES */}
      <h3 className="category-title">💎 Accessories</h3>
      <div className="category-row">
        <ProductCard img={acc1} name="Earrings" price={1199} />
        <ProductCard img={acc2} name="Scrunchies" price={1299} />
        <ProductCard img={acc3} name="Nail Set" price={1699} />
      </div>

    </section>
  );
}

export default Collections;