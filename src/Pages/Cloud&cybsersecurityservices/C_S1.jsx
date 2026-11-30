import React from "react";
import "./C_S1.css";
import C_S1hero from "../../assets/Services/managed-cloud.jpg"

const C_S1 = () => {
  return (
    <section className="cs1-section">

      {/* ======================================
          HERO CONTENT
      ====================================== */}

      <div className="cs1-container">

        <div className="cs1-content">

          <div className="cs1-eyebrow">
            <span className="cs1-indicator"></span>
            ENTERPRISE TECHNOLOGY SERVICES
          </div>

          <h1>
            Secure Your Business.
            <span>Transform Your Cloud.</span>
          </h1>

          <p>
            Empowering enterprises with advanced cyber security
            and scalable cloud solutions to build a secure,
            resilient and future-ready digital environment.
          </p>

          {/* Service Labels */}

          <div className="cs1-service-labels">

            <div className="cs1-service-label">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path d="M12 2L21 6V12C21 17 12 22 12 22S3 17 3 12V6L12 2Z" />
                <path d="M8 12L11 15L16 9" />
              </svg>

              <span>Cyber Security</span>
            </div>

            <div className="cs1-service-label">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path d="M6 19A5 5 0 0 1 5 9A7 7 0 0 1 18 8A5.5 5.5 0 0 1 18 19Z" />
              </svg>

              <span>Cloud Services</span>
            </div>

          </div>

        </div>

        {/* ======================================
            HERO IMAGE
        ====================================== */}

        <div className="cs1-image-wrapper">

          <img
            src={C_S1hero}
            alt="IT professional managing enterprise data center infrastructure"
            className="cs1-hero-image"
            fetchPriority="high"
          />

          <div className="cs1-image-overlay"></div>

          <div className="cs1-image-caption">
            <span>SECURE. CONNECTED. RESILIENT.</span>
            <p>Technology built for tomorrow.</p>
          </div>

        </div>

      </div>

      {/* ======================================
          BOTTOM SERVICE HIGHLIGHTS
      ====================================== */}

      <div className="cs1-highlights">

        <div className="cs1-highlight">
          <span>01</span>
          <div>
            <h3>Secure Infrastructure</h3>
            <p>Protect your digital ecosystem</p>
          </div>
        </div>

        <div className="cs1-highlight">
          <span>02</span>
          <div>
            <h3>Scalable Solutions</h3>
            <p>Accelerate cloud transformation</p>
          </div>
        </div>

        <div className="cs1-highlight">
          <span>03</span>
          <div>
            <h3>Business Resilience</h3>
            <p>Enable operational continuity</p>
          </div>
        </div>

      </div>

    </section>
  );
};

export default C_S1;