import React from "react";
import { Link, useLocation } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ChevronRight,
} from "lucide-react";

import Logo from "../assets/Logo.png";
import "./Footer.css";

const Footer = () => {
  const location = useLocation();

  const company = {
    name: "TENIT TECHNOLOGY FZ-LLC",
    email: "info@tenittechnology.com",
    salesEmail: "sales@tenittechnology.com",
    phone: "+971568629126",
    phoneDisplay: "+971 56 862 9126",
    whatsapp: "971568629126",

    address:
      "CWEP2781 Compass Building, Al Shohada Road, AL Hamra Industrial Zone-FZ, Ras Al Khaimah, United Arab Emirates",
  };

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Our Solutions", path: "/solutions" },
    { name: "Contact Us", path: "/contact" },
  ];

  const services = [
    "Software Licenses & Renewals",
    "Network Products",
    "Cyber Security Services",
    "Cloud Services",
    "Security Products",
    "Infrastructure Services",
  ];

  const directionLink =
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      company.address
    )}`;

  const whatsappLink =
    `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
      "Hello TENIT Technology, I would like to know more about your products and services."
    )}`;

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer className="tenit-footer">

      {/* ======================================
          SECTION 01 — PREMIUM CTA BANNER
          Hidden on Contact Page
      ====================================== */}

      {location.pathname.replace(/\/+$/, "") !== "/contact" && (
        <div className="tenit-footer-cta-section">

          <div className="tenit-footer-container">

            <div className="tenit-footer-cta">

              <div
                className="tenit-footer-cta-decoration"
                aria-hidden="true"
              ></div>

              <div className="tenit-footer-cta-content">

                <div className="tenit-footer-eyebrow">
                  <span></span>
                  LET'S CONNECT
                </div>

                <h2>
                  Your next technology
                  <span>
                    initiative starts here.
                  </span>
                </h2>

                <p>
                  Build a secure, connected and future-ready
                  business with the right technology solutions.
                </p>

              </div>

              <Link
                to="/contact"
                className="tenit-footer-cta-button"
                onClick={scrollToTop}
              >
                Let's Talk
                <ArrowUpRight size={21} />
              </Link>

            </div>

          </div>

        </div>
      )}

      {/* ======================================
          SECTION 02 — MAIN FOOTER
      ====================================== */}

      <div className="tenit-footer-main">

        <div className="tenit-footer-container">

          <div className="tenit-footer-grid">

            {/* ==================================
                COLUMN 01 — COMPANY INFORMATION
            ================================== */}

            <div className="tenit-footer-brand">

              <Link
                to="/"
                className="tenit-footer-logo"
                onClick={scrollToTop}
              >
                <img
                  src={Logo}
                  alt="TENIT Technology"
                />
              </Link>

              <p className="tenit-footer-description">
                Your trusted technology partner for
                enterprise IT products, cybersecurity,
                cloud solutions and integrated infrastructure
                services.
              </p>

              <div className="tenit-footer-tagline">
                Secure. Connected. Future-ready.
              </div>

              {/* DIRECT CONTACT ICONS */}

              <div className="tenit-footer-socials">

                <a
                  href={`mailto:${company.email}`}
                  className="tenit-footer-social email"
                  aria-label="Email TENIT Technology"
                  title="Email Us"
                >
                  <Mail size={20} strokeWidth={1.7} />
                </a>

                <a
                  href={`tel:${company.phone}`}
                  className="tenit-footer-social phone"
                  aria-label="Call TENIT Technology"
                  title="Call Us"
                >
                  <Phone size={19} strokeWidth={1.7} />
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tenit-footer-social whatsapp"
                  aria-label="Contact TENIT on WhatsApp"
                  title="WhatsApp"
                >
                  <MessageCircle size={20} strokeWidth={1.7} />
                </a>

                <a
                  href={directionLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tenit-footer-social location"
                  aria-label="Get office directions"
                  title="Our Location"
                >
                  <MapPin size={20} strokeWidth={1.7} />
                </a>

              </div>

            </div>

            {/* ==================================
                COLUMN 02 — QUICK LINKS
            ================================== */}

            <div className="tenit-footer-column">

              <h3>Quick Links</h3>

              <ul className="tenit-footer-links">

                {quickLinks.map((link) => (
                  <li key={link.name}>

                    <Link
                      to={link.path}
                      onClick={scrollToTop}
                    >
                      <ChevronRight size={14} />

                      <span>{link.name}</span>
                    </Link>

                  </li>
                ))}

              </ul>

            </div>

            {/* ==================================
                COLUMN 03 — SERVICES
            ================================== */}

            <div className="tenit-footer-column">

              <h3>Products & Services</h3>

              <ul className="tenit-footer-links">

                {services.map((service) => (
                  <li key={service}>

                    <Link
                      to="/services"
                      onClick={scrollToTop}
                    >
                      <ChevronRight size={14} />

                      <span>{service}</span>
                    </Link>

                  </li>
                ))}

              </ul>

            </div>

            {/* ==================================
                COLUMN 04 — CONTACT INFORMATION
            ================================== */}

            <div className="tenit-footer-column tenit-footer-contact">

              <h3>Connect With Us</h3>

              <div className="tenit-footer-contact-list">

                {/* ADDRESS */}

                <div className="tenit-footer-contact-item">

                  <div className="tenit-footer-contact-icon">
                    <MapPin size={19} strokeWidth={1.7} />
                  </div>

                  <div>

                    <h4>Our Office</h4>

                    <p>
                      CWEP2781 Compass Building,
                      Al Shohada Road, AL Hamra Industrial
                      Zone-FZ, Ras Al Khaimah,
                      United Arab Emirates.
                    </p>

                    <a
                      href={directionLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tenit-footer-directions"
                    >
                      Get Directions
                      <ArrowUpRight size={14} />
                    </a>

                  </div>

                </div>

                {/* EMAIL */}

                <div className="tenit-footer-contact-item">

                  <div className="tenit-footer-contact-icon">
                    <Mail size={19} strokeWidth={1.7} />
                  </div>

                  <div>

                    <h4>Email Address</h4>

                    <a href={`mailto:${company.email}`}>
                      {company.email}
                    </a>

                    <a href={`mailto:${company.salesEmail}`}>
                      {company.salesEmail}
                    </a>

                  </div>

                </div>

                {/* PHONE */}

                <div className="tenit-footer-contact-item">

                  <div className="tenit-footer-contact-icon">
                    <Phone size={18} strokeWidth={1.7} />
                  </div>

                  <div>

                    <h4>Phone Number</h4>

                    <a href={`tel:${company.phone}`}>
                      {company.phoneDisplay}
                    </a>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* ======================================
              SECTION 03 — COPYRIGHT BAR
          ====================================== */}

          <div className="tenit-footer-bottom">

            <p className="tenit-footer-copyright">
              © {new Date().getFullYear()}{" "}
              <span>{company.name}</span>.
              All rights reserved.
            </p>

           <div className="tenit-footer-bottom-right">
  <span className="tenit-footer-country">
    Built by{" "}
    <a
      href="https://share.google/ZQGwH0IxmuJcYGZkk"
      target="_blank"
      rel="noopener noreferrer"
      className="tenit-footer-developer"
    >
      _EcranTech
    </a>
  </span>

              <button
                type="button"
                className="tenit-footer-back-top"
                onClick={scrollToTop}
                aria-label="Back to top"
                title="Back to top"
              >
                <ArrowUp size={19} />
              </button>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;