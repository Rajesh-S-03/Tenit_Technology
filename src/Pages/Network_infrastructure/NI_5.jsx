import React from "react";

import {
  ClipboardList,
  Server,
  Layers3,
  CheckCircle2,
  FileCheck,
  CalendarCheck,
  Wallet,
  Headset,
  Clock,
  PackageCheck,
} from "lucide-react";

import ConsultingImage from "../../assets/Services/assessment-consulting.jpg";
import ManagedImage from "../../assets/Services/noc.jpg";
import SolutionsImage from "../../assets/Services/security-solutions.jpg";

import "./NI_5.css";

/* ==========================================
   INFRASTRUCTURE SERVICE CATEGORIES
========================================== */

const serviceGroups = [
  {
    number: "01",
    label: "STRATEGY & PLANNING",
    icon: ClipboardList,
    title: "Strategy & Consulting Services",
    image: ConsultingImage,
    theme: "blue",

    description:
      "Align your IT environment with business objectives through technology assessments, architecture planning and strategic guidance.",

    services: [
      {
        title: "Assessment & Benchmarking",
        description:
          "Review IT performance against established industry practices.",
      },
      {
        title: "Solution Design & Architecture",
        description:
          "Develop technical designs suited to business requirements.",
      },
      {
        title: "Advisory Services",
        description:
          "Guide technology investments and future planning.",
      },
      {
        title: "Technology Selection",
        description:
          "Identify suitable hardware and software solutions.",
      },
      {
        title: "Operations Design & Framework",
        description:
          "Organize IT workflows and operational governance.",
      },
      {
        title: "Hosting Selection & Design",
        description:
          "Plan on-premise, cloud and hybrid hosting environments.",
      },
      {
        title: "EUC Infrastructure Design",
        description:
          "Plan end-user devices, applications and support environments.",
      },
      {
        title: "Process Maturity Model",
        description:
          "Evaluate and improve existing IT processes.",
      },
      {
        title: "Capability Matrix",
        description:
          "Map technology, resources and skills to business needs.",
      },
    ],
  },

  /* INFRASTRUCTURE MANAGED SERVICES */

  {
    number: "02",
    label: "OPERATIONS & MANAGEMENT",
    icon: Server,
    title: "Infrastructure Managed Services",
    image: ManagedImage,
    theme: "purple",

    description:
      "Support business operations through infrastructure implementation, proactive monitoring and flexible technical assistance.",

    services: [
      {
        title: "Design & Deployment",
        description:
          "Implement infrastructure components and complete IT systems.",
      },
      {
        title: "Service Delivery & Support",
        description:
          "Maintain dependable IT service delivery for users.",
      },
      {
        title: "NOC as a Service",
        description:
          "Round-the-clock remote network monitoring and management.",
      },
      {
        title: "Weekly Reporting & Dashboards",
        description:
          "Track infrastructure performance and operational health.",
      },
      {
        title: "Business Continuity & Disaster Recovery",
        description:
          "Prepare IT operations for disruption and recovery.",
      },
      {
        title: "Field Managed Services",
        description:
          "Provide on-site technical support and maintenance.",
      },
      {
        title: "Remote Infrastructure Management",
        description:
          "Monitor and manage IT environments remotely.",
      },
      {
        title: "Core Infrastructure Management",
        description:
          "Manage LAN, WAN, data centers, virtualization, servers, storage and end-user computing.",
      },
    ],
  },

  /* ENTERPRISE TECHNOLOGY SOLUTIONS */

  {
    number: "03",
    label: "ENTERPRISE TECHNOLOGY",
    icon: Layers3,
    title: "Enterprise Technology Solutions",
    image: SolutionsImage,
    theme: "coral",

    description:
      "Access hardware, software and enterprise applications required to build and maintain modern IT environments.",

    services: [
      {
        title: "Hardware & Software Solutions",
        description:
          "Supply and support physical equipment and software applications.",
      },
      {
        title: "Enterprise Devices",
        description:
          "Networking, security, servers, storage, backup and mobility equipment.",
      },
      {
        title: "ERP & CRM Applications",
        description:
          "Implementation and support for enterprise business applications.",
      },
      {
        title: "Enterprise Software",
        description:
          "Operating systems, office software, network management, device management and virtualization.",
      },
    ],
  },
];

