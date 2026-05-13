import React from "react"
import logo from "../Images/Meesho_logo.png"

function Header() {
  return (
    <div>
      <header>
        <nav>
          <div className="logo">
            <a href="https://www.meesho.com/"><img src={logo} alt="" /></a>
          </div>
          <div className="menus">
            <ul>
              <li>
                <a href="">Home</a>
              </li>
              <li>
                <a href="">About Us</a>
              </li>
              <li>
                <a href="">Blog</a>
              </li>
              <li>
                <a href="">Contact Us</a>
              </li>
            </ul>
          </div>
        </nav>
      </header>
    </div>
  )
}

export default Header
