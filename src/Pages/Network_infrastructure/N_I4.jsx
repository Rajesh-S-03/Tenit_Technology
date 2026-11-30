import React from "react";
import {
  ClipboardList,
  Layers3,
  Activity,
  Server,
  ShieldCheck,
  ArrowDownRight,
} from "lucide-react";

import InfrastructureImage from "../../assets/Services/infrastructureconsulting.jpg";

import "./NI4.css";

/* ==========================================
   INFRASTRUCTURE SERVICE PROCESS
========================================== */

const processes = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Plan",
    description: "Strategy & Consulting",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Deploy",
    description: "Design & Implementation",
  },
  {
    number: "03",
    icon: Activity,
    title: "Manage",
    description: "Monitoring & Support",
  },
];

/* ==========================================
   INFRASTRUCTURE INTRODUCTION
========================================== */

const N_I4 = () => {
  return (
    <section
      className="ni3-infrastructure"
      id="infrastructure-services"
    >
      <div className="ni3-infra-decoration" />

      <div className="ni3-infra-container">

        {/* SERVICE IDENTIFICATION */}

        <div className="ni3-infra-section-label">
          <span>02</span>
          <div />
          INFRASTRUCTURE SERVICES
        </div>

        {/* MAIN CONTENT */}

        <div className="ni3-infra-layout">

          {/* LEFT SIDE CONTENT */}

          <div className="ni3-infra-content">

            <div className="ni3-infra-eyebrow">
              <Server size={17} />
              ENTERPRISE IT INFRASTRUCTURE
            </div>

            <h2>
              Stronger Infrastructure.
              <span>
                Smarter Business Operations.
              </span>
            </h2>

            <p>
              Build a reliable, secure and efficient IT
              environment with TENIT's comprehensive
              infrastructure services. From strategic
              consulting and deployment to ongoing
              management, our team supports your business
              both remotely and on-site.
            </p>

            <div className="ni3-infra-features">

              <div>
                <ShieldCheck size={19} />
                Secure IT Environments
              </div>

              <div>
                <Activity size={19} />
                24/7 Managed Support
              </div>

            </div>

            <a
              href="#infrastructure-capabilities"
              className="ni3-infra-scroll"
            >
              <span>
                <ArrowDownRight size={21} />
              </span>

              Discover Our Capabilities
            </a>

          </div>

          {/* RIGHT SIDE IMAGE */}

          <div className="ni3-infra-visual">

            <div className="ni3-infra-image-frame">

              <img
                src={InfrastructureImage}
                alt="IT infrastructure engineer in an enterprise data center"
                loading="lazy"
                decoding="async"
              />

              <div className="ni3-infra-image-overlay" />

            </div>

            <div className="ni3-infra-floating-card">

              <div className="ni3-infra-floating-icon">
                <Activity size={27} />
              </div>

              <div>
                <strong>Infrastructure Management</strong>
                <small>
                  Designed for operational reliability
                </small>
              </div>

            </div>

          </div>

        </div>

        {/* ======================================
            PLAN — DEPLOY — MANAGE
        ====================================== */}

        <div className="ni3-infra-process">

          {processes.map((process) => {
            const Icon = process.icon;

            return (
              <article
                className="ni3-infra-process-card"
                key={process.number}
              >

                <div className="ni3-infra-process-icon">
                  <Icon size={27} strokeWidth={1.6} />
                </div>

                <div className="ni3-infra-process-text">
                  <h3>{process.title}</h3>
                  <p>{process.description}</p>
                </div>

                <span className="ni3-infra-process-number">
                  {process.number}
                </span>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default N_I4;