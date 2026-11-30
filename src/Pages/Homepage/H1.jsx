import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ShieldCheck,
  Cloud,
  Network,
  Server,
  CheckCircle2,
} from "lucide-react";

import "./H1.css";

const H1 = () => {
  const capabilities = [
    {
      icon: ShieldCheck,
      title: "Cybersecurity",
      description: "Protect your digital assets",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Enable scalable operations",
    },
    {
      icon: Network,
      title: "Enterprise Networking",
      description: "Connect with confidence",
    },
    {
      icon: Server,
      title: "IT Infrastructure",
      description: "Build resilient IT environments",
    },
  ];

  return (
    <section className="tenit-intro" id="company-intro">

      <div className="tenit-intro-container">

        {/* LEFT SIDE - COMPANY INTRODUCTION */}

        <div className="tenit-intro-content">

          <div className="tenit-intro-eyebrow">
            <span className="tenit-intro-line"></span>
            WHO WE ARE
          </div>

          <h2 className="tenit-intro-title">
            Empowering Businesses.
            <span>
              Engineering the Digital Future.
            </span>
          </h2>

          <p className="tenit-intro-lead">
            Your strategic technology partner for a
            secure, connected and future-ready enterprise.
          </p>

          <p className="tenit-intro-description">
            At TENIT Technology, we help organizations
            navigate the evolving digital landscape through
            integrated IT infrastructure, cybersecurity,
            cloud services and enterprise software solutions.
          </p>

          <p className="tenit-intro-description">
            From optimizing technology investments to
            strengthening digital security, our approach
            combines technical expertise and reliable
            support to help businesses operate efficiently,
            securely and confidently.
          </p>

          {/* COMPANY VALUES */}

          <div className="tenit-intro-values">

            <div className="tenit-intro-value">
              <CheckCircle2 size={18} />
              <span>Security-First Approach</span>
            </div>

            <div className="tenit-intro-value">
              <CheckCircle2 size={18} />
              <span>Customer-Centric Solutions</span>
            </div>

            <div className="tenit-intro-value">
              <CheckCircle2 size={18} />
              <span>Technology Expertise</span>
            </div>

          </div>

          {/* ABOUT US BUTTON */}

          <Link
            to="/about"
            className="tenit-intro-button"
          >
            More About Us

            <ArrowUpRight
              size={20}
              className="tenit-intro-arrow"
            />
          </Link>

        </div>

        {/* RIGHT SIDE - TECHNOLOGY VISUAL */}

        <div className="tenit-intro-visual">

          <div className="tenit-intro-panel">

            <div className="tenit-panel-header">

              <span className="tenit-panel-indicator">
                <span></span>
                INTEGRATED TECHNOLOGY
              </span>

              <span className="tenit-panel-number">
                01 / TENIT
              </span>

            </div>

            {/* CENTRAL SECURITY SHIELD */}

            <div
              className="tenit-shield-stage"
              aria-hidden="true"
            >

              <div className="tenit-shield-glow"></div>

              <div className="tenit-shield-ring ring-one"></div>
              <div className="tenit-shield-ring ring-two"></div>
              <div className="tenit-shield-ring ring-three"></div>

              <span className="tenit-shield-dot dot-one"></span>
              <span className="tenit-shield-dot dot-two"></span>
              <span className="tenit-shield-dot dot-three"></span>
              <span className="tenit-shield-dot dot-four"></span>

              <div className="tenit-shield-center">
                <ShieldCheck strokeWidth={1.3} />
              </div>

            </div>

            <div className="tenit-panel-caption">
              Secure. Scalable. Connected.
            </div>

            {/* TECHNOLOGY CAPABILITIES */}

            <div className="tenit-capabilities-grid">

              {capabilities.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    className="tenit-capability-card"
                    key={item.title}
                  >

                    <div className="tenit-capability-icon">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>

                    <div className="tenit-capability-content">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                  </div>
                );
              })}

            </div>

            <div className="tenit-panel-footer">
              <span></span>
              Built for Enterprise Excellence
              <span></span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default H1;