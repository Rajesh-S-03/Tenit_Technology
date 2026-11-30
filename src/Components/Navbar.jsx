
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

import Logo from "../assets/Logo.png";
import "./Navbar.css";

/* ==========================================
   COMBINED SERVICE PAGES
========================================== */

const services = [
  {
    name: "(Software Licenses & Renewals) & Security Products",
    desc: "Software licenses, renewals and enterprise security products",
    path: "/software-security",
  },
  {
    name: "NetworkProducts & Infrastructure Services",
    desc: "Enterprise networking products and managed IT infrastructure",
    path: "/network-infrastructure",
  },
  {
    name: "Cloud services & Cybersecurity services",
    desc: "Secure cloud solutions and advanced cybersecurity services",
    path: "/cloud-cybersecurity",
  },
];

/* ==========================================
   MAIN NAVIGATION LINKS
========================================== */

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  // { name: "Our Solutions", path: "/solutions" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navbarRef = useRef(null);

  const closeMenu = () => {
    setMobileMenu(false);
    setServicesOpen(false);
  };

  /* ==========================================
     MENU EVENT HANDLERS
  ========================================== */

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        closeMenu();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    const handleResize = () => {
      closeMenu();
    };

    const desktopMedia = window.matchMedia(
      "(min-width: 1024px)"
    );

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    desktopMedia.addEventListener(
      "change",
      handleResize
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );

      desktopMedia.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  return (
    <header
      className="tenit-navbar"
      ref={navbarRef}
    >
      <nav
        className="tenit-nav-container"
        aria-label="Main navigation"
      >

        {/* BRAND LOGO */}

        <Link
          to="/"
          className="tenit-brand"
          onClick={closeMenu}
        >
          <img
            src={Logo}
            alt="TENIT Technology"
            className="tenit-brand-logo"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}

        <div className="tenit-desktop-nav">

          {navLinks.slice(0, 2).map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="tenit-nav-link"
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}

          {/* DESKTOP SERVICES DROPDOWN */}

          <div className="tenit-services-wrapper">

            <button
              type="button"
              className="tenit-nav-link tenit-services-button"
              onClick={() =>
                setServicesOpen((prev) => !prev)
              }
              aria-expanded={servicesOpen}
              aria-controls="tenit-desktop-services"
            >
              Services

              <ChevronDown
                size={17}
                className={`tenit-chevron ${
                  servicesOpen
                    ? "tenit-chevron-open"
                    : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div
                className="tenit-services-dropdown"
                id="tenit-desktop-services"
              >

                {/* DROPDOWN HEADING */}

                <div className="tenit-dropdown-heading">
                  <span>WHAT WE OFFER</span>

                  <h3>Enterprise IT Solutions</h3>
                </div>

                {/* THREE COMBINED SERVICE PAGES */}

                <div className="tenit-services-grid">

                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="tenit-service-item"
                      onClick={closeMenu}
                    >
                      <h4>{service.name}</h4>

                      <p>{service.desc}</p>
                    </Link>
                  ))}

                </div>

              </div>
            )}

          </div>

          {/* REMAINING DESKTOP LINKS */}

          {navLinks.slice(2).map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="tenit-nav-link"
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}

        </div>

        {/* DESKTOP CONTACT BUTTON */}

        <Link
          to="/contact"
          className="tenit-contact-button tenit-desktop-contact"
          onClick={closeMenu}
        >
          Let's Talk

          <ArrowUpRight
            size={19}
            className="tenit-contact-arrow"
          />
        </Link>

        {/* MOBILE HAMBURGER BUTTON */}

        <button
          type="button"
          className="tenit-mobile-toggle"
          onClick={() => {
            setMobileMenu((prev) => !prev);
            setServicesOpen(false);
          }}
          aria-label={
            mobileMenu
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={mobileMenu}
          aria-controls="tenit-mobile-navigation"
        >
          {mobileMenu ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>

      </nav>

      {/* MOBILE NAVIGATION */}

      {mobileMenu && (
        <div
          className="tenit-mobile-nav"
          id="tenit-mobile-navigation"
        >

          {navLinks.slice(0, 2).map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="tenit-mobile-link"
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}

          {/* MOBILE SERVICES DROPDOWN */}

          <div className="tenit-mobile-services">

            <button
              type="button"
              className="tenit-mobile-link tenit-mobile-services-button"
              onClick={() =>
                setServicesOpen((prev) => !prev)
              }
              aria-expanded={servicesOpen}
              aria-controls="tenit-mobile-services-list"
            >
              Services

              <ChevronDown
                size={19}
                className={`tenit-chevron ${
                  servicesOpen
                    ? "tenit-chevron-open"
                    : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div
                className="tenit-mobile-services-list"
                id="tenit-mobile-services-list"
              >

                {services.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className="tenit-mobile-service-item"
                    onClick={closeMenu}
                  >
                    {service.name}
                  </Link>
                ))}

              </div>
            )}

          </div>

          {/* REMAINING MOBILE LINKS */}

          {navLinks.slice(2).map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="tenit-mobile-link"
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}

          {/* MOBILE CONTACT BUTTON */}

          <Link
            to="/contact"
            className="tenit-contact-button tenit-mobile-contact"
            onClick={closeMenu}
          >
            Let's Talk

            <ArrowUpRight size={19} />
          </Link>

        </div>
      )}

    </header>
  );
};

export default Navbar;
