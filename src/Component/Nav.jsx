import React from 'react'
import { Link } from 'react-router-dom'
import "./Nav.css"

function Nav({ cartItems }) {
  return (
    <nav className="navbar">
      <div className="nav-logo">Raya Store</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/signin">Signin</Link>
        <Link to="/productlist">Productlist</Link>

        <Link to="/carts">
          <button className="cart-btn">
            <i className="fa-solid fa-cart-shopping"></i>
            <span className="cart-count">{cartItems.length}</span>
          </button>
        </Link>
      </div>
    </nav>
  )
}

export default Nav
