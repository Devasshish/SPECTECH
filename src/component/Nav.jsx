import React from 'react'
import Logo from '../component/image.png';

export default function Nav() {
  return (
    <div>
      {/* Navigation */}
      <nav>
        <div className="leftNav">
          <div className="logo">
            <img src={Logo} alt="Spectech Logo" />
          </div>
          <div className="name">
            <h1>Spectech</h1>
            <h2>it solutions pvt. ltd.</h2>
          </div>
        </div>
        
        {/* Hamburger Menu Input (hidden) */}
        <input type="checkbox" id="menu-toggle" className="menu-toggle" />
        
        {/* Hamburger Menu Button - positioned at the end */}
        <label htmlFor="menu-toggle" className="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </label>
        
        <div className="rightNav">
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Projects</li>
            <li>Blogs</li>
            <li>Contact Us</li>
          </ul>
        </div>
      </nav>
    </div>
  )
}
