import React from "react";
import logo from "../assets/logo.webp";
import notification from "../assets/notification.svg";
import search from "../assets/search.svg";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <div className="bg-black h-[120px] text-amber-50 p-6 flex items-center justify-between">
      {/* Logo */}
      <img src={logo} alt="logo" className="w-24 md:w-32 lg:w-40" />

      {/* Navigation Links */}
      <ul className="hidden md:flex gap-3 text-lg lg:text-xl">
        <NavLink to="/" className="hover:text-blue-400 transition">
          Home
        </NavLink>
        <li>|</li>
        <NavLink to="/webSeries" className="hover:text-blue-400 transition">
          WebSeries
        </NavLink>
        <li>|</li>
        <NavLink to="/" className="hover:text-blue-400 transition">
          Channels
        </NavLink>
        <li>|</li>
        <NavLink to="/" className="hover:text-blue-400 transition">
          Web Movies
        </NavLink>
        <li>|</li>
        <NavLink to="/" className="hover:text-blue-400 transition">
          Movies
        </NavLink>
        <li>|</li>
        <NavLink
          to="/favouriteMovie"
          className="hover:text-blue-400 transition"
        >
          Liked Movies
        </NavLink>
      </ul>

      {/* Search & Notifications */}
      <div className="flex items-center gap-4">
        <img
          src={notification}
          alt="notification"
          className="w-6 h-6 md:w-8 md:h-8 hover:cursor-pointer"
        />

        {/* Search Input with Icon */}
        <div className="relative flex items-center">
          <input
            type="text"
            className="w-40 md:w-60 p-2 text-lg bg-gray-100 text-black rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all placeholder:text-gray-500"
            placeholder="Type here..."
          />
          <img
            src={search}
            alt="search"
            className="absolute right-2 w-6 h-6 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

export default NavBar;
