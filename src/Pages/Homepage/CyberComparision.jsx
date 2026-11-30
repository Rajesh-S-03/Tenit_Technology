import React from "react";
import { Link } from "react-router-dom";

import {
  ShieldCheck,
  ShieldAlert,
  MailWarning,
  CreditCard,
  LockKeyhole,
  Database,
  Users,
  ChevronsRight,
  CircleCheck,
  CircleX,
  Activity,
  Coins,
  ArrowUpRight,
} from "lucide-react";

/* CUSTOMER IMAGES */

import BeforeImage from "../../assets/before.png";
import AfterImage from "../../assets/after.png";

import "./Cybercomparision.css";

/* ==========================================
   BEFORE SERVICE DATA
========================================== */

const beforeFeatures = [
  "Stolen money & unauthorized transactions",
  "Risk of data breach and leakage",
  "Business disruption and financial loss",
];

const beforeAlerts = [
  {
    icon: MailWarning,
    title: "Phishing Alert",
    description: "Suspicious login attempt detected",
  },
  {
    icon: CreditCard,
    title: "Suspicious Transaction",
    description: "- $12,500.00",
    loss: true,
  },
  {
    icon: LockKeyhole,
    title: "Account Breached",
    description: "Your account is at risk!",
  },
];

/* ==========================================
   AFTER SERVICE DATA
========================================== */

const afterFeatures = [
  "Proactive cyber threat detection",
  "Improved transaction and data security",
  "Run your business with greater confidence",
];

const afterAlerts = [
  {
    icon: Activity,
    title: "Threat Monitoring",
    description: "Security checks active",
  },
  {
    icon: ShieldCheck,
    title: "Protection Enabled",
    description: "Security controls active",
  },
  {
    icon: CreditCard,
    title: "Secure Transactions",
    description: "Payment safeguards enabled",
  },
];

/* ==========================================
   CYBERSECURITY BENEFITS
========================================== */

const benefits = [
  {
    icon: ShieldCheck,
    title: "Threat Prevention",
    description: "Reduce exposure to cyber threats.",
    theme: "blue",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Strengthen transaction security.",
    theme: "purple",
  },
  {
    icon: Database,
    title: "Data Protection",
    description: "Safeguard business-critical data.",
    theme: "coral",
  },
  {
    icon: Users,
    title: "Customer Confidence",
    description: "Build trust through better security.",
    theme: "green",
  },
];

/* ==========================================
   REUSABLE ALERT COMPONENT
========================================== */

const AlertCard = ({ alert, secure = false }) => {
  const Icon = alert.icon;

  return (
    <div
      className={`cyber-alert ${
        secure ? "secure-alert" : "danger-alert"
      }`}
    >
      <div className="cyber-alert-icon">
        <Icon size={22} strokeWidth={1.7} />
      </div>

      <div className="cyber-alert-text">
        <strong>{alert.title}</strong>

        <small className={alert.loss ? "cyber-loss" : ""}>
          {alert.description}
        </small>
      </div>

      <span
        className="cyber-alert-dot"
        aria-hidden="true"
      />
    </div>
  );
};

/* ==========================================
   MAIN CYBERSECURITY COMPONENT
========================================== */

