function Newsletter() {
  return (
    <section className="newsletter">

      <span>EXCLUSIVE ACCESS</span>

      <h2>
        Join The Luna Club
      </h2>

      <p>
        Be the first to discover new collections,
        exclusive offers and fashion inspiration curated
        for modern women.
      </p>

      <div className="newsletter-box">
        <input
          type="email"
          placeholder="Enter your email address"
        />

        <button>
          Join Now
        </button>
      </div>

    </section>
  );
}

export default Newsletter;