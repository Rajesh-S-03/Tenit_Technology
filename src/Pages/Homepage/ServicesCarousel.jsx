import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./ServicesCarousel.css";

/* ==========================================
   SERVICE CARD IMAGE IMPORTS
========================================== */

import assessmentImg from "../../assets/services/assessment-consulting.jpg";
import migrationImg from "../../assets/Services/cloud-migration.jpg";
import integrationImg from "../../assets/services/security-integration.jpg";
import optimizationImg from "../../assets/services/cloud-optimization.jpg";
import securityImg from "../../assets/services/security-solutions.jpg";
import cloudSecurityImg from "../../assets/services/cloud-security.jpg";
import managedSecurityImg from "../../assets/services/managed-security.jpg";
import managedCloudImg from "../../assets/services/managed-cloud.jpg";



const CYBER_LINK = "/cloud-cybersecurity";
const CLOUD_LINK = "/cloud-cybersecurity";

/* ==========================================
   02. SERVICES DATA
========================================== */

/* ==========================================
   SERVICES DATA WITH IMAGES
========================================== */

const services = [
  {
    id: 1,
    category: "Cyber Security",
    title: "Assessment & Consulting",
    description:
      "Identify vulnerabilities, assess risks and strengthen your enterprise security through expert consulting and compliance assessments.",
    image: assessmentImg,
    link: CYBER_LINK,
  },
  {
    id: 2,
    category: "Cloud Services",
    title: "Cloud Migration & Deployment",
    description:
      "Transform your IT infrastructure with secure cloud migration, architecture planning and hybrid cloud deployment.",
    image: migrationImg,
    link: CLOUD_LINK,
  },
  {
    id: 3,
    category: "Cyber Security",
    title: "Transformation & Integration",
    description:
      "Build a unified security ecosystem through SOC setup, security architecture and intelligent technology integration.",
    image: integrationImg,
    link: CYBER_LINK,
  },
  {
    id: 4,
    category: "Cloud Services",
    title: "Cloud Optimization",
    description:
      "Improve cloud performance, optimize operational costs and accelerate scalability through efficient resource management.",
    image: optimizationImg,
    link: CLOUD_LINK,
  },
  {
    id: 5,
    category: "Cyber Security",
    title: "Advanced Security Solutions",
    description:
      "Protect your business against malware, ransomware, data leakage and evolving network security threats.",
    image: securityImg,
    link: CYBER_LINK,
  },
  {
    id: 6,
    category: "Cloud Services",
    title: "Cloud Security",
    description:
      "Safeguard cloud environments with identity management, data protection and proactive incident response strategies.",
    image: cloudSecurityImg,
    link: CLOUD_LINK,
  },
  {
    id: 7,
    category: "Cyber Security",
    title: "Managed Security Services",
    description:
      "Strengthen operational resilience with 24/7 security monitoring, vulnerability assessments and security management.",
    image: managedSecurityImg,
    link: CYBER_LINK,
  },
  {
    id: 8,
    category: "Cloud Services",
    title: "Managed Cloud Services",
    description:
      "Ensure reliable cloud operations through continuous monitoring, automation, performance management and disaster recovery.",
    image: managedCloudImg,
    link: CLOUD_LINK,
  },
];

/* ==========================================
   03. SERVICE ICON ILLUSTRATIONS
========================================== */

const iconPaths = {
  shield:
    "M12 2 21 6v6c0 5-9 10-9 10S3 17 3 12V6l9-4ZM8 12l3 3 5-6",

  cloud:
    "M6 19a5 5 0 0 1-1-10 7 7 0 0 1 13-1 5.5 5.5 0 0 1 0 11H6Z M12 16V9m-3 3 3-3 3 3",

  network:
    "M9 2h6v6H9z M2 16h6v6H2z M16 16h6v6h-6z M12 8v4M5 16v-4h14v4",

  chart:
    "M3 3v18h18 M7 16l5-6 4 3 5-8 M16 5h5v5",

  lock:
    "M5 10h14v11H5z M8 10V6a4 4 0 0 1 8 0v4 M12 14v3",

  cloudLock:
    "M6 17a5 5 0 0 1-1-10 7 7 0 0 1 13-1 5 5 0 0 1 3 8 M10 15h10v8H10z M13 15v-2a2 2 0 0 1 4 0v2",

  monitor:
    "M2 3h20v15H2z M8 22h8 M12 18v4 M5 11h3l2-4 4 7 2-3h3",

  server:
    "M3 3h18v7H3z M3 14h18v7H3z M7 6.5h.01 M7 17.5h.01 M12 6.5h5 M12 17.5h5",
};

