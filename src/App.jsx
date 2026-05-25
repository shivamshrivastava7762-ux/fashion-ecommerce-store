import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar container">
        <h1 className="logo">FASHIONIX</h1>

        <ul className="nav-links">
          <li>Home</li>
          <li>Shop</li>
          <li>New Arrivals</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="hero container">
        <div className="hero-text">
          <h1>Modern Fashion For Modern Lifestyle</h1>
          <p>
            Discover premium fashion collections with a modern shopping
            experience.
          </p>
          <button className="btn">Shop Now</button>
        </div>

        <div className="hero-image">
          <img 
    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop"
    alt="Fashion Banner"
  />
        </div>
      </section>


      <section className="products container">
        <h2>Trending Products</h2>

        <div className="product-grid">
          <div className="product-card">
            <div className="product-image">
              <img
    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
    alt="Sneakers"
  />
</div>
            <h3>Modern Sneakers</h3>
            <p>$120</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <div className="product-image">
              <img 
  src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1200&auto=format&fit=crop" 
  alt="Hoodie" 
/>
</div>
            
            <h3>Premium Hoodie</h3>
            <p>$90</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <div className="product-image">
  <img 
    src="https://images.unsplash.com/photo-1548883354-94bcfe321cbb?q=80&w=1200&auto=format&fit=crop"
    alt="Jacket"
  />
</div>
            
            <h3>Winter Jacket</h3>
            <p>$150</p>
            <button>Add to Cart</button>
          </div>
        </div>
      </section>
      <section className="categories container">
  <h2>Shop By Category</h2>

  <div className="category-grid">
    <div className="category-card">
      <h3>Sneakers</h3>
    </div>

    <div className="category-card">
      <h3>Streetwear</h3>
    </div>

    <div className="category-card">
      <h3>Winter Collection</h3>
    </div>
  </div>
</section>

<section className="newsletter container">
  <h2>Join Our Fashion Newsletter</h2>

  <p>
    Get updates about new collections and exclusive fashion offers.
  </p>

  <div className="newsletter-box">
    <input type="text" placeholder="Enter your email" />
    <button>Subscribe</button>
  </div>
</section>

<footer className="footer">
  <h2>FASHIONIX</h2>
  <p>Modern Fashion Ecommerce Experience</p>
</footer>
<section className="offer-section">

  <div className="offer-content">

    <h2>Limited Time Fashion Sale</h2>

    <p>Get up to 50% off on selected fashion collections.</p>

    <button>Explore Deals</button>
    </div>
    </section>



    </div>
  );
}

export default App;