import { useState } from 'react'
import products from './data'

function App() {

  const [search, setSearch] = useState('')
  const [cartCount, setCartCount] = useState(0)

  const addToCart = () => {
    setCartCount(cartCount + 1)
  }

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>

      {/* NAVBAR */}

      <div className="navbar">

        <div className="logo">
          amazon
        </div>

        <div className="location">
          Deliver to <br />
          <b>Ghaziabad</b>
        </div>


        {/* SEARCH */}

        <div className="search-box">

          <select>
            <option>All</option>
          </select>

          <input
            type="text"
            placeholder="Search Amazon.in"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button>🔍</button>

        </div>


        <div className="nav-text">
          <p>Hello, sign in</p>
          <b>Account & Lists</b>
        </div>

        <div className="nav-text">
          <p>Returns</p>
          <b>& Orders</b>
        </div>


        {/* CART */}

        <div className="cart">
          🛒 Cart ({cartCount})
        </div>

      </div>


      {/* MENU */}

      <div className="menu">
        <p>☰ All</p>
        <p>Fresh</p>
        <p>Mobiles</p>
        <p>Fashion</p>
        <p>Gaming</p>
        <p>Beauty</p>
        <p>Electronics</p>
        <p>Home Decor</p>
        <p>Today's Deals</p>
      </div>


      {/* HERO */}

      <div className="hero">
        <img src="/images/banner.jpg" alt="banner" />
      </div>


      {/* PRODUCTS */}

      <div className="products">

        {filteredProducts.map((product) => (

          <div className="card" key={product.id}>

            <h2>{product.title}</h2>

            <div className="grid">

              {product.items.map((item,index) => (

                <div key={index}>

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <p>{item.name}</p>

                </div>

              ))}

            </div>

            <button
              className="cart-btn"
              onClick={addToCart}
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>


      {/* FOOTER */}

      <div className="footer">

        <div className="footer-top">
          Back to top
        </div>

        <div className="footer-content">

          <div className="footer-box">
            <h3>Get to Know Us</h3>
            <p>About Us</p>
            <p>Careers</p>
            <p>Press Releases</p>
            <p>Amazon Science</p>
          </div>

          <div className="footer-box">
            <h3>Connect with Us</h3>
            <p>Facebook</p>
            <p>Twitter</p>
            <p>Instagram</p>
          </div>

          <div className="footer-box">
            <h3>Make Money with Us</h3>
            <p>Sell on Amazon</p>
            <p>Affiliate Program</p>
            <p>Advertise Your Products</p>
          </div>

          <div className="footer-box">
            <h3>Let Us Help You</h3>
            <p>Your Account</p>
            <p>Returns Centre</p>
            <p>Help</p>
          </div>

        </div>

        <div className="footer-bottom">
          © 2026 Amazon Clone | Made by Rashi
        </div>

      </div>

    </>
  )
}

export default App