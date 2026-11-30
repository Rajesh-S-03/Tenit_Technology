
import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowDown,
  ChevronRight,
  FileCheck,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import heroImage from "../../assets/after.png";

import "./L_Sp1.css";
import L_sp2 from "./L_sp2";
import L_sp3 from "./L_sp3";

const serviceLinks = [
  {
    title: "Software Licensing",
    description: "Simplified Procurement",
    icon: FileCheck,
    href: "#software-licensing",
  },
  {
    title: "License Renewals",
    description: "Business Continuity",
    icon: RefreshCw,
    href: "#license-renewals",
  },
  {
    title: "Security Products",
    description: "Advanced Protection",
    icon: ShieldCheck,
    href: "#security-products",
  },
];

const L_Sp1 = () => {
  return (
    <>
    <section
      className="lsp1"
      aria-labelledby="lsp1-title"
    >
      <div className="lsp1-container">

        {/* BREADCRUMB */}

        <nav
          className="lsp1-breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link to="/">Home</Link>

          <ChevronRight size={14} />

          <Link to="/#products-services">
            Services
          </Link>

          <ChevronRight size={14} />

          <span aria-current="page">
            Software & Security
          </span>
        </nav>

        {/* MAIN HERO */}

        <div className="lsp1-hero">

          {/* LEFT CONTENT */}

          <div className="lsp1-content">

            <div className="lsp1-eyebrow">
              <span aria-hidden="true"></span>
              ENTERPRISE TECHNOLOGY SOLUTIONS
            </div>

            <h1
              className="lsp1-title"
              id="lsp1-title"
            >
              License Smarter
              <span>Secure Stronger</span>
            </h1>

            <h2 className="lsp1-subtitle">
              Software Licenses, Renewals
              & Security Products
            </h2>

            <p className="lsp1-description">
              Simplify software procurement,
              streamline license renewals and
              strengthen your digital environment
              with trusted enterprise security
              products. TENIT Technology brings
              together the right technology,
              expert guidance and dependable
              sourcing to support your business.
            </p>

            {/* ACTION BUTTONS */}

            <div className="lsp1-actions">

              <Link
                to="/contact"
                className="lsp1-primary-btn"
              >
                Talk to Our Experts
                <ArrowUpRight size={19} />
              </Link>

              <a
                href="#software-licensing"
                className="lsp1-secondary-btn"
              >
                Explore Solutions
                <ArrowDown size={18} />
              </a>

            </div>

          </div>

          {/* RIGHT SIDE IMAGE */}

          <div className="lsp1-visual">

            <div
              className="lsp1-visual-glow"
              aria-hidden="true"
            ></div>

            <img
              src={heroImage}
              alt="Enterprise software licensing and cybersecurity solutions"
              className="lsp1-hero-image"
              width={1200}
              height={1000}
              fetchPriority="high"
              decoding="async"
            />

          </div>

        </div>

        {/* SERVICE QUICK NAVIGATION */}

        <nav
          className="lsp1-service-bar"
          aria-label="Explore service sections"
        >

          {serviceLinks.map((service) => {
            const Icon = service.icon;

            return (
              <a
                href={service.href}
                className="lsp1-service-item"
                key={service.title}
              >

                <div className="lsp1-service-icon">
                  <Icon
                    size={25}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>

                <div className="lsp1-service-text">

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                </div>

                <ArrowUpRight
                  size={19}
                  className="lsp1-service-arrow"
                  aria-hidden="true"
                />

              </a>
            );
          })}

        </nav>

      </div>

    </section>
        <L_sp2/>
        <L_sp3/>
    </>
  );
};

export default L_Sp1;
