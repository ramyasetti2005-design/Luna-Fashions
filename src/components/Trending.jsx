import img1 from "../assets/trending1.jpeg";
import img2 from "../assets/trending2.jpeg";
import img3 from "../assets/trending3.jpeg";

function Trending({
  cart,
  setCart,
  wishlist,
  setWishlist,
  setShowWishlist
}) {

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const addToWishlist = (product) => {
    setWishlist([...wishlist, product]);
    setShowWishlist(true);
    setTimeout(() => setShowWishlist(false), 1000);
  };

  const ProductCard = ({ img, name, price }) => (
    <div className="card">

      <img src={img} alt={name} />

      <p>{name}</p>
      <span>₹{price}</span>

      <button
        className="wishlist-btn"
        onClick={() => addToWishlist({ name, price })}
      >
        ❤️ Wishlist
      </button>

      <button
        onClick={() => addToCart({ name, price })}
      >
        Add To Cart
      </button>

    </div>
  );

  return (
    <section className="trending" id="trending">

      <span className="trend-tag">BEST SELLERS</span>

      <h2>Trending Products</h2>

      <p className="trend-desc">
        Discover the most loved fashion pieces that combine elegance,
        comfort and modern style for every occasion.
      </p>

      <div className="trending-grid">

        <ProductCard img={img1} name="Elegant Dress" price={999} />
        <ProductCard img={img2} name="Luxury Bag" price={799} />
        <ProductCard img={img3} name="Fashion Heels" price={1299} />

      </div>

    </section>
  );
}

export default Trending;