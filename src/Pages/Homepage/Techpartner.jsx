import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import {
  Network,
  ShieldCheck,
  FileKey,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

/* PARTNER LOGOS */

import Commvault from "../../assets/COMMVAULT.webp";
import SonicWall from "../../assets/SONICWALL-logo.webp";
import Fortinet from "../../assets/fortinet-logo.webp";
import Kubernetes from "../../assets/KUBERNETES-logo.webp";
import Suse from "../../assets/SUSE.webp";
import Microsoft365 from "../../assets/microsoft-365-logo.png";
import Azure from "../../assets/MS-AZURE.webp";
import Redhat from "../../assets/RED-HAT.webp";
import Trellix from "../../assets/Trellix-Logo-Black.svg";
import Barracuda from "../../assets/Barracuda.png";

import "./Techpartner.css";

/* ==========================================
   TECHNOLOGY BRANDS
========================================== */

const partners = [
  {
    name: "Commvault",
    logo: Commvault,
  },
  {
    name: "SonicWall",
    logo: SonicWall,
  },
  {
    name: "Fortinet",
    logo: Fortinet,
  },
  {
    name: "Kubernetes",
    logo: Kubernetes,
  },
  {
    name: "SUSE",
    logo: Suse,
  },
  {
    name: "Microsoft 365",
    logo: Microsoft365,
  },
  {
    name: "Microsoft Azure",
    logo: Azure,
  },
  {
    name: "RedHat",
    logo: Redhat,
  },
  {
    name: "Trellix",
    logo: Trellix,
  },
  {
    name: "Barracuda",
    logo: Barracuda,
  },
];

const totalPartners = partners.length;

/* DUPLICATED LOGOS FOR SEAMLESS INFINITE LOOP */

const infinitePartners = [
  ...partners,
  ...partners,
  ...partners,
];

const Techpartner = () => {

  const [position, setPosition] = useState(totalPartners);

  const [animate, setAnimate] = useState(false);

  const [isHovered, setIsHovered] = useState(false);

  const [isFocused, setIsFocused] = useState(false);

  const [isPaused, setIsPaused] = useState(false);

  const moving = useRef(false);
  const timerRef = useRef(null);

  /* ==========================================
     NEXT AND PREVIOUS SLIDE
  ========================================== */

  const moveSlide = useCallback((direction) => {

    if (moving.current) return;

    moving.current = true;

    setAnimate(true);

    setPosition((previous) => previous + direction);

    timerRef.current = setTimeout(() => {

      setAnimate(false);

      setPosition((current) => {

        if (current >= totalPartners * 2) {
          return current - totalPartners;
        }

        if (current < totalPartners) {
          return current + totalPartners;
        }

        return current;

      });

      moving.current = false;

    }, 650);

  }, []);

  /* ==========================================
     AUTO SLIDE — EVERY 3 SECONDS
  ========================================== */

  useEffect(() => {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isHovered || isFocused || isPaused || reducedMotion) {
      return;
    }

    const interval = setInterval(() => {

      moveSlide(1);

    }, 2000);

    return () => clearInterval(interval);

  }, [isHovered, isFocused, isPaused, moveSlide]);

  /* CLEANUP */

  useEffect(() => {

    return () => clearTimeout(timerRef.current);

  }, []);

  /* ACTIVE INDICATOR */

  const activeIndex =
    ((position % totalPartners) + totalPartners) %
    totalPartners;

  return (

    <section
      className="tech-partners"
      aria-labelledby="tech-partners-heading"
    >

      {/* DECORATIVE BACKGROUND */}

      <div
        className="tech-partners-glow glow-left"
        aria-hidden="true"
      />

      <div
        className="tech-partners-glow glow-right"
        aria-hidden="true"
      />

      <div className="tech-partners-container">

        {/* ======================================
            SECTION HEADER
        ====================================== */}

        <header className="tech-partners-header">

          <div className="tech-partners-label">

            <span />

            OUR TECHNOLOGY ECOSYSTEM

            <span />

          </div>

          <h2 id="tech-partners-heading">

            Powering Businesses with 

            <span>
              Leading Technology Brands.
            </span>

          </h2>

          <p>
            Bringing together leading technology brands
            across network products, software licensing
            and enterprise security solutions to support
            modern business needs.
          </p>

        </header>

        {/* ======================================
            BUSINESS CATEGORIES
        ====================================== */}

        <div className="tech-partners-categories">

          <div className="tech-category category-network">

            <Network size={19} strokeWidth={1.8} />

            <span>Network Products</span>

          </div>

          <div className="tech-category category-software">

            <FileKey size={19} strokeWidth={1.8} />

            <span>Software Licenses</span>

          </div>

          <div className="tech-category category-security">

            <ShieldCheck size={19} strokeWidth={1.8} />

            <span>Security Products</span>

          </div>

        </div>

        {/* ======================================
            INFINITE LOGO CAROUSEL
        ====================================== */}

        <div
          className="tech-partners-carousel"
          role="region"
          aria-label="Technology brand carousel"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {

            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocused(false);
            }

          }}
        >

          <div className="tech-partners-viewport">

            <div
              className={`tech-partners-track ${
                animate ? "is-animated" : ""
              }`}
              style={{
                "--slide-position": position,
              }}
            >

              {infinitePartners.map((partner, index) => {

                const isClone =
                  index < totalPartners ||
                  index >= totalPartners * 2;

                return (

                  <article
                    className="tech-partner-card"
                    key={`${partner.name}-${index}`}
                    aria-hidden={isClone ? true : undefined}
                  >

                    <div className="tech-partner-logo">

                      <img
                        src={partner.logo}
                        alt={isClone ? "" : partner.name}
                        loading="lazy"
                        decoding="async"
                        draggable="false"
                      />

                    </div>

                  </article>

                );

              })}

            </div>

          </div>

          {/* ====================================
              CAROUSEL CONTROLS
          ==================================== */}

          <div className="tech-partners-controls">

            {/* PREVIOUS BUTTON */}

            <button
              type="button"
              className="tech-control-btn"
              aria-label="Previous technology brand"
              onClick={() => moveSlide(-1)}
            >

              <ChevronLeft size={21} />

            </button>

            {/* INDICATORS */}

            <div
              className="tech-partners-indicators"
              aria-hidden="true"
            >

              {partners.map((partner, index) => (

                <span
                  key={partner.name}
                  className={`tech-indicator ${
                    activeIndex === index ? "active" : ""
                  }`}
                />

              ))}

            </div>

            {/* NEXT BUTTON */}

            <button
              type="button"
              className="tech-control-btn"
              aria-label="Next technology brand"
              onClick={() => moveSlide(1)}
            >

              <ChevronRight size={21} />

            </button>

            {/* PAUSE / PLAY */}

            {/* <button
              type="button"
              className="tech-control-btn tech-play-btn"
              aria-label={
                isPaused
                  ? "Resume automatic scrolling"
                  : "Pause automatic scrolling"
              }
              onClick={() => setIsPaused((previous) => !previous)}
            >

              {isPaused ? (
                <Play size={16} />
              ) : (
                <Pause size={16} />
              )}

            </button> */}

          </div>

        </div>

        {/* BOTTOM DECORATIVE LINE */}

        <div
          className="tech-partners-bottom-line"
          aria-hidden="true"
        />

      </div>

    </section>

  );
};

export default Techpartner;