import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ShieldCheck,
  Cloud,
  Network,
  Server,
  Target,
  Eye,
  Layers3,
  Headset,
  ChartNoAxesCombined,
  BadgeCheck,
  LockKeyhole,
  CheckCircle2,
  Building2,
} from "lucide-react";

import "./A1.css";

/* ==========================================
   COMPANY VALUES
========================================== */

const values = [
  {
    icon: Layers3,
    title: "Integrated Technology",
    description:
      "A unified approach to software licensing, networking, cloud, security and enterprise infrastructure.",
    theme: "blue",
  },
  {
    icon: ShieldCheck,
    title: "Security & Resilience",
    description:
      "Protecting business-critical systems through proactive security solutions and risk management.",
    theme: "purple",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Commercial Value",
    description:
      "Helping organizations make informed technology investments aligned with their business requirements.",
    theme: "coral",
  },
  {
    icon: Headset,
    title: "Expert-Led Support",
    description:
      "Reliable technical guidance, strategic consulting and infrastructure support throughout your IT journey.",
    theme: "slate",
  },
];

/* ==========================================
   TECHNOLOGY EXPERTISE
========================================== */

const expertise = [
  {
    icon: BadgeCheck,
    title: "Software Licenses & Renewals",
    description:
      "Enterprise software procurement, licensing and renewal management.",
  },
  {
    icon: Network,
    title: "Network Products",
    description:
      "Reliable networking products for enterprise connectivity and data centers.",
  },
  {
    icon: ShieldCheck,
    title: "Cyber Security Services",
    description:
      "Security assessments, advisory services and proactive cyber protection.",
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    description:
      "Flexible cloud adoption, migration and infrastructure optimization.",
  },
  {
    icon: LockKeyhole,
    title: "Security Products",
    description:
      "Enterprise security solutions and ransomware protection products.",
  },
  {
    icon: Server,
    title: "Infrastructure Services",
    description:
      "Remote and on-site technical support for reliable IT environments.",
  },
];

/* ==========================================
   ABOUT COMPONENT
========================================== */

