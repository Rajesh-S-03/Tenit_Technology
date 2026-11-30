import React from "react";
import { Link } from "react-router-dom";

import {
  Network,
  Server,
  ShieldCheck,
  Headset,
  Layers3,
  Activity,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

import NetworkHero from "../../assets/Services/network_hero.jpg";
import InfrastructureHero from "../../assets/Services/infrastructurehero.jpg";

import "./N_I1.css";
import N_I2 from "./N_I2";
import N_I3 from "./N_I3";
import N_I4 from "./N_I4";
import N_I5 from "./NI_5";

/* ==========================================
   NETWORK PRODUCTS CONTENT
========================================== */

const networkContent = {
  label: "NETWORK PRODUCTS",

  title: "Intelligent Networks.",

  highlight: "Connected Businesses.",

  description:
    "Build a reliable and resilient network foundation with enterprise networking and security products. TENIT helps businesses select and source the right technology for their data center requirements.",

  image: NetworkHero,

  imageAlt: "Enterprise networking equipment and data center",

  features: [
    {
      icon: Network,
      text: "Enterprise Networking",
    },
    {
      icon: ShieldCheck,
      text: "Network Security",
    },
    {
      icon: Server,
      text: "Data Center Solutions",
    },
  ],

  visualTitle: "Connected Infrastructure",

  visualDescription:
    "Reliable technology. Stronger connectivity.",
};

/* ==========================================
   INFRASTRUCTURE SERVICES CONTENT
========================================== */

const infrastructureContent = {
  label: "INFRASTRUCTURE SERVICES",

  title: "Stronger Infrastructure.",

  highlight: "Smarter Operations.",

  description:
    "From infrastructure consulting and architecture to deployment, remote management and on-site support, TENIT helps businesses maintain secure, reliable and efficient IT environments.",

  image: InfrastructureHero,

  imageAlt: "IT infrastructure engineer working in a data center",

  features: [
    {
      icon: Layers3,
      text: "Design & Deployment",
    },
    {
      icon: Activity,
      text: "24/7 NOC Monitoring",
    },
    {
      icon: Headset,
      text: "Managed IT Support",
    },
  ],

  visualTitle: "Infrastructure Excellence",

  visualDescription:
    "Expert management. Operational resilience.",
};

/* ==========================================
   REUSABLE HERO COMPONENT
========================================== */

const N_I1 = ({ type = "network" }) => {

  const content =
    type === "infrastructure"
      ? infrastructureContent
      : networkContent;

  const VisualIcon =
    type === "infrastructure" ? Server : Network;

  return (
    <>
    <section className={`ni-hero ni-${type}`}>

      {/* BACKGROUND DECORATIONS */}

      <div className="ni-glow ni-glow-one" />
      <div className="ni-glow ni-glow-two" />

      <div className="ni-container">

        {/* BREADCRUMB */}

        <nav
          className="ni-breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link to="/">Home</Link>

          <ChevronRight size={14} />

          <span>Services</span>

          <ChevronRight size={14} />

          <span>{content.label}</span>
        </nav>

        <div className="ni-hero-grid">

          {/* ==================================
              LEFT SIDE CONTENT
          ================================== */}

          <div className="ni-hero-content">

            <div className="ni-eyebrow">

              <span className="ni-status-dot" />

              {content.label}

            </div>

            <h1>
              {content.title}

              <span>
                {content.highlight}
              </span>
            </h1>

            <p className="ni-description">
              {content.description}
            </p>

            {/* FEATURE LABELS */}

            <div className="ni-feature-list">

              {content.features.map((feature) => {

                const Icon = feature.icon;

                return (
                  <div
                    key={feature.text}
                    className="ni-feature"
                  >

                    <Icon
                      size={19}
                      strokeWidth={1.7}
                    />

                    <span>{feature.text}</span>

                  </div>
                );
              })}

            </div>

            {/* CONTACT BUTTON */}

            <Link
              to="/contact"
              className="ni-contact-button"
            >

              Contact Our Experts

              <span className="ni-button-icon">

                <ArrowUpRight size={21} />

              </span>

            </Link>

          </div>

          {/* ==================================
              RIGHT SIDE HERO IMAGE
          ================================== */}

          <div className="ni-hero-visual">

            <div className="ni-image-frame">

              <img
                src={content.image}
                alt={content.imageAlt}
                className="ni-hero-image"
                fetchPriority="high"
              />

              <div className="ni-image-overlay" />

            </div>

            {/* FLOATING TECHNOLOGY ICON */}

            <div className="ni-floating-icon">

              <VisualIcon
                size={35}
                strokeWidth={1.5}
              />

            </div>

            {/* FLOATING INFORMATION PANEL */}

            <div className="ni-floating-panel">

              <div className="ni-panel-icon">

                <ShieldCheck
                  size={27}
                  strokeWidth={1.7}
                />

              </div>

              <div className="ni-panel-content">

                <strong>
                  {content.visualTitle}
                </strong>

                <p>
                  {content.visualDescription}
                </p>

              </div>

              <span className="ni-panel-dot" />

            </div>

          </div>

        </div>

      </div>

    </section>
    <N_I2/>
    <N_I3/>
    <N_I4/>
    <N_I5/>
    </>
  );
};

export default N_I1;