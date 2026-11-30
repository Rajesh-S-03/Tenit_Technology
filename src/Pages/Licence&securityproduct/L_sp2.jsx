
import React from "react";

import {
  CheckCircle2,
  Layers,
  ShieldCheck,
  CalendarCheck,
  Coins,
  Headset,
  Settings,
} from "lucide-react";

import licensingImage from "../../assets/license.jpg";
import renewalImage from "../../assets/renewal.jpg";
import RedHat from "../../assets/RED-HAT.webp"

import microsoftLogo from "../../assets/microsoft-365-logo.png";
import vmwareLogo from "../../assets/vmwarelogo.jpeg";
import awsLogo from "../../assets/aws.jpeg";
import omnissa from "../../assets/omnissa.jpeg";
import Veeam from "../../assets/veeam.jpeg";
import Suse from "../../assets/SUSE.webp"
import Kuber from "../../assets/KUBERNETES-logo.webp"
import Azure from "../../assets/MS-AZURE.webp"
import commvault from "../../assets/COMMVAULT.webp"
import cohe from "../../assets/cohe.jpeg"
import rubrik from "../../assets/rubrik.jpeg"
import quest from "../../assets/quest.jpeg"
import acronis from "../../assets/acronis.jpeg"

import "./L_sp2.css";

/* ==========================================
   SOFTWARE LICENSING FEATURES
========================================== */

const licensingFeatures = [
  "Genuine enterprise software licenses",
  "Flexible and scalable licensing options",
  "Vendor-aligned procurement support",
];

/* ==========================================
   LICENSE RENEWAL FEATURES
========================================== */

const renewalFeatures = [
  "Proactive renewal planning",
  "Uninterrupted business operations",
  "Renewal planning and cost management",
];

/* ==========================================
   TECHNOLOGY PARTNERS
========================================== */

const partners = [
  {
    name: "Microsoft 365",
    logo: microsoftLogo,
  },
  {
    name: "VMware",
    logo: vmwareLogo,
  },
  {
    name: "AWS",
    logo: awsLogo,
  },
    {
    name: "RedHat",
    logo: RedHat,
  },
  {
    name: "Omnissa",
    logo: omnissa,
  },
  {
    name: "Veeam",
    logo: Veeam,
  },
   {
    name: "Suse",
    logo: Suse,
  },
    {
    name: "Kuber",
    logo: Kuber,
  },
     {
    name: "Azure",
    logo: Azure,
  },
     {
    name: "Commvault",
    logo: commvault,
  },
       {
    name: "Cohesity",
    logo: cohe,
  },
  {
     name: "rubrik",
    logo: rubrik,
  },
    {
     name: "Quest",
    logo: quest,
  },
      {
     name: "Acronis",
    logo: acronis,
  }
];

/* ==========================================
   BENEFITS OF TENIT TECHNOLOGY
========================================== */

const benefits = [
  {
    id: "01",
    icon: Layers,
    title: "Complete Vendor Coverage",
    description:
      "Access a wide range of leading software brands through a single technology provider.",
  },
  {
    id: "02",
    icon: ShieldCheck,
    title: "Simplified Compliance",
    description:
      "Manage software licensing requirements with the right licenses and up-to-date agreements.",
  },
  {
    id: "03",
    icon: CalendarCheck,
    title: "Timely Renewals",
    description:
      "Maintain business continuity with proactive renewal planning and timely license updates.",
  },
  {
    id: "04",
    icon: Coins,
    title: "Cost Optimization",
    description:
      "Maximize the value of your software investments with suitable licensing plans and pricing.",
  },
  {
    id: "05",
    icon: Headset,
    title: "Expert Licensing Guidance",
    description:
      "Make informed technology decisions with professional advice tailored to your business needs.",
  },
  {
    id: "06",
    icon: Settings,
    title: "Reduced Administrative Workload",
    description:
      "Simplify software procurement and renewal management so your team can focus on core business operations.",
  },
];

/* ==========================================
   MAIN COMPONENT
========================================== */