const A1 = () => {
  return (
    <main className="tenit-about-page">

      {/* ======================================
          SECTION 01 — ABOUT HERO
      ====================================== */}

      <section
        className="tenit-about-banner"
        aria-labelledby="tenit-about-heading"
      >

        <div
          className="tenit-about-banner-decoration"
          aria-hidden="true"
        ></div>

        <div className="tenit-about-banner-content">

          <div className="tenit-about-banner-badge">
            <span></span>
            ABOUT US
          </div>

          <h1 id="tenit-about-heading">
            More than technology.
            <span>A partner in your progress.</span>
          </h1>

          <p>
            Delivering secure, scalable and integrated
            enterprise IT solutions.

            <span>
              Built around your business.
              Focused on your future.
            </span>
          </p>

        </div>

      </section>

      {/* ======================================
          SECTION 02 — WHO WE ARE
      ====================================== */}

      <section className="tenit-about-overview">

        <div className="tenit-about-container">

          <div className="tenit-about-overview-grid">

            {/* LEFT SIDE — TECHNOLOGY VISUAL */}

            <div className="tenit-about-visual">

              <div
                className="tenit-about-visual-pattern"
                aria-hidden="true"
              ></div>

              <div className="tenit-about-visual-top">

                <span>ENTERPRISE TECHNOLOGY</span>

                <Building2 size={24} strokeWidth={1.5} />

              </div>

              <div
                className="tenit-about-system"
                aria-hidden="true"
              >

                <div className="tenit-about-system-ring ring-one"></div>

                <div className="tenit-about-system-ring ring-two"></div>

                <div className="tenit-about-system-core">
                  <Server size={60} strokeWidth={1.2} />
                </div>

                <div className="tenit-about-system-node node-top">
                  <Cloud size={26} />
                </div>

                <div className="tenit-about-system-node node-right">
                  <ShieldCheck size={26} />
                </div>

                <div className="tenit-about-system-node node-bottom">
                  <Network size={26} />
                </div>

                <div className="tenit-about-system-node node-left">
                  <LockKeyhole size={25} />
                </div>

              </div>

              <div className="tenit-about-visual-bottom">

                <h3>Connected by Technology.</h3>

                <p>Powered by Expertise.</p>

              </div>

            </div>

            {/* RIGHT SIDE — COMPANY CONTENT */}

            <div className="tenit-about-overview-content">

              <div className="tenit-about-eyebrow">
                <span></span>
                WHO WE ARE
              </div>

              <h2 className="tenit-about-section-title">
                Your Strategic
                <span> IT Partner.</span>
              </h2>

              <p className="tenit-about-lead">
                Connecting businesses with the right
                technology, expertise and enterprise solutions.
              </p>

              <p className="tenit-about-description">

                TENIT Technology is an enterprise IT
                solutions provider focused on helping
                organizations navigate the evolving
                landscape of digital infrastructure,
                cloud technology and cybersecurity.

              </p>

              <p className="tenit-about-description">

                We bring together software licensing,
                networking hardware, security products,
                cloud services and infrastructure support
                to address the diverse technology
                requirements of modern businesses.

              </p>

              <p className="tenit-about-description">

                Our approach combines technical expertise
                and commercial value with a commitment
                to customer satisfaction, helping businesses
                build secure and resilient IT environments.

              </p>

              <div className="tenit-about-checklist">

                {[
                  "Integrated Enterprise IT Solutions",
                  "Security-First Technology Approach",
                  "Reliable Technical Expertise",
                  "Customer-Focused Service",
                ].map((item) => (

                  <div
                    className="tenit-about-check-item"
                    key={item}
                  >

                    <CheckCircle2 size={19} />

                    <span>{item}</span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ======================================
          SECTION 03 — MISSION & VISION
      ====================================== */}

      <section className="tenit-about-purpose">

        <div className="tenit-about-container">

          <div className="tenit-about-centered-header">

            <div className="tenit-about-eyebrow">
              <span></span>
              OUR PURPOSE
            </div>

            <h2 className="tenit-about-section-title">
              A clear purpose.
              <span> A shared future.</span>
            </h2>

            <p>
              Guided by our commitment to technology
              excellence and customer satisfaction.
            </p>

          </div>

          <div className="tenit-about-purpose-grid">

            {/* MISSION */}

            <article className="tenit-about-purpose-card mission">

              <div className="tenit-about-purpose-top">

                <div className="tenit-about-purpose-icon">
                  <Target size={32} strokeWidth={1.6} />
                </div>

                <span>01 / MISSION</span>

              </div>

              <h3>Our Mission</h3>

              <h4>
                Empowering business growth through technology.
              </h4>

              <p>
                To support our customers' growth through
                expert implementation services, technology
                solutions and vendor relationships that
                deliver practical and commercial value
                across IT services, software licensing
                and hardware requirements.
              </p>

            </article>

            {/* VISION */}

            <article className="tenit-about-purpose-card vision">

              <div className="tenit-about-purpose-top">

                <div className="tenit-about-purpose-icon">
                  <Eye size={32} strokeWidth={1.6} />
                </div>

                <span>02 / VISION</span>

              </div>

              <h3>Our Vision</h3>

              <h4>
                Becoming a trusted partner in digital transformation.
              </h4>

              <p>
                To become a trusted strategic technology
                partner for organizations seeking excellence
                in IT infrastructure, cloud adoption and
                cybersecurity, with customer satisfaction
                as the central goal of every product and
                service we deliver.
              </p>

            </article>

          </div>

        </div>

      </section>

      {/* ======================================
          SECTION 04 — WHAT DRIVES US
      ====================================== */}

      <section className="tenit-about-values">

        <div className="tenit-about-container">

          <div className="tenit-about-values-header">

            <div>

              <div className="tenit-about-eyebrow">
                <span></span>
                WHAT DRIVES US
              </div>

              <h2 className="tenit-about-section-title">
                Built on expertise.
                <span> Driven by value.</span>
              </h2>

            </div>

            <p>
              Our guiding principles shape the way
              we approach technology, support our
              customers and deliver enterprise solutions.
            </p>

          </div>

          <div className="tenit-about-values-grid">

            {values.map((item, index) => {

              const Icon = item.icon;

              return (

                <article
                  className={`tenit-about-value-card ${item.theme}`}
                  key={item.title}
                >

                  <div className="tenit-about-value-top">

                    <div className="tenit-about-value-icon">
                      <Icon size={28} strokeWidth={1.6} />
                    </div>

                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* ======================================
          SECTION 05 — TECHNOLOGY EXPERTISE
      ====================================== */}

      <section className="tenit-about-expertise">

        <div className="tenit-about-container">

          <div className="tenit-about-expertise-header">

            <div>

              <div className="tenit-about-eyebrow">
                <span></span>
                OUR EXPERTISE
              </div>

              <h2>
                Technology
                <span> without boundaries.</span>
              </h2>

            </div>

            <p>
              A comprehensive range of enterprise
              products and services designed to meet
              evolving business technology requirements.
            </p>

          </div>

          <div className="tenit-about-expertise-grid">

            {expertise.map((item, index) => {

              const Icon = item.icon;

              return (

                <article
                  className="tenit-about-expertise-card"
                  key={item.title}
                >

                  <div className="tenit-about-expertise-top">

                    <Icon size={32} strokeWidth={1.5} />

                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* ======================================
          SECTION 06 — CUSTOMER COMMITMENT
      ====================================== */}

      <section className="tenit-about-commitment">

        <div className="tenit-about-container">

          <div className="tenit-about-commitment-panel">

            <div className="tenit-about-commitment-icon">
              <ShieldCheck size={65} strokeWidth={1.2} />
            </div>

            <div className="tenit-about-commitment-content">

              <div className="tenit-about-eyebrow">
                <span></span>
                OUR COMMITMENT
              </div>

              <h2>
                Your business.
                <span> Our commitment.</span>
              </h2>

              <p>

                Customer satisfaction is at the heart
                of our approach. We aim to deliver
                technology solutions that align with
                business objectives, strengthen IT
                environments and create lasting value.

              </p>

              <Link
                to="/contact"
                className="tenit-about-contact-button"
              >
                Connect With Our Team
                <ArrowUpRight size={20} />
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default A1;