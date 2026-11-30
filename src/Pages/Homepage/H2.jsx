
import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Network,
  ShieldCheck,
  Cloud,
  Server,
  FileCheck,
  RefreshCw,
} from "lucide-react";

import softwareImage from "../../assets/license.jpg";
import securityImage from "../../assets/securityproduct_h_img.jpg";
import renewalImage from "../../assets/renewal.jpg";

import "./H2.css";

/* ======================================
   SERVICE CARD DATA
====================================== */

const services = [
  {
    id: "01",
    category: "SOFTWARE",
    title: "Software Licensing",
    description:
      "Simplify software procurement with flexible enterprise licensing solutions from trusted global technology providers.",
    image: softwareImage,
    imageAlt: "Enterprise software licensing solutions",
    icon: FileCheck,
    path: "/it-products#software-licensing",
    button: "Explore Licensing",
  },
  {
    id: "02",
    category: "SECURITY",
    title: "Security Products",
    description:
      "Protect your business with advanced security products designed to strengthen your network and safeguard critical data.",
    image: securityImage,
    imageAlt: "Enterprise network security products",
    icon: ShieldCheck,
    path: "/cybersecurity-solutions#security-products",
    button: "Explore Security",
  },
  {
    id: "03",
    category: "RENEWALS",
    title: "License Renewals",
    description:
      "Ensure uninterrupted business operations with timely software renewals, simplified license management and continued support.",
    image: renewalImage,
    imageAlt: "Software license renewal and management",
    icon: RefreshCw,
    path: "/it-products#license-renewals",
    button: "Explore Renewals",
  },
];

const H2 = () => {
  return (
    <section
      className="tenit-h2"
      id="products-services"
      aria-labelledby="tenit-h2-title"
    >
      <div className="tenit-h2-container">

        {/* SECTION HEADER */}

        <div className="tenit-h2-header">

          {/* LEFT SIDE CONTENT */}

          <div className="tenit-h2-heading-wrap">

            <div className="tenit-h2-eyebrow">
              <span aria-hidden="true"></span>
              WHAT WE OFFER
            </div>

            <h2
              className="tenit-h2-title"
              id="tenit-h2-title"
            >
              Technology built for
              <span>your business.</span>
            </h2>

            <h3 className="tenit-h2-subtitle">
              Enterprise Products & Services
            </h3>

            <p className="tenit-h2-subtext">
              From enterprise software licensing and
              networking products to cybersecurity, cloud
              and IT infrastructure, TENIT Technology
              delivers integrated solutions designed
              around your business needs.
            </p>

          </div>

          {/* RIGHT SIDE TECHNOLOGY VISUAL */}

          <div className="tenit-h2-visual">

            <div
              className="tenit-h2-visual-grid"
              aria-hidden="true"
            ></div>

            <div className="tenit-h2-visual-content">

              <div className="tenit-h2-visual-icon">
                <Server
                  size={66}
                  strokeWidth={1.2}
                  aria-hidden="true"
                />
              </div>

              <span>CONNECTED INFRASTRUCTURE</span>

              <h3>Secure. Scalable. Reliable.</h3>

              <div className="tenit-h2-visual-features">

                <div>
                  <ShieldCheck size={18} />
                  Security
                </div>

                <div>
                  <Network size={18} />
                  Networking
                </div>

                <div>
                  <Cloud size={18} />
                  Cloud
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ======================================
            FIXED THREE SERVICE CARDS
        ====================================== */}

        <div
          className="tenit-h2-services"
          aria-labelledby="tenit-h2-services-title"
        >

          <div className="tenit-h2-services-header">

            <div className="tenit-h2-eyebrow">
              <span aria-hidden="true"></span>
              ENTERPRISE TECHNOLOGY
            </div>

            <h3 id="tenit-h2-services-title">
              Powering Your Business Essentials
            </h3>

            <p>
              Trusted products. Seamless procurement.
              Reliable business continuity.
            </p>

          </div>

          <div className="tenit-h2-grid">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  className="tenit-h2-card"
                  key={service.id}
                >

                  {/* CARD IMAGE */}

                  <div className="tenit-h2-card-image">

                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width={800}
                      height={450}
                      loading="lazy"
                      decoding="async"
                    />

                    <div className="tenit-h2-image-overlay"></div>

                    <span className="tenit-h2-card-number">
                      {service.id}
                    </span>

                  </div>

                  {/* CARD BODY */}

                  <div className="tenit-h2-card-content">

                    <div className="tenit-h2-card-meta">

                      <div className="tenit-h2-card-icon">
                        <Icon
                          size={21}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>

                      <span>{service.category}</span>

                    </div>

                    <h4>{service.title}</h4>

                    <p>{service.description}</p>

                    <div className="tenit-h2-card-footer">

                      <Link
                        to={service.path}
                        className="tenit-h2-card-link"
                      >
                        {service.button}

                        <span className="tenit-h2-link-arrow">
                          <ArrowUpRight
                            size={19}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </span>

                      </Link>

                    </div>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

        {/* BOTTOM CONTACT CTA */}

        <div className="tenit-h2-bottom">

          <div className="tenit-h2-bottom-content">

            <h3>
              Find the right technology for your business.
            </h3>

            <p>
              Connect with our team to explore solutions
              aligned with your business requirements.
            </p>

          </div>

          <Link
            to="/contact"
            className="tenit-h2-contact-button"
          >
            Talk to Our Team
            <ArrowUpRight size={19} />
          </Link>

        </div>

      </div>

    </section>
  );
};

export default H2;
