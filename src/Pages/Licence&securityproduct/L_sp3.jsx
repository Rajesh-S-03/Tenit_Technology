import React from "react";

import {
  Shield,
  ShieldCheck,
  Radar,
  Network,
  Boxes,
  BadgeCheck,
  CircleDollarSign,
  Lightbulb,
  Truck,
} from "lucide-react";

import securityShowcase from "../../assets/acronis.jpeg";

import trendMicroLogo from "../../assets/trendMicro,png.png";
import Symantec from "../../assets/SYMANTEC.webp"
import sophosLogo from "../../assets/TRELIX-white.webp";
import fortinetLogo from "../../assets/Baracuda.png";
import juniperLogo from "../../assets/SOPHOS-white.webp";
import heroLogo from "../../assets/hero.png"

import "./L_sp3.css";

/* ==========================================
   SECURITY CAPABILITIES
========================================== */

const securityCapabilities = [
  {
    icon: Shield,
    title: "Enterprise Firewall Solutions",
    description:
      "Deploy trusted firewall technologies that help protect networks, systems and critical business assets from unauthorized access.",
  },
  {
    icon: Radar,
    title: "Advanced Threat Detection",
    description:
      "Strengthen your security posture with intelligent solutions designed to detect evolving threats and suspicious activity early.",
  },
  {
    icon: Network,
    title: "Multi-Layered Protection",
    description:
      "Build stronger defenses through integrated security controls that work across endpoints, networks and infrastructure.",
  },
  {
    icon: Boxes,
    title: "Vendor-Aligned Procurement",
    description:
      "Source suitable security products from leading technology providers with guidance that matches your business requirements.",
  },
];

/* ==========================================
   SECURITY PARTNERS
========================================== */

const securityPartners = [
  {
    name: "Trend Micro",
    logo: trendMicroLogo,
  },
  {
    name: "Symantec",
    logo: Symantec,
  },
  {
    name: "Sophos",
    logo: sophosLogo,
  },
  {
    name: "Fortinet",
    logo: fortinetLogo,
  },
  {
    name: "Juniper",
    logo: juniperLogo,
  },
];

/* ==========================================
   TENIT BENEFITS — SECURITY PRODUCTS
========================================== */

const securityBenefits = [
  {
    id: "01",
    icon: ShieldCheck,
    title: "Unified Security Procurement",
    description:
      "Source essential security products through a single trusted technology partner for simpler planning and smoother execution.",
  },
  {
    id: "02",
    icon: BadgeCheck,
    title: "Access to Leading Technologies",
    description:
      "Leverage advanced solutions from established global security vendors known for performance, reliability and protection.",
  },
  {
    id: "03",
    icon: CircleDollarSign,
    title: "Competitive Commercial Value",
    description:
      "Get strong commercial value through practical pricing and vendor-aligned product recommendations without compromising quality.",
  },
  {
    id: "04",
    icon: Shield,
    title: "Integrated Security Readiness",
    description:
      "Choose products that support layered protection and align with your broader IT infrastructure and business security needs.",
  },
  {
    id: "05",
    icon: Lightbulb,
    title: "Expert Product Guidance",
    description:
      "Receive support in selecting the right security technologies, specifications and deployment approach for your environment.",
  },
  {
    id: "06",
    icon: Truck,
    title: "Reliable Product Sourcing",
    description:
      "Depend on efficient sourcing and delivery support to keep your security initiatives moving on time and with confidence.",
  },
];

const L_sp3 = () => {
  return (
    <section
      className="lsp3"
      id="security-products"
      aria-labelledby="lsp3-title"
    >
      <div className="lsp3-container">

        {/* ======================================
            TOP SHOWCASE
        ====================================== */}

        <div className="lsp3-hero">
          <div className="lsp3-hero-content">

            <div className="lsp3-eyebrow">
              <span aria-hidden="true"></span>
              ENTERPRISE SECURITY PRODUCTS
            </div>

            <h2 id="lsp3-title">
              Advanced Protection.
              <span>Stronger Digital Defenses.</span>
            </h2>

            <p className="lsp3-description">
              In today&apos;s complex threat landscape,
              IT security is critical. TENIT Technology
              helps organizations source and implement
              best-in-class security products from leading
              global vendors — from firewalls to advanced
              threat detection — enabling robust,
              multi-layered protection for modern
              business environments.
            </p>

            <div className="lsp3-highlight-list">
              <div>Firewall Protection</div>
              <div>Threat Detection</div>
              <div>Layered Security</div>
              <div>Trusted Vendor Ecosystem</div>
            </div>

          </div>

          <div className="lsp3-hero-visual">
            <img
              src={heroLogo}
              alt="Enterprise cybersecurity products and digital protection"
              width={1200}
              height={760}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* ======================================
            SECURITY CAPABILITIES
        ====================================== */}

        <section
          className="lsp3-capabilities"
          aria-labelledby="lsp3-capabilities-title"
        >
          <div className="lsp3-section-heading">
            <div className="lsp3-eyebrow lsp3-eyebrow-center">
              <span aria-hidden="true"></span>
              SECURITY CAPABILITIES
              <span aria-hidden="true"></span>
            </div>

            <h3 id="lsp3-capabilities-title">
              What We Deliver Through Security Products
            </h3>

            <p>
              Practical product-led security solutions
              designed to strengthen business resilience,
              visibility and infrastructure protection.
            </p>
          </div>

          <div className="lsp3-capability-grid">
            {securityCapabilities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="lsp3-capability-card"
                  key={item.title}
                >
                  <div className="lsp3-capability-icon">
                    <Icon size={28} strokeWidth={1.7} />
                  </div>

                  <h4>{item.title}</h4>

                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* ======================================
            SECURITY PARTNERS
        ====================================== */}

        <section
          className="lsp3-partners"
          aria-labelledby="lsp3-partners-title"
        >
          <div className="lsp3-section-heading">
            <div className="lsp3-eyebrow lsp3-eyebrow-center">
              <span aria-hidden="true"></span>
              SECURITY TECHNOLOGY ECOSYSTEM
              <span aria-hidden="true"></span>
            </div>

            <h3 id="lsp3-partners-title">
              Powered by Trusted Security Brands
            </h3>

            <p>
              Access enterprise security solutions from
              globally recognized technology providers.
            </p>
          </div>

          <div className="lsp3-partners-grid">
            {securityPartners.map((partner) => (
              <div
                className="lsp3-partner-item"
                key={partner.name}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </section>

        {/* ======================================
            BENEFITS OF TENIT TECHNOLOGY
        ====================================== */}

        <section
          className="lsp3-benefits"
          aria-labelledby="lsp3-benefits-title"
        >
          <div className="lsp3-benefits-left">

            <div className="lsp3-eyebrow">
              <span aria-hidden="true"></span>
              THE TENIT ADVANTAGE
            </div>

            <h3 id="lsp3-benefits-title">
              Benefits of TENIT Technology
            </h3>

            <p>
              More than product sourcing — we help
              businesses choose, align and implement
              the right security technologies with
              confidence and clarity.
            </p>

          </div>

          <div className="lsp3-benefits-right">
            {securityBenefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  className="lsp3-benefit-item"
                  key={benefit.id}
                >
                  <div className="lsp3-benefit-top">
                    <span className="lsp3-benefit-number">
                      {benefit.id}
                    </span>

                    <div className="lsp3-benefit-icon">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                  </div>

                  <h4>{benefit.title}</h4>

                  <p>{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </section>

      </div>
    </section>
  );
};

export default L_sp3;