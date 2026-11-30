import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import { Link } from "react-router-dom";

import {
  Server,
  Layers3,
  ShieldCheck,
  Headset,
  PackageCheck,
  ChartNoAxesCombined,
  Activity,
  Monitor,
  Network,
  Cloud,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  CheckCircle2,
} from "lucide-react";

/* ==========================================
   TECHNOLOGY BRAND LOGOS
========================================== */

import Commvault from "../../assets/COMMVAULT.webp";
import SonicWall from "../../assets/SONICWALL-logo.webp";
import Fortinet from "../../assets/fortinet-logo.webp";
import Kubernetes from "../../assets/KUBERNETES-logo.webp";
import Suse from "../../assets/SUSE.webp";
import Microsoft365 from "../../assets/microsoft-365-logo.png";
import Azure from "../../assets/MS-AZURE.webp";
import RedHat from "../../assets/RED-HAT.webp";
import Juniper from "../../assets/Services/juniper.jpeg";

import "./N_I3.css";

/* ==========================================
   NETWORK PRODUCTS — BUSINESS BENEFITS
========================================== */

const networkBenefits = [
  {
    icon: Server,
    title: "Data Center Sourcing",
    description:
      "Simplify procurement with networking and security products for your enterprise infrastructure.",
    theme: "blue",
  },
  {
    icon: Layers3,
    title: "Leading Technology Access",
    description:
      "Access enterprise networking technology from established global vendors.",
    theme: "purple",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Commercial Value",
    description:
      "Optimize technology investments through competitive pricing and suitable product selection.",
    theme: "coral",
  },
  {
    icon: ShieldCheck,
    title: "Built-in Security",
    description:
      "Strengthen network protection with products designed to support enterprise security requirements.",
    theme: "teal",
  },
  {
    icon: Headset,
    title: "Expert Product Advice",
    description:
      "Identify the right specifications and technology for current and future business needs.",
    theme: "lavender",
  },
  {
    icon: PackageCheck,
    title: "Reliable Supply Chain",
    description:
      "Support infrastructure projects through efficient hardware sourcing and procurement.",
    theme: "gold",
  },
];

/* ==========================================
   INFRASTRUCTURE — BUSINESS BENEFITS
========================================== */

const infrastructureBenefits = [
  {
    icon: Activity,
    title: "Operational Reliability",
    description:
      "Support business-critical IT operations through proactive infrastructure management.",
    theme: "blue",
  },
  {
    icon: Monitor,
    title: "24/7 NOC Monitoring",
    description:
      "Improve operational visibility with round-the-clock network monitoring and management.",
    theme: "purple",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Cost Optimization",
    description:
      "Align infrastructure and software investments with your operational requirements.",
    theme: "coral",
  },
  {
    icon: ShieldCheck,
    title: "Business Continuity",
    description:
      "Prepare for unexpected disruptions through continuity and disaster recovery planning.",
    theme: "teal",
  },
  {
    icon: Headset,
    title: "Flexible IT Support",
    description:
      "Access remote infrastructure management and on-site technical assistance.",
    theme: "lavender",
  },
  {
    icon: Cloud,
    title: "Scalable Infrastructure",
    description:
      "Support evolving business needs with flexible technology architecture and deployment.",
    theme: "gold",
  },
];

/* ==========================================
   NETWORK TECHNOLOGY BRANDS
========================================== */

const networkBrands = [
  {
    name: "Fortinet",
    logo: Fortinet,
    category: "Enterprise Security",
    description:
      "Network security, firewall technology and secure connectivity.",
    features: [
      "Network protection",
      "Firewall technology",
      "Secure networking",
    ],
  },
  {
    name: "Juniper Networks",
    logo: Juniper,
    category: "Enterprise Networking",
    description:
      "Networking technology for enterprise and data center environments.",
    features: [
      "Network switching",
      "Routing solutions",
      "Data center networking",
    ],
  },
];

/* ==========================================
   INFRASTRUCTURE TECHNOLOGY ECOSYSTEM
========================================== */

const infrastructureBrands = [
  {
    name: "Microsoft Azure",
    logo: Azure,
    category: "Cloud Infrastructure",
    description:
      "Cloud technology supporting modern enterprise infrastructure.",
    features: [
      "Cloud computing",
      "Hybrid environments",
      "Scalable infrastructure",
    ],
  },
  {
    name: "Red Hat",
    logo: RedHat,
    category: "Enterprise Platforms",
    description:
      "Enterprise open-source technology for modern IT environments.",
    features: [
      "Enterprise Linux",
      "Infrastructure platforms",
      "Open-source technology",
    ],
  },
  {
    name: "Commvault",
    logo: Commvault,
    category: "Data Protection",
    description:
      "Technology supporting enterprise backup and data resilience.",
    features: [
      "Data protection",
      "Backup solutions",
      "Recovery technology",
    ],
  },
];

