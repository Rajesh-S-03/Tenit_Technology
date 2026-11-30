import React, { useState, useEffect } from "react";

import {
  Network,
  Server,
  ShieldCheck,
  PackageCheck,
  ClipboardList,
  Layers3,
  Activity,
  Monitor,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

/* NETWORK PRODUCTS IMAGES */

import EnterpriseNetwork from "../../assets/Services/enterprisenetwork.jpg";
import DataCenter from "../../assets/Services/datacentresolution.jpg";
import NetworkSecurity from "../../assets/Services/networksecurity.jpg";
import ProductSourcing from "../../assets/Services/productsourcing.jpg";

/* INFRASTRUCTURE SERVICES IMAGES */

import ITConsulting from "../../assets/Services/assessment-consulting.jpg";
import Deployment from "../../assets/Services/design&deployment.jpg";
import NOCMonitoring from "../../assets/Services/noc.jpg";
import DisasterRecovery from "../../assets/Services/disasterrecovery.jpg";
import RemoteManagement from "../../assets/Services/remote.jpg";

import "./N_I2.css";

/* ==========================================
   NETWORK PRODUCTS — DETAILED CONTENT
========================================== */

const networkProducts = [
  {
    icon: Network,
    title: "Enterprise Networking",
    label: "CONNECTIVITY SOLUTIONS",
    image: EnterpriseNetwork,

    description:
      "Build a reliable and scalable network foundation with enterprise-grade networking products. TENIT helps businesses identify and source technology that supports efficient communication and seamless connectivity.",

    features: [
      "Enterprise network switches and routers",
      "Reliable business connectivity",
      "Scalable networking solutions",
      "Network product selection guidance",
    ],

    theme: "blue",
  },

  {
    icon: Server,
    title: "Data Center Solutions",
    label: "DATA CENTER TECHNOLOGY",
    image: DataCenter,

    description:
      "Equip your data center with networking products and technology infrastructure aligned with your business requirements. Access leading technology offerings through a streamlined sourcing approach.",

    features: [
      "Data center networking products",
      "Enterprise hardware sourcing",
      "Infrastructure compatibility",
      "Performance-focused product selection",
    ],

    theme: "purple",
  },

  {
    icon: ShieldCheck,
    title: "Network Security",
    label: "SECURE NETWORK ENVIRONMENT",
    image: NetworkSecurity,

    description:
      "Strengthen your enterprise network with security-focused products that help protect business information and reduce exposure to unauthorized access and evolving network threats.",

    features: [
      "Network firewall solutions",
      "Secure network connectivity",
      "Network access protection",
      "Multi-layered security approach",
    ],

    theme: "teal",
  },

  {
    icon: PackageCheck,
    title: "Product Sourcing",
    label: "TECHNOLOGY PROCUREMENT",
    image: ProductSourcing,

    description:
      "Simplify technology procurement with expert product advice, access to leading technology brands and solutions aligned with your technical and commercial requirements.",

    features: [
      "Expert product recommendations",
      "Competitive pricing approach",
      "Access to leading technology brands",
      "Reliable supply chain support",
    ],

    theme: "coral",
  },
];

/* ==========================================
   INFRASTRUCTURE SERVICES — DETAILED CONTENT
========================================== */

const infrastructureServices = [
  {
    icon: ClipboardList,
    title: "Strategy & Consulting",
    label: "TECHNOLOGY STRATEGY",
    image: ITConsulting,

    description:
      "Align your IT infrastructure with your long-term business objectives through strategic consulting, technology assessment and infrastructure planning.",

    features: [
      "Business requirement assessment",
      "Infrastructure strategy and consulting",
      "Technology architecture planning",
      "IT optimization guidance",
    ],

    theme: "blue",
  },

  {
    icon: Layers3,
    title: "Design & Deployment",
    label: "INFRASTRUCTURE IMPLEMENTATION",
    image: Deployment,

    description:
      "Design and deploy reliable IT environments that support your organization's operational requirements. TENIT brings together infrastructure components to support efficient technology implementation.",

    features: [
      "Infrastructure architecture and design",
      "Hardware and software deployment",
      "Enterprise system integration",
      "Infrastructure implementation support",
    ],

    theme: "purple",
  },

  {
    icon: Activity,
    title: "NOC & Monitoring",
    label: "INFRASTRUCTURE MONITORING",
    image: NOCMonitoring,

    description:
      "Improve operational visibility through network and infrastructure monitoring. Identify potential issues and support the availability of business-critical technology environments.",

    features: [
      "Network operations monitoring",
      "Infrastructure performance visibility",
      "Incident identification",
      "Operational support",
    ],

    theme: "teal",
  },

  {
    icon: ShieldCheck,
    title: "Disaster Recovery",
    label: "BUSINESS CONTINUITY",
    image: DisasterRecovery,

    description:
      "Prepare your organization for unexpected IT disruptions with business continuity and disaster recovery strategies that support critical operations and reduce downtime risks.",

    features: [
      "Business continuity planning",
      "Disaster recovery strategies",
      "Business-critical data protection",
      "Infrastructure recovery support",
    ],

    theme: "coral",
  },

  {
    icon: Monitor,
    title: "Remote IT Management",
    label: "MANAGED INFRASTRUCTURE",
    image: RemoteManagement,

    description:
      "Support the performance and reliability of enterprise IT environments through remote infrastructure management, technical assistance and ongoing maintenance.",

    features: [
      "Remote infrastructure management",
      "Hardware and software support",
      "Enterprise application support",
      "Infrastructure maintenance",
    ],

    theme: "lavender",
  },
];

/* ==========================================
   MAIN REUSABLE COMPONENT
========================================== */

const N_I2 = ({ type = "network" }) => {
  const isInfrastructure = type === "infrastructure";

  const services = isInfrastructure
    ? infrastructureServices
    : networkProducts;

  const [activeIndex, setActiveIndex] = useState(0);

  /* RESET WHEN SERVICE PAGE CHANGES */

  useEffect(() => {
    setActiveIndex(0);
  }, [type]);

  const safeIndex =
    activeIndex < services.length ? activeIndex : 0;

  const activeService = services[safeIndex];

  const ActiveIcon = activeService.icon;

  return (
    <section className="ni2-section">

      {/* BACKGROUND DECORATION */}

      <div
        className="ni2-decoration"
        aria-hidden="true"
      />

      <div className="ni2-container">

        {/* ======================================
            SECTION HEADER
        ====================================== */}

        <header className="ni2-header">

          <div className="ni2-eyebrow">
            <span />

            {isInfrastructure
              ? "OUR INFRASTRUCTURE EXPERTISE"
              : "OUR NETWORKING EXPERTISE"}

            <span />
          </div>

          <h2>
            {isInfrastructure
              ? "Infrastructure That Drives"
              : "Technology That Keeps"}

            <span>
              {isInfrastructure
                ? "Business Performance."
                : "Your Business Connected."}
            </span>
          </h2>

          <p>
            {isInfrastructure
              ? "Explore infrastructure services designed to strengthen IT operations, improve reliability and support long-term business growth."
              : "Discover enterprise networking products and technology solutions designed around your connectivity, performance and security requirements."}
          </p>

        </header>

        {/* ======================================
            INTERACTIVE SERVICE SHOWCASE
        ====================================== */}

        <div className="ni2-showcase">

          {/* LEFT SIDE SERVICE NAVIGATION */}

          <div className="ni2-navigation">

            <div className="ni2-navigation-heading">

              <span>EXPLORE SOLUTIONS</span>

              <small>
                {String(services.length).padStart(2, "0")} Categories
              </small>

            </div>

            <div className="ni2-navigation-list">

              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <button
                    type="button"
                    key={service.title}
                    className={`ni2-nav-item ni2-${service.theme} ${
                      safeIndex === index ? "active" : ""
                    }`}
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={safeIndex === index}
                    aria-controls="ni2-service-panel"
                  >

                    <div className="ni2-nav-icon">
                      <Icon size={24} strokeWidth={1.7} />
                    </div>

                    <div className="ni2-nav-text">

                      <small>
                        SOLUTION {String(index + 1).padStart(2, "0")}
                      </small>

                      <strong>{service.title}</strong>

                    </div>

                    <ChevronRight
                      size={18}
                      className="ni2-nav-arrow"
                    />

                  </button>
                );
              })}

            </div>

            {/* BOTTOM NAVIGATION INFORMATION */}

            <div className="ni2-nav-footer">

              <ShieldCheck
                size={20}
                strokeWidth={1.7}
              />

              <p>
                Technology aligned with your business.
              </p>

            </div>

          </div>

          {/* ====================================
              RIGHT SIDE DYNAMIC CONTENT
          ==================================== */}

          <article
            id="ni2-service-panel"
            className={`ni2-detail-card ni2-detail-${activeService.theme}`}
          >

            <div
              className="ni2-detail-inner"
              key={`${type}-${safeIndex}`}
            >

              {/* SERVICE IMAGE */}

              <div className="ni2-image-wrapper">

                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="ni2-service-image"
                  loading="lazy"
                  decoding="async"
                />

                <div className="ni2-image-overlay" />

                {/* FLOATING IMAGE LABEL */}

                <div className="ni2-image-label">

                  <ActiveIcon
                    size={18}
                    strokeWidth={1.8}
                  />

                  {activeService.label}

                </div>

                <div className="ni2-image-number">
                  {String(safeIndex + 1).padStart(2, "0")}
                </div>

              </div>

              {/* SERVICE DESCRIPTION */}

              <div className="ni2-detail-content">

                <div className="ni2-detail-heading">

                  <div className="ni2-detail-icon">

                    <ActiveIcon
                      size={27}
                      strokeWidth={1.6}
                    />

                  </div>

                  <h3>{activeService.title}</h3>

                </div>

                <p>{activeService.description}</p>

                {/* KEY FEATURES */}

                <div className="ni2-features">

                  <h4>Key Capabilities</h4>

                  <ul>

                    {activeService.features.map((feature) => (

                      <li key={feature}>

                        <CheckCircle2
                          size={18}
                          strokeWidth={1.8}
                        />

                        <span>{feature}</span>

                      </li>

                    ))}

                  </ul>

                </div>

              </div>

            </div>

          </article>

        </div>

      </div>

    </section>
  );
};

export default N_I2;