const L_sp2 = () => {
  return (
    <section className="lsp2">

      {/* ======================================
          01 — SOFTWARE LICENSING
      ====================================== */}

      <section
        className="lsp2-service lsp2-licensing"
        id="software-licensing"
        aria-labelledby="lsp2-licensing-title"
      >
        <div className="lsp2-container lsp2-split">

          {/* LEFT SIDE IMAGE */}

          <div className="lsp2-image-wrap">
            <img
              src={licensingImage}
              alt="Enterprise software licensing and procurement"
              width={1000}
              height={560}
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* RIGHT SIDE CONTENT */}

          <div className="lsp2-content">

            <div className="lsp2-eyebrow">
              <span aria-hidden="true"></span>
              SOFTWARE SOLUTIONS
            </div>

            <h2 id="lsp2-licensing-title">
              Software Licensing
            </h2>

            <p className="lsp2-description">
              Find the right software for your business
              with streamlined procurement and expert
              licensing guidance. TENIT Technology helps
              organizations source suitable software
              licenses from leading technology vendors,
              aligned with their operational requirements
              and business objectives.
            </p>

            <ul className="lsp2-feature-list">

              {licensingFeatures.map((feature) => (
                <li key={feature}>

                  <CheckCircle2
                    size={21}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                  <span>{feature}</span>

                </li>
              ))}

            </ul>

          </div>

        </div>
      </section>

      {/* ======================================
          02 — LICENSE RENEWALS
      ====================================== */}

      <section
        className="lsp2-service lsp2-renewals"
        id="license-renewals"
        aria-labelledby="lsp2-renewal-title"
      >
        <div className="lsp2-container lsp2-split lsp2-split-reverse">

          {/* LEFT SIDE CONTENT */}

          <div className="lsp2-content">

            <div className="lsp2-eyebrow">
              <span aria-hidden="true"></span>
              LICENSE MANAGEMENT
            </div>

            <h2 id="lsp2-renewal-title">
              License Renewals
            </h2>

            <p className="lsp2-description">
              Keep your essential software active with
              proactive renewal planning and simplified
              license management. We help businesses
              manage renewal requirements, reduce
              administrative complexity and optimize
              software expenditure while supporting
              operational continuity.
            </p>

            <ul className="lsp2-feature-list">

              {renewalFeatures.map((feature) => (
                <li key={feature}>

                  <CheckCircle2
                    size={21}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />

                  <span>{feature}</span>

                </li>
              ))}

            </ul>

          </div>

          {/* RIGHT SIDE IMAGE */}

          <div className="lsp2-image-wrap">
            <img
              src={renewalImage}
              alt="Software license renewal and management"
              width={1000}
              height={560}
              loading="lazy"
              decoding="async"
            />
          </div>

        </div>
      </section>

      {/* ======================================
          03 — TECHNOLOGY PARTNERS
      ====================================== */}

      <section
        className="lsp2-partners"
        aria-labelledby="lsp2-partners-title"
      >
        <div className="lsp2-container">

          <div className="lsp2-section-heading">

            <div className="lsp2-eyebrow lsp2-eyebrow-center">
              <span aria-hidden="true"></span>
              OUR ECOSYSTEM
              <span aria-hidden="true"></span>
            </div>

            <h2 id="lsp2-partners-title">
              Our Technology Partners
            </h2>

            <p>
              Leading global technology brands that
              support reliable, secure and scalable
              software solutions for modern businesses.
            </p>

          </div>

          {/* HORIZONTAL LOGO SHOWCASE */}

          <div className="lsp2-partner-grid">

            {partners.map((partner) => (
              <div
                className="lsp2-partner-item"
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

        </div>
      </section>

      {/* ======================================
          04 — BENEFITS OF TENIT TECHNOLOGY
      ====================================== */}

      <section
        className="lsp2-benefits"
        aria-labelledby="lsp2-benefits-title"
      >
        <div className="lsp2-container">

          <div className="lsp2-section-heading">

            <div className="lsp2-eyebrow lsp2-eyebrow-center">
              <span aria-hidden="true"></span>
              WHY CHOOSE US
              <span aria-hidden="true"></span>
            </div>

            <h2 id="lsp2-benefits-title">
              Benefits of TENIT Technology
            </h2>

            <p>
              More than software supply — we help you
              manage, optimize and maximize the value
              of your technology investments.
            </p>

          </div>

          {/* SIX BENEFITS — BORDER BASED LAYOUT */}

          <div className="lsp2-benefits-grid">

            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  className="lsp2-benefit-item"
                  key={benefit.id}
                >

                  <div className="lsp2-benefit-icon">
                    <Icon
                      size={30}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="lsp2-benefit-content">

                    <span className="lsp2-benefit-number">
                      {benefit.id}
                    </span>

                    <h3>{benefit.title}</h3>

                    <p>{benefit.description}</p>

                  </div>

                </article>
              );
            })}

          </div>

        </div>
      </section>

    </section>
  );
};

export default L_sp2;
