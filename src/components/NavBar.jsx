import React from 'react'

const NavBar = () => {
  return (
    <nav>
        <div className="logo">
          <img src="/src/assets/logo.png" alt="Logo" />
        </div>
        <ul>
          <li><a href="">MENU</a></li>
          <li><a href="">LOCATION</a></li>
          <li><a href="">ABOUT</a></li>
          <li><a href="">CONTACT</a></li>
        </ul>
          <button className="logo-btn">Login</button>
      </nav>
  )
}

export default NavBar;