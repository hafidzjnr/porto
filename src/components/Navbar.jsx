import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  //untuk memngubagh status menu (buka/tutup)
  const toggleMenu = () => setIsOpen(!isOpen);

  //untuk menutuo menu saat link di klik
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <NavLink to ="/" className="nav-logo" onClick={closeMenu}>
        Hafidz<span>Januar Faturahman.</span>
      </NavLink>

      <div className="nav-icon" onClick={toggleMenu}>
        {isOpen ? <>&#10005;</> : <>&#9776;</>}
      </div>

      <ul className={isOpen ? "nav-menu active" : "nav-menu"}>
        <li className="nav-item">
          <NavLink 
            to="/"
            className={({ isActive }) => isActive ? "nav-links active" : "nav-links"}
            onClick={closeMenu}
          >
            Home
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            to="/about"
            className={({ isActive }) => isActive ? "nav-links active" : "nav-links"}
            onClick={closeMenu}
          >
            About
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            to="/portofolio"
            className={({ isActive }) => isActive ? "nav-links active" : "nav-links"}
            onClick={closeMenu}
          >
            Portofolio
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            to="/contact"
            className={({ isActive }) => isActive ? "nav-links active" : "nav-links"}
            onClick={closeMenu}
          >
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar;