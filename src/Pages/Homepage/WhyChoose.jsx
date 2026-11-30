import React from "react";
import { Link } from "react-router-dom";

import {
  Layers3,
  ShieldCheck,
  Headset,
  ChartNoAxesCombined,
  Handshake,
  TrendingUp,
  Cloud,
  Network,
  Server,
  LockKeyhole,
  ArrowUpRight,
} from "lucide-react";

import "./Whychoose.css";

const features = [
  {
    number: "02",
    icon: ShieldCheck,
    title: "Security First",
    description:
      "Strengthen your digital environment with proactive cybersecurity solutions and a security-focused approach.",
    theme: "blue",
  },
  {
    number: "03",
    icon: Headset,
    title: "Expert Technical Support",
    description:
      "Reliable technical guidance and professional support throughout your technology journey.",
    theme: "purple",
  },
  {
    number: "04",
    icon: ChartNoAxesCombined,
    title: "Commercial Value",
    description:
      "Make smarter technology investments with solutions aligned to your business needs and budget.",
    theme: "coral",
  },
  {
    number: "05",
    icon: Handshake,
    title: "Customer-Centric Approach",
    description:
      "Your requirements and business objectives remain at the centre of our technology approach.",
    theme: "teal",
  },
  {
    number: "06",
    icon: TrendingUp,
    title: "Future-Ready Solutions",
    description:
      "Adapt to evolving business demands with flexible and scalable enterprise IT solutions.",
    theme: "lavender",
  },
];

const WhyChoose = () => {
  return (
    <section
      className="why-tenit"
      aria-labelledby="why-tenit-heading"
    >
      <div
        className="why-tenit-decoration"
        aria-hidden="true"
      />

      <div className="why-tenit-container">

        {/* SECTION HEADER */}

        <header className="why-tenit-header">

          <div className="why-tenit-label">
            <span />
            WHY CHOOSE TENIT
            <span />
          </div>

          <h2 id="why-tenit-heading">
            The right technology.
            <span>The right partner.</span>
          </h2>

          <p>
            Combining technical expertise, integrated
            solutions and customer-focused service
            to move your business forward.
          </p>

        </header>

        {/* PREMIUM BENTO GRID */}

        <div className="why-tenit-grid">

          {/* FEATURE 01 — MAIN SHOWCASE CARD */}

          <article className="why-tenit-main-card">

            <div className="why-tenit-main-top">

              <div className="why-tenit-main-icon">
                <Layers3 size={30} strokeWidth={1.6} />
              </div>

              <span>01 / EXPERTISE</span>

            </div>

            <div className="why-tenit-main-content">

              <h3>
                One Partner.
                <span>Complete IT Solutions.</span>
              </h3>

              <p>
                From software licensing and networking
                to cloud, cybersecurity and enterprise
                infrastructure, TENIT brings your
                technology requirements together
                under one roof.
              </p>

            </div>

            {/* TECHNOLOGY VISUAL */}

            <div
              className="why-tenit-visual"
              aria-hidden="true"
            >

              <div className="why-tenit-ring ring-outer" />
              <div className="why-tenit-ring ring-inner" />

              <div className="why-tenit-connection connection-one" />
              <div className="why-tenit-connection connection-two" />
              <div className="why-tenit-connection connection-three" />
              <div className="why-tenit-connection connection-four" />

              {/* CENTER CORE */}

              <div className="why-tenit-core">
                <ShieldCheck size={42} strokeWidth={1.4} />
                <strong>TENIT</strong>
                <small>TECHNOLOGY</small>
              </div>

              {/* CLOUD NODE */}

              <div className="why-tenit-node node-cloud">
                <Cloud size={27} strokeWidth={1.6} />
                <span>Cloud</span>
              </div>

              {/* SECURITY NODE */}

              <div className="why-tenit-node node-security">
                <LockKeyhole size={27} strokeWidth={1.6} />
                <span>Security</span>
              </div>

              {/* NETWORK NODE */}

              <div className="why-tenit-node node-network">
                <Network size={27} strokeWidth={1.6} />
                <span>Network</span>
              </div>

              {/* INFRASTRUCTURE NODE */}

              <div className="why-tenit-node node-server">
                <Server size={27} strokeWidth={1.6} />
                <span>Infrastructure</span>
              </div>

            </div>

            <div className="why-tenit-main-bottom">
              <span className="why-tenit-indicator" />
              Connected Technology. Unified Approach.
            </div>

          </article>

          {/* REMAINING FEATURE CARDS */}

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className={`why-tenit-card why-${feature.theme}`}
              >

                <div className="why-tenit-card-top">

                  <div className="why-tenit-card-icon">
                    <Icon size={29} strokeWidth={1.7} />
                  </div>

                  <span className="why-tenit-number">
                    {feature.number}
                  </span>

                </div>

                <div className="why-tenit-card-content">

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                </div>

                <div className="why-tenit-card-line" />

              </article>
            );
          })}

        </div>

        {/* BOTTOM CTA */}

        <div className="why-tenit-bottom">

          <p>
            Your business deserves the right
            technology partner.
          </p>

          <Link
            to="/contact"
            className="why-tenit-button"
          >
            <span>Partner With TENIT</span>

            <div className="why-tenit-button-icon">
              <ArrowUpRight size={22} strokeWidth={2} />
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
};

export default WhyChoose;