const CyberComparision = () => {
  return (
    <section
      className="cyber-section"
      aria-labelledby="cyber-heading"
    >

      {/* BACKGROUND DECORATIONS */}

      <div
        className="cyber-decoration cyber-decoration-one"
        aria-hidden="true"
      />

      <div
        className="cyber-decoration cyber-decoration-two"
        aria-hidden="true"
      />

      <div className="cyber-container">

        {/* ======================================
            SECTION HEADER
        ====================================== */}

        <header className="cyber-header">

          <div className="cyber-badge">
            <ShieldCheck size={23} />
            Cybersecurity Services
          </div>

          <h2 id="cyber-heading">
            Enterprise Cybersecurity for a
            <span> Safer Business</span>
          </h2>

          <p>
            Help protect your business from online theft,
            cyber threats and data loss with enterprise
            cybersecurity solutions from TENIT Technology.
          </p>

        </header>

        {/* ======================================
            BEFORE & AFTER COMPARISON
        ====================================== */}

        <div className="cyber-comparison-grid">

          {/* ====================================
              BEFORE CARD
          ==================================== */}

          <article className="cyber-card cyber-before">

            {/* BEFORE CUSTOMER IMAGE */}

            <img
              src={BeforeImage}
              alt="Illustration of a worried business customer facing online financial fraud"
              className="cyber-customer-image cyber-before-image"
              loading="lazy"
              decoding="async"
            />

            <div
              className="cyber-card-overlay"
              aria-hidden="true"
            />

            {/* BEFORE TEXT */}

            <div className="cyber-card-content">

              <span className="cyber-status cyber-status-before">
                BEFORE
              </span>

              <h3>
                Vulnerable to
                <br />
                Online Theft &
                <br />
                Cyber Fraud
              </h3>

              <ul className="cyber-feature-list">

                {beforeFeatures.map((feature) => (
                  <li key={feature}>
                    <CircleX size={22} />
                    <span>{feature}</span>
                  </li>
                ))}

              </ul>

            </div>

            {/* FLOATING DANGER ALERTS */}

            <div className="cyber-alert-stack">

              {beforeAlerts.map((alert) => (
                <AlertCard
                  key={alert.title}
                  alert={alert}
                />
              ))}

            </div>

            {/* MONEY LOSS WIDGET */}

            <div className="cyber-money-widget">

              <div className="cyber-money-icon">
                <Coins size={30} strokeWidth={1.6} />
              </div>

              <div className="cyber-money-content">

                <strong>
                  Money Being Drained...
                </strong>

                <div className="cyber-progress-track">
                  <div className="cyber-progress-fill" />
                </div>

                <div className="cyber-money-amount">
                  - $25,000.00
                </div>

              </div>

            </div>

          </article>

          {/* ====================================
              TRANSITION ARROW
          ==================================== */}

          <div
            className="cyber-transition"
            aria-hidden="true"
          >
            <ChevronsRight size={37} strokeWidth={2.5} />
          </div>

          {/* ====================================
              AFTER CARD
          ==================================== */}

          <article className="cyber-card cyber-after">

            {/* AFTER CUSTOMER IMAGE */}

            <img
              src={AfterImage}
              alt="Illustration of a confident business customer with improved cybersecurity"
              className="cyber-customer-image cyber-after-image"
              loading="lazy"
              decoding="async"
            />

            <div
              className="cyber-card-overlay"
              aria-hidden="true"
            />

            {/* PREMIUM SECURITY SHIELD */}

            <div
              className="cyber-shield-visual"
              aria-hidden="true"
            >

              <svg
                viewBox="0 0 180 200"
                className="cyber-shield-svg"
                fill="none"
              >

                <defs>

                  <linearGradient
                    id="cyberShieldGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#74c8ff" />
                    <stop offset="50%" stopColor="#c4e5ff" />
                    <stop offset="100%" stopColor="#ab8cff" />
                  </linearGradient>

                </defs>

                <path
                  d="M90 9C112 27 139 36 166 41V96C166 143 135 174 90 193C45 174 14 143 14 96V41C41 36 68 27 90 9Z"
                  fill="rgba(67, 155, 255, 0.13)"
                  stroke="url(#cyberShieldGradient)"
                  strokeWidth="4"
                />

                <path
                  d="M90 25C109 40 132 48 151 52V96C151 133 126 160 90 177C54 160 29 133 29 96V52C48 48 71 40 90 25Z"
                  stroke="#b4dfff"
                  strokeWidth="1.5"
                  opacity="0.65"
                />

                <rect
                  x="59"
                  y="84"
                  width="62"
                  height="56"
                  rx="8"
                  fill="rgba(183, 222, 255, 0.75)"
                  stroke="#e5f4ff"
                  strokeWidth="2"
                />

                <path
                  d="M71 84V70C71 45 109 45 109 70V84"
                  stroke="#e5f4ff"
                  strokeWidth="7"
                  strokeLinecap="round"
                />

                <circle
                  cx="90"
                  cy="105"
                  r="7"
                  fill="#347ac6"
                />

                <path
                  d="M90 110V124"
                  stroke="#347ac6"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

              </svg>

            </div>

            {/* AFTER TEXT CONTENT */}

            <div className="cyber-card-content">

              <span className="cyber-status cyber-status-after">
                AFTER
              </span>

              <h3>
                A More Secure,
                <br />
                Protected &
                <br />
                Confident Business
              </h3>

              <ul className="cyber-feature-list">

                {afterFeatures.map((feature) => (
                  <li key={feature}>
                    <CircleCheck size={22} />
                    <span>{feature}</span>
                  </li>
                ))}

              </ul>

            </div>

            {/* FLOATING SECURITY ALERTS */}

            {/* <div className="cyber-alert-stack">

              {afterAlerts.map((alert) => (
                <AlertCard
                  key={alert.title}
                  alert={alert}
                  secure={true}
                />
              ))}

            </div> */}

            {/* SUCCESS WIDGET */}

            <div className="cyber-success-widget">

              <div className="cyber-success-icon">
                <CircleCheck size={33} />
              </div>

              <div className="cyber-success-text">

                <strong>
                  Transactions Secured
                </strong>

                <small>
                  Payment safeguards active
                </small>

              </div>

              <ShieldCheck
                className="cyber-success-shield"
                size={23}
              />

            </div>

          </article>

        </div>

        {/* ======================================
            CYBERSECURITY BENEFITS
        ====================================== */}

        <div className="cyber-benefits-grid">

          {benefits.map((item) => {

            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className={`cyber-benefit-card ${item.theme}`}
              >

                <div className="cyber-benefit-icon">
                  <Icon size={29} strokeWidth={1.7} />
                </div>

                <div className="cyber-benefit-content">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>

                <ArrowUpRight
                  className="cyber-benefit-arrow"
                  size={16}
                />

              </article>
            );
          })}

        </div>

        <p className="cyber-scenario-note">
          Illustrative cybersecurity scenario, not actual
          customer results. Protection depends on the
          solutions implemented and the threats involved.
        </p>

      </div>
      {/* EXPLORE MORE SERVICES BUTTON */}

<div className="cyber-explore-wrapper">
  <Link
    to="/services"
    className="cyber-explore-btn"
  >
    <span>Explore More Services</span>

    <span className="cyber-explore-icon">
      <ArrowUpRight size={22} strokeWidth={2} />
    </span>
  </Link>
</div>

    </section>
  );
};

export default CyberComparision;