import React from "react";
import { Link } from "react-router-dom";
import "./ScrollStack.css";

import img1 from "../../assets/Services/networkproducts.jpg"
import img2 from "../../assets/Services/infrastructureconsulting.jpg"
import img3 from "../../assets/Services/managedinfrastructure.jpg"
import img4 from "../../assets/Services/enterprise.jpg"

/* ==========================================
   01. SERVICE PAGE ROUTES
========================================== */

const NETWORK_ROUTE = "/services/network-products";
const INFRA_ROUTE = "/services/infrastructure-services";

/* ==========================================
   02. SERVICE CARDS DATA
========================================== */

const cards = [
  {
    number: "01",
    category: "NETWORK PRODUCTS",
    title: "Enterprise Network Products",

    description:
      "Build a strong foundation for your business with high-performance networking products, reliable connectivity and enterprise-grade infrastructure solutions.",

    features: [
      "Data Center Networking",
      "Enterprise Network Hardware",
      "Expert Product Selection",
    ],

    image: img1,
    alt: "Enterprise networking equipment and network switches",

    color: "#101f43",
    accent: "#527aff",
    buttonColor: "#2454f5",

    button: "Explore Products",
    link: NETWORK_ROUTE,
  },

  {
    number: "02",
    category: "STRATEGY & CONSULTING",
    title: "Infrastructure Consulting & Design",

    description:
      "Transform your IT environment with expert consulting, strategic technology planning and scalable infrastructure architecture aligned with your business objectives.",

    features: [
      "IT Assessment & Benchmarking",
      "Solution Design & Architecture",
      "Technology Advisory Services",
    ],

    image: img2,
    alt: "IT consultants planning enterprise infrastructure",

    color: "#1b2047",
    accent: "#a295ff",
    buttonColor: "#6550d9",

    button: "Explore Services",
    link: INFRA_ROUTE,
  },

  {
    number: "03",
    category: "MANAGED INFRASTRUCTURE",
    title: "Managed Infrastructure Services",

    description:
      "Keep your business running efficiently with proactive infrastructure management, continuous monitoring and dependable remote or on-site technical support.",

    features: [
      "24/7 Network Operations Monitoring",
      "Remote Infrastructure Management",
      "Business Continuity & Disaster Recovery",
    ],

    image: img3,
    alt: "Network operations center monitoring IT infrastructure",

    color: "#0e2942",
    accent: "#35c5f4",
    buttonColor: "#087fae",

    button: "Explore Services",
    link: INFRA_ROUTE,
  },

  {
    number: "04",
    category: "ENTERPRISE IT SOLUTIONS",
    title: "Future-Ready IT Infrastructure",

    description:
      "Modernize your enterprise with integrated hardware, software, storage and virtualization solutions designed to support evolving business requirements.",

    features: [
      "Servers, Storage & Backup",
      "Virtualization & End-User Computing",
      "Enterprise Hardware & Software",
    ],

    image: img4,
    alt: "Modern enterprise data center and server infrastructure",

    color: "#181e40",
    accent: "#8b9dff",
    buttonColor: "#4b57d6",

    button: "Explore Solutions",
    link: INFRA_ROUTE,
  },
];

/* ==========================================
   03. ARROW ICON
========================================== */

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

/* ==========================================
   04. CHECK ICON
========================================== */

const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12 3 3 5-6" />
  </svg>
);

/* ==========================================
   05. SCROLL STACK COMPONENT
========================================== */

export default function ScrollStack() {
  return (
    <section
      className="scroll-stack"
      aria-labelledby="stack-main-heading"
    >

      {/* ======================================
          SECTION HEADING
      ====================================== */}

      <div className="stack-heading">

        <div className="stack-eyebrow">
          <span className="stack-eyebrow-dot" />
          OUR TECHNOLOGY SOLUTIONS
        </div>

        <h2 id="stack-main-heading">
          Powering Connectivity.
          <span>Enabling Business Growth.</span>
        </h2>

        <p>
          Enterprise networking and intelligent infrastructure
          solutions designed to keep your business connected,
          resilient and ready for tomorrow.
        </p>

        {/* Scroll Indicator */}

        <div className="stack-scroll-indicator">

          <div className="stack-mouse">
            <span />
          </div>

          <span>Scroll to explore our solutions</span>

        </div>

      </div>

      {/* ======================================
          STICKY STACK CARDS
      ====================================== */}

      <div className="stack-container">

        {cards.map((card, index) => (

          <article
            className="stack-card"
            key={card.number}
            style={{
              "--card-color": card.color,
              "--card-accent": card.accent,
              "--card-button": card.buttonColor,
              "--index": index,
            }}
          >

            {/* ==================================
                LEFT SIDE — SERVICE CONTENT
            ================================== */}

            <div className="stack-card-content">

              <div className="stack-card-header">

                <span className="stack-card-number">
                  {card.number}
                </span>

                <span className="stack-header-line" />

                <span className="stack-card-category">
                  {card.category}
                </span>

              </div>

              <h3>{card.title}</h3>

              <p className="stack-card-description">
                {card.description}
              </p>

              {/* Service Features */}

              <ul className="stack-card-features">

                {card.features.map((feature) => (

                  <li key={feature}>
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>

                ))}

              </ul>

              {/* Service Navigation Button */}

              <Link
                to={card.link}
                className="stack-explore-btn"
              >
                {card.button}
                <ArrowIcon />
              </Link>

            </div>

            {/* ==================================
                RIGHT SIDE — SERVICE IMAGE
            ================================== */}

            <div className="stack-card-image">

              <img
                src={card.image}
                alt={card.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
              />

              <div className="stack-image-overlay" />

              {/* Image Corner Label */}

              <div className="stack-image-label">
                <span />
                TENIT TECHNOLOGY
              </div>

            </div>

          </article>

        ))}

      </div>

      {/* ======================================
          SECTION BOTTOM TEXT
      ====================================== */}

      <div className="stack-bottom-text">
        <span />
        Connected Infrastructure. Confident Tomorrow.
        <span />
      </div>

    </section>
  );
}