/* ==========================================
   BUSINESS TECHNOLOGY PARTNERS
========================================== */

const partners = [
  { name: "Commvault", logo: Commvault },
  { name: "SonicWall", logo: SonicWall },
  { name: "Fortinet", logo: Fortinet },
  { name: "Kubernetes", logo: Kubernetes },
  { name: "SUSE", logo: Suse },
  { name: "Microsoft 365", logo: Microsoft365 },
  { name: "Microsoft Azure", logo: Azure },
  { name: "Red Hat", logo: RedHat },
];

const totalPartners = partners.length;

const loopPartners = [
  ...partners,
  ...partners,
  ...partners,
];

/* ==========================================
   INFINITE BUSINESS PARTNERS CAROUSEL
========================================== */

const PartnersCarousel = () => {
  const [position, setPosition] = useState(totalPartners);
  const [animate, setAnimate] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const movingRef = useRef(false);
  const timerRef = useRef(null);

  const moveSlide = useCallback((direction) => {
    if (movingRef.current) return;

    movingRef.current = true;

    setAnimate(true);
    setPosition((current) => current + direction);

    timerRef.current = setTimeout(() => {
      setAnimate(false);

      setPosition((current) => {
        if (current >= totalPartners * 2) {
          return current - totalPartners;
        }

        if (current < totalPartners) {
          return current + totalPartners;
        }

        return current;
      });

      movingRef.current = false;
    }, 650);
  }, []);

  /* AUTO SLIDE — EVERY THREE SECONDS */

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (paused || hovered || focused || reducedMotion) {
      return;
    }

    const interval = setInterval(() => {
      if (!document.hidden) {
        moveSlide(1);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [paused, hovered, focused, moveSlide]);

  /* TIMER CLEANUP */

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const activeIndex =
    ((position % totalPartners) + totalPartners) %
    totalPartners;

  return (
    <div
      className="ni3-partners-carousel"
      role="region"
      aria-label="Business technology partners"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      {/* LOGO TRACK */}

      <div className="ni3-partners-viewport">
        <div
          className={`ni3-partners-track ${
            animate ? "is-animated" : ""
          }`}
          style={{
            "--ni3-position": position,
          }}
        >
          {loopPartners.map((partner, index) => {
            const isClone =
              index < totalPartners ||
              index >= totalPartners * 2;

            return (
              <div
                className="ni3-partner-card"
                key={`${partner.name}-${index}`}
                aria-hidden={isClone ? true : undefined}
              >
                <img
                  src={partner.logo}
                  alt={isClone ? "" : partner.name}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* CAROUSEL CONTROLS */}

      <div className="ni3-carousel-controls">
        <button
          type="button"
          className="ni3-control"
          onClick={() => moveSlide(-1)}
          aria-label="Previous partner"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="ni3-indicators" aria-hidden="true">
          {partners.map((partner, index) => (
            <span
              key={partner.name}
              className={
                activeIndex === index ? "active" : ""
              }
            />
          ))}
        </div>

        <button
          type="button"
          className="ni3-control"
          onClick={() => moveSlide(1)}
          aria-label="Next partner"
        >
          <ChevronRight size={20} />
        </button>

        <button
          type="button"
          className="ni3-control ni3-play-control"
          onClick={() => setPaused((current) => !current)}
          aria-label={
            paused ? "Resume carousel" : "Pause carousel"
          }
        >
          {paused ? (
            <Play size={15} />
          ) : (
            <Pause size={15} />
          )}
        </button>
      </div>
    </div>
  );
};

/* ==========================================
   MAIN N_I3 COMPONENT
========================================== */

const N_I3 = ({ type = "network" }) => {
  const isInfrastructure = type === "infrastructure";

  const benefits = isInfrastructure
    ? infrastructureBenefits
    : networkBenefits;

  const brands = isInfrastructure
    ? infrastructureBrands
    : networkBrands;

  const CTAIcon = isInfrastructure ? Server : Network;

  return (
    <section className="ni3-section">
      <div className="ni3-container">

        {/* ======================================
            PART 01 — BUSINESS BENEFITS
        ====================================== */}

        <section className="ni3-benefits-section">

          <header className="ni3-header">
            <div className="ni3-eyebrow">
              <span />
              THE TENIT ADVANTAGE
              <span />
            </div>

            <h2>
              Built for Performance.
              <span>Designed for Business Growth.</span>
            </h2>

            <p>
              {isInfrastructure
                ? "Discover infrastructure services that support operational reliability, business continuity and long-term technology value."
                : "Discover the advantages of enterprise networking products, expert sourcing and technology aligned with your business requirements."}
            </p>
          </header>

          <div className="ni3-benefits-grid">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className={`ni3-benefit-card ni3-${benefit.theme}`}
                >
                  <div className="ni3-benefit-top">
                    <div className="ni3-benefit-icon">
                      <Icon size={25} strokeWidth={1.7} />
                    </div>

                    <span className="ni3-benefit-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{benefit.title}</h3>

                  <p>{benefit.description}</p>

                  <div className="ni3-benefit-line" />
                </article>
              );
            })}
          </div>
        </section>

        {/* ======================================
            PART 02 — TECHNOLOGY BRANDS
        ====================================== */}

        <section className="ni3-brands-section">

          <header className="ni3-header">
            <div className="ni3-eyebrow">
              <span />
              TECHNOLOGY EXCELLENCE
              <span />
            </div>

            <h2>
              Leading Technology
              <span>Brands & Solutions.</span>
            </h2>

            <p>
              Technology from established global brands
              supporting modern enterprise environments.
            </p>
          </header>

          <div
            className={`ni3-brands-grid ${
              isInfrastructure ? "three-columns" : ""
            }`}
          >
            {brands.map((brand) => (
              <article
                className="ni3-brand-card"
                key={brand.name}
              >
                {/* BRAND LOGO */}

                <div className="ni3-brand-logo">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="ni3-brand-content">
                  <span className="ni3-brand-category">
                    {brand.category}
                  </span>

                  <h3>{brand.name}</h3>

                  <p>{brand.description}</p>

                  <ul className="ni3-brand-features">
                    {brand.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2
                          size={16}
                          strokeWidth={1.8}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

        </section>

        {/* ======================================
            PART 03 — BUSINESS PARTNERS
        ====================================== */}

        <section className="ni3-partners-section">

          <header className="ni3-header">
            <div className="ni3-eyebrow">
              <span />
              OUR TECHNOLOGY ECOSYSTEM
              <span />
            </div>

            <h2>
              Our Business
              <span>Partners.</span>
            </h2>

            <p>
              Bringing together leading technology brands
              across network products, software licenses,
              security products and enterprise infrastructure.
            </p>
          </header>

          <div className="ni3-partner-categories">
            <span>
              <Network size={16} />
              Network Products
            </span>

            <span>
              <Layers3 size={16} />
              Software Licenses
            </span>

            <span>
              <ShieldCheck size={16} />
              Security Products
            </span>

            <span>
              <Server size={16} />
              IT Infrastructure
            </span>
          </div>

          <PartnersCarousel />

        </section>

        {/* ======================================
            PART 04 — CONTACT CTA
        ====================================== */}

        <section className="ni3-contact-section">

          <div className="ni3-cta-decoration" />

          <div className="ni3-cta-content">
            <div className="ni3-cta-label">
              LET'S BUILD YOUR IT FUTURE
            </div>

            <h2>
              {isInfrastructure
                ? "Ready to Transform Your IT Infrastructure?"
                : "Ready to Build a Stronger Network?"}
            </h2>

            <p>
              {isInfrastructure
                ? "Connect with our experts to discuss infrastructure consulting, managed services and technology solutions for your business."
                : "Connect with our team to identify the right networking and security products for your enterprise requirements."}
            </p>

            <Link to="/contact" className="ni3-cta-button">
              <span>Contact Our Experts</span>

              <span className="ni3-cta-arrow">
                <ArrowUpRight size={21} />
              </span>
            </Link>
          </div>

          {/* RIGHT SIDE TECHNOLOGY VISUAL */}

          <div className="ni3-cta-visual" aria-hidden="true">
            <div className="ni3-cta-ring ring-one" />
            <div className="ni3-cta-ring ring-two" />
            <div className="ni3-cta-ring ring-three" />

            <div className="ni3-cta-core">
              <CTAIcon size={58} strokeWidth={1.3} />
            </div>

            <div className="ni3-orbit-icon orbit-top">
              <Cloud size={24} />
            </div>

            <div className="ni3-orbit-icon orbit-right">
              <ShieldCheck size={24} />
            </div>

            <div className="ni3-orbit-icon orbit-bottom">
              <Activity size={24} />
            </div>

            <div className="ni3-orbit-icon orbit-left">
              <Layers3 size={24} />
            </div>
          </div>

        </section>

      </div>
    </section>
  );
};

export default N_I3;