const ServiceIcon = ({ type }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={iconPaths[type]} />
  </svg>
);

/* ==========================================
   04. CAROUSEL COMPONENT
========================================== */

const ServicesCarousel = () => {
  const trackRef = useRef(null);
  const activeRef = useRef(0);
  const manualUntil = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [touching, setTouching] = useState(false);

  const total = services.length;

  // Duplicate cards for seamless infinite scrolling

  const repeatedServices = [
    ...services,
    ...services,
    ...services,
  ];

  /* ==========================================
     05. CAROUSEL WIDTH CALCULATION
  ========================================== */

  const getLoopWidth = () => {
    const track = trackRef.current;

    if (!track || !track.children[total]) return 0;

    return (
      track.children[total].getBoundingClientRect().left -
      track.children[0].getBoundingClientRect().left
    );
  };

  /* ==========================================
     06. SEAMLESS INFINITE LOOP
  ========================================== */

  const normalize = (track, width) => {
    if (!width) return;

    const x = track.scrollLeft;

    if (x < width || x >= width * 2) {
      track.scrollLeft =
        width + ((x % width) + width) % width;
    }
  };

  /* ==========================================
     07. PAGINATION TRACKING
  ========================================== */

  const handleScroll = () => {
    const track = trackRef.current;
    const width = getLoopWidth();

    if (!track || !width) return;

    const index =
      Math.round(track.scrollLeft / (width / total)) %
      total;

    if (activeRef.current !== index) {
      activeRef.current = index;
      setActiveIndex(index);
    }
  };

  /* ==========================================
     08. INITIAL POSITION & RESPONSIVE RESIZING
  ========================================== */

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    const alignTrack = () => {
      const width = getLoopWidth();

      if (width) {
        track.scrollLeft =
          width + (activeRef.current * width) / total;
      }
    };

    alignTrack();

    const observer = new ResizeObserver(alignTrack);

    observer.observe(track);

    return () => observer.disconnect();
  }, [total]);

  /* ==========================================
     09. CONTINUOUS INFINITE AUTO SCROLLING
  ========================================== */

  useEffect(() => {
    const track = trackRef.current;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!track || hovered || focused || paused || touching)
      return;

    // Carousel speed — pixels per second

    const SPEED = 45;

    let frameId;
    let lastTime = null;
    let remainder = 0;

    const animate = (now) => {
      const elapsed =
        lastTime === null
          ? 0
          : Math.min(now - lastTime, 50);

      lastTime = now;

      if (
        !motion.matches &&
        !document.hidden &&
        now >= manualUntil.current
      ) {
        const width = getLoopWidth();

        if (width) {
          remainder += (SPEED * elapsed) / 1000;

          const pixels = Math.floor(remainder);

          if (pixels > 0) {
            track.scrollLeft += pixels;
            remainder -= pixels;
          }

          normalize(track, width);
        }
      } else {
        remainder = 0;
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [hovered, focused, paused, touching]);

  /* ==========================================
     10. LEFT & RIGHT ARROW NAVIGATION
  ========================================== */

  const getBehavior = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "instant"
      : "smooth";

  const moveSlide = (direction) => {
    const track = trackRef.current;
    const width = getLoopWidth();

    if (!track || !width) return;

    manualUntil.current = performance.now() + 800;

    normalize(track, width);

    track.scrollBy({
      left: (direction * width) / total,
      behavior: getBehavior(),
    });
  };

  /* ==========================================
     11. PAGINATION DOT NAVIGATION
  ========================================== */

  const goToSlide = (index) => {
    const track = trackRef.current;
    const width = getLoopWidth();

    if (!track || !width) return;

    manualUntil.current = performance.now() + 1000;

    normalize(track, width);

    track.scrollTo({
      left: width + (index * width) / total,
      behavior: getBehavior(),
    });
  };

  /* ==========================================
     12. SECTION UI
  ========================================== */

  return (
    <section
      className="tsc-section"
      aria-label="Cyber security and cloud services"
      onFocusCapture={(event) => {
        setFocused(event.target.matches(":focus-visible"));
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      <div className="tsc-container">

        {/* ======================================
            SECTION HEADING
        ====================================== */}

        <div className="tsc-heading">
          <span className="tsc-eyebrow">
            SECURE • TRANSFORM • SCALE
          </span>

          <h2>
            Intelligent IT Solutions for a
            <span> Connected Future</span>
          </h2>

          <p>
            Strengthen your digital security, modernize your
            infrastructure and accelerate business growth with
            our enterprise-ready technology services.
          </p>
        </div>

        {/* ======================================
            CAROUSEL WRAPPER
        ====================================== */}

        <div className="tsc-carousel">

          {/* Left Arrow */}

          <button
            type="button"
            className="tsc-arrow tsc-prev"
            onClick={() => moveSlide(-1)}
            aria-label="Previous service"
          >
            &#10094;
          </button>

          {/* ======================================
              INFINITE MOVING SERVICE CARDS
          ====================================== */}

          <div
            className="tsc-track"
            ref={trackRef}
            onScroll={handleScroll}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onTouchStart={() => setTouching(true)}
            onTouchEnd={() => {
              manualUntil.current = performance.now() + 900;
              setTouching(false);
            }}
            onTouchCancel={() => setTouching(false)}
          >
            {repeatedServices.map((service, index) => {
              const isClone =
                index < total || index >= total * 2;

              return (
                <article
                  className="tsc-card"
                  key={`${service.id}-${index}`}
                  aria-hidden={isClone ? true : undefined}
                >

               {/* ======================================
    SERVICE CARD IMAGE
====================================== */}

<div className="tsc-visual">

  <img
    src={service.image}
    alt={service.title}
    className="tsc-service-image"
    decoding="async"
    draggable={false}
  />

  <div className="tsc-image-overlay" />

  <span className="tsc-card-number">
    {String(service.id).padStart(2, "0")}
  </span>

  <span className="tsc-image-category">
    {service.category}
  </span>

</div>

                  {/* Card Content */}

                  <div className="tsc-content">
                    <span className="tsc-category">
                      <span className="tsc-category-dot" />

                      {service.category}
                    </span>

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                    {/* Explore Services Button */}

                   {/* ======================================
    EXPLORE SERVICES BUTTON
====================================== */}

<Link
  to={service.link}
  className="tsc-explore"
  tabIndex={isClone ? -1 : 0}
>
  Explore Services

  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
</Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Arrow */}

          <button
            type="button"
            className="tsc-arrow tsc-next"
            onClick={() => moveSlide(1)}
            aria-label="Next service"
          >
            &#10095;
          </button>
        </div>

        {/* ======================================
            PAGINATION DOTS & PAUSE CONTROL
        ====================================== */}

        <div className="tsc-pagination">
          {services.map((service, index) => (
            <button
              type="button"
              key={service.id}
              className={`tsc-dot ${
                activeIndex === index ? "tsc-active" : ""
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to ${service.title}`}
              aria-current={activeIndex === index}
            />
          ))}

          {/* Play / Pause Button */}

          <button
            type="button"
            className="tsc-pause"
            onClick={() =>
              setPaused((previous) => !previous)
            }
            aria-label={
              paused ? "Resume autoplay" : "Pause autoplay"
            }
          >
            {paused ? "▶" : "Ⅱ"}
          </button>
        </div>

      </div>
    </section>
  );
};

export default ServicesCarousel;