/* ==========================================
   INFRASTRUCTURE LICENSING BENEFITS
========================================== */

const benefits = [
  {
    icon: PackageCheck,
    title: "Complete Vendor Coverage",
    description:
      "Simplify software procurement across vendor platforms.",
  },
  {
    icon: FileCheck,
    title: "Simplified Compliance",
    description:
      "Track software usage and license requirements.",
  },
  {
    icon: CalendarCheck,
    title: "Timely Renewals",
    description:
      "Proactively manage important renewal deadlines.",
  },
  {
    icon: Wallet,
    title: "Cost & Budget Optimization",
    description:
      "Select suitable licensing options for business budgets.",
  },
  {
    icon: Headset,
    title: "Access to Live Support",
    description:
      "Receive guidance on complex software licensing requirements.",
  },
  {
    icon: Clock,
    title: "Reduced Administrative Costs",
    description:
      "Reduce internal effort spent on license administration.",
  },
];

/* ==========================================
   MAIN COMPONENT
========================================== */

const N_I5 = () => {
  return (
    <section
      className="ni4-section"
      id="infrastructure-capabilities"
    >

      <div className="ni4-container">

        {/* SECTION HEADER */}

        <header className="ni4-header">

          <div className="ni4-eyebrow">
            <span />
            OUR INFRASTRUCTURE CAPABILITIES
            <span />
          </div>

          <h2>
            From Strategy to Execution.
            <span>Complete IT Solutions.</span>
          </h2>

          <p>
            Comprehensive infrastructure services across
            consulting, managed IT operations and
            enterprise technology solutions.
          </p>

        </header>

        {/* ======================================
            THREE INDIVIDUAL SERVICE GROUPS
        ====================================== */}

        <div className="ni4-service-groups">

          {serviceGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <article
                key={group.number}
                className={`ni4-service-group ni4-${group.theme}`}
              >

                {/* IMAGE AND INTRODUCTION */}

                <div
                  className={`ni4-group-intro ${
                    index % 2 !== 0 ? "ni4-reverse" : ""
                  }`}
                >

                  <div className="ni4-group-image">

                    <img
                      src={group.image}
                      alt={group.title}
                      loading="lazy"
                      decoding="async"
                    />

                    <div className="ni4-image-overlay" />

                    <span className="ni4-image-number">
                      {group.number}
                    </span>

                  </div>

                  <div className="ni4-group-content">

                    <div className="ni4-group-icon">
                      <Icon size={28} strokeWidth={1.6} />
                    </div>

                    <span className="ni4-group-label">
                      {group.label}
                    </span>

                    <h3>{group.title}</h3>

                    <p>{group.description}</p>

                  </div>

                </div>

                {/* DETAILED CAPABILITY CARDS */}

                <div className="ni4-capabilities-grid">

                  {group.services.map((service) => (
                    <div
                      className="ni4-capability-card"
                      key={service.title}
                    >

                      <CheckCircle2
                        size={19}
                        strokeWidth={1.7}
                      />

                      <div>
                        <h4>{service.title}</h4>
                        <p>{service.description}</p>
                      </div>

                    </div>
                  ))}

                </div>

              </article>
            );
          })}

        </div>

        {/* ======================================
            BUSINESS & LICENSING BENEFITS
        ====================================== */}

        <section className="ni4-benefits-section">

          <header className="ni4-header">

            <div className="ni4-eyebrow">
              <span />
              THE TENIT ADVANTAGE
              <span />
            </div>

            <h2>
              Business Benefits.
              <span>Smarter Technology Investments.</span>
            </h2>

            <p>
              Simplify software procurement, licensing,
              renewals and administration as part of your
              enterprise IT requirements.
            </p>

          </header>

          <div className="ni4-benefits-grid">

            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="ni4-benefit-card"
                >

                  <div className="ni4-benefit-top">

                    <div className="ni4-benefit-icon">
                      <Icon size={24} strokeWidth={1.7} />
                    </div>

                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  <h3>{benefit.title}</h3>

                  <p>{benefit.description}</p>

                  <div className="ni4-benefit-line" />

                </article>
              );
            })}

          </div>

        </section>

      </div>

    </section>
  );
};

export default N_I5;