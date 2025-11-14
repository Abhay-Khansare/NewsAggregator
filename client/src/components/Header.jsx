import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import countries from "./countries";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleArrowDown } from "@fortawesome/free-solid-svg-icons";

function Header() {
  const [active, setActive] = useState(false);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const category = [
    "business",
    "entertainment",
    "general",
    "health",
    "science",
    "sports",
    "technology",
    "politics",
  ];

  // ✅ Dark mode toggle logic with persistence
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <header className="fixed top-0 left-0 w-full bg-white dark:bg-gray-800 shadow-md backdrop-blur-md z-50 transition-colors duration-500">
      <nav className="flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 dark:text-blue-400"
        >
          NewsAggregator
        </Link>

        {/* Menu */}
        <ul
          className={`flex gap-6 items-center transition-all duration-300 ${
            active
              ? "flex-col fixed top-16 left-0 w-full bg-white dark:bg-gray-800 p-6"
              : "flex-row"
          }`}
        >
          <li>
            <Link
              to="/"
              className="hover:text-blue-500 dark:hover:text-blue-400"
            >
              All News
            </Link>
          </li>

          {/* Category Dropdown */}
          <li className="relative">
            <button
              onClick={() => {
                setShowCategoryDropdown(!showCategoryDropdown);
                setShowCountryDropdown(false);
              }}
              className="flex items-center gap-1 hover:text-blue-500 dark:hover:text-blue-400"
            >
              Top Headlines{" "}
              <FontAwesomeIcon
                icon={faCircleArrowDown}
                className={`transition-transform ${
                  showCategoryDropdown ? "rotate-180" : ""
                }`}
              />
            </button>
            {showCategoryDropdown && (
              <ul className="absolute mt-2 bg-white dark:bg-gray-700 shadow-lg rounded-md py-2 w-48">
                {category.map((c, i) => (
                  <li key={i}>
                    <Link
                      to={`/top-headlines/${c}`}
                      className="block px-4 py-2 hover:bg-blue-100 dark:hover:bg-gray-600 rounded"
                    >
                      {c}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* Country Dropdown */}
          <li className="relative">
            <button
              onClick={() => {
                setShowCountryDropdown(!showCountryDropdown);
                setShowCategoryDropdown(false);
              }}
              className="flex items-center gap-1 hover:text-blue-500 dark:hover:text-blue-400"
            >
              Country{" "}
              <FontAwesomeIcon
                icon={faCircleArrowDown}
                className={`transition-transform ${
                  showCountryDropdown ? "rotate-180" : ""
                }`}
              />
            </button>
            {showCountryDropdown && (
              <ul className="absolute mt-2 bg-white dark:bg-gray-700 shadow-lg rounded-md py-2 w-56 max-h-72 overflow-y-auto">
                {countries.map((c, i) => (
                  <li key={i}>
                    <Link
                      to={`/country/${c.iso_2_alpha}`}
                      className="flex items-center gap-2 px-4 py-2 hover:bg-blue-100 dark:hover:bg-gray-600 rounded"
                    >
                      <img
                        src={`https://flagcdn.com/32x24/${c.iso_2_alpha.toLowerCase()}.png`}
                        alt={c.countryName}
                      />
                      <span>{c.countryName}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* 🌙 Theme Toggle */}
          <li>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="
                relative w-14 h-8 flex items-center rounded-full 
                bg-gray-300 dark:bg-gray-600 
                transition-colors duration-500
              "
            >
              <span
                className={`
                  w-6 h-6 rounded-full bg-white shadow-md transform 
                  transition-transform duration-500
                  ${theme === "dark" ? "translate-x-7" : "translate-x-1"}
                `}
              ></span>
              <span className="absolute left-1 text-xs">🌞</span>
              <span className="absolute right-1 text-xs">🌙</span>
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="sm:hidden" onClick={() => setActive(!active)}>
          ☰
        </button>
      </nav>
    </header>
  );
}

export default Header;
