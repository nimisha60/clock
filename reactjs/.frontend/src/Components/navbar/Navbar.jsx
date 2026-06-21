import React from 'react'
import './navbar.css'
import logo from '../../assets/logo.jpg'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <>
    <nav className="NAVBAR">
        <div className="LOGO">
         <img src={logo} alt="Logo" />
        </div>
        <div className="MENU">
          <ul>
            <li>
              <Link to="/">home</Link>
            </li>
            <li>
              <Link to="/about">about</Link>
            </li>
            <li>
              <Link to="/services">services</Link>
            </li>
            <li>
              <Link to="/contact">contact</Link>
            </li>
          </ul>
        </div>
    </nav>
    </>
  )
}

export default Navbar


