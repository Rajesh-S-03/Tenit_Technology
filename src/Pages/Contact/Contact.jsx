import React, { useRef, useState } from "react";

import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Send,
  ArrowUpRight,
  Building2,
  Globe,
} from "lucide-react";

import "./Contact.css";

/* ==========================================
   TENIT TECHNOLOGY — COMPANY DETAILS
========================================== */

const companyDetails = {
  company: "TENIT TECHNOLOGY FZ-LLC",
  phone: "+971568629126",
  email: "info@tenittechnology.com",
  salesEmail: "sales@tenittechnology.com",

  addressLine1: "CWEP2781 Compass Building",

  addressLine2:
    "Al Shohada Road, AL Hamra Industrial Zone-FZ",

  addressLine3:
    "Ras Al Khaimah, United Arab Emirates",

  mapQuery:
    "CWEP2781 Compass Building, Al Shohada Road, AL Hamra Industrial Zone-FZ, Ras Al Khaimah, United Arab Emirates",
};

/* ==========================================
   COMPANY SERVICES
========================================== */

const services = [
  "Software Licenses & Renewals",
  "Network Products",
  "Cyber Security Services",
  "Cloud Services",
  "Security Products",
  "Infrastructure Services",
  "General Enquiry",
];

/* ==========================================
   CONTACT COMPONENT
========================================== */

const Contact = () => {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  /* ==========================================
     HANDLE FORM INPUT
  ========================================== */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ==========================================
     FORM VALIDATION
  ========================================== */

  const validateForm = () => {
    return formRef.current?.reportValidity() ?? false;
  };

  /* ==========================================
     BUILD ENQUIRY MESSAGE
  ========================================== */

  const buildMessage = () => {
    return `Hello TENIT Technology,

I would like to enquire about your products and services.

Name: ${formData.name || "-"}
Company: ${formData.company || "-"}
Email: ${formData.email || "-"}
Phone: ${formData.phone || "-"}
Service Interested In: ${formData.service || "-"}

Message:
${formData.message || "-"}

Thank you.

Sent from the TENIT Technology website.`;
  };

  /* ==========================================
     SEND BY EMAIL
  ========================================== */

  const handleSendEmail = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const subject = encodeURIComponent(
      `Website Enquiry${
        formData.service
          ? ` - ${formData.service}`
          : ""
      }`
    );

    const body = encodeURIComponent(
      buildMessage()
    );

    window.location.href =
      `mailto:${companyDetails.email}?subject=${subject}&body=${body}`;
  };

  /* ==========================================
     SEND BY WHATSAPP
  ========================================== */

  const handleSendWhatsApp = () => {
    if (!validateForm()) return;

    const whatsappNumber =
      companyDetails.phone.replace(/\D/g, "");

    const text = encodeURIComponent(
      buildMessage()
    );

    window.open(
      `https://wa.me/${whatsappNumber}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /* ==========================================
     GOOGLE MAPS
  ========================================== */

  const mapSrc =
    `https://www.google.com/maps?q=${encodeURIComponent(
      companyDetails.mapQuery
    )}&output=embed`;

  const directionLink =
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      companyDetails.mapQuery
    )}`;

  return (
    <main className="tenit-contact-page">

      {/* ==========================================
          SECTION 01 — PREMIUM CONTACT HERO
      ========================================== */}

      <section
        className="tenit-contact-banner"
        aria-labelledby="contact-banner-title"
      >

        <div
          className="tenit-contact-banner-glow"
          aria-hidden="true"
        ></div>

        <div className="tenit-contact-banner-content">

          {/* CONTACT BADGE */}

          <div className="tenit-contact-banner-badge">

            <span aria-hidden="true"></span>

            CONTACT US

          </div>

          {/* MAIN HEADING */}

          <h1 id="contact-banner-title">

            Let's build a smarter

            <span>
              {" "}digital future together.
            </span>

          </h1>

          {/* BANNER DESCRIPTION */}

          <p>

            Connect with our experts for secure,
            scalable and reliable IT solutions.

            <span>
              Your next technology initiative
              starts with a conversation.
            </span>

          </p>

        </div>

      </section>

      {/* ==========================================
          SECTION 02 — CONTACT DETAILS & FORM
      ========================================== */}

      <section className="tenit-contact-hero">

        <div className="tenit-contact-container">

          <div className="tenit-contact-hero-grid">

            {/* ======================================
                LEFT SIDE — CONTACT INFORMATION
            ====================================== */}

            <div className="tenit-contact-hero-content">

              <div className="tenit-contact-eyebrow">

                <span
                  className="tenit-contact-eyebrow-line"
                ></span>

                GET IN TOUCH

              </div>

              <h2 className="tenit-contact-title">

                We're here

                <span> to help.</span>

              </h2>

              <p className="tenit-contact-lead">

                Find the right technology solutions
                for your business with TENIT Technology.

              </p>

              <p className="tenit-contact-subtext">

                Whether you're looking for enterprise
                software licensing, networking products,
                cybersecurity, cloud solutions or IT
                infrastructure support, our team is ready
                to understand your requirements and help
                you move forward with confidence.

              </p>

              <p className="tenit-contact-subtext">

                Reach out through our enquiry form,
                email or WhatsApp to start a conversation
                about your business technology needs.

              </p>

              {/* ======================================
                  CONTACT INFORMATION CARDS
              ====================================== */}

              <div className="tenit-contact-info-grid">

                {/* EMAIL CARD */}

                <article className="tenit-contact-info-card">

                  <div className="tenit-contact-info-icon">

                    <Mail size={21} strokeWidth={1.7} />

                  </div>

                  <div className="tenit-contact-info-content">

                    <span>Email Us</span>

                    <a href={`mailto:${companyDetails.email}`}>

                      {companyDetails.email}

                    </a>

                    <a href={`mailto:${companyDetails.salesEmail}`}>

                      {companyDetails.salesEmail}

                    </a>

                  </div>

                </article>

                {/* PHONE CARD */}

                <article className="tenit-contact-info-card">

                  <div className="tenit-contact-info-icon">

                    <Phone size={21} strokeWidth={1.7} />

                  </div>

                  <div className="tenit-contact-info-content">

                    <span>Call Us</span>

                    <a href={`tel:${companyDetails.phone}`}>

                      +971 56 862 9126

                    </a>

                    <p>
                      Business assistance & enquiries
                    </p>

                  </div>

                </article>

                {/* OFFICE ADDRESS CARD */}

                <article
                  className="tenit-contact-info-card tenit-contact-info-card--wide"
                >

                  <div className="tenit-contact-info-icon">

                    <MapPin size={22} strokeWidth={1.7} />

                  </div>

                  <div className="tenit-contact-info-content">

                    <span>Our Office</span>

                    <p>
                      {companyDetails.company}
                    </p>

                    <p>
                      {companyDetails.addressLine1}
                    </p>

                    <p>
                      {companyDetails.addressLine2}
                    </p>

                    <p>
                      {companyDetails.addressLine3}
                    </p>

                  </div>

                </article>

              </div>

            </div>

            {/* ======================================
                RIGHT SIDE — ENQUIRY FORM
            ====================================== */}

            <div className="tenit-contact-form-wrap">

              <form
                ref={formRef}
                className="tenit-contact-form-card"
                onSubmit={handleSendEmail}
              >

                {/* FORM HEADING */}

                <div className="tenit-contact-form-head">

                  <h2>
                    Send us a message
                  </h2>

                  <p>

                    Tell us about your requirements.
                    Connect with our team directly
                    through email or WhatsApp.

                  </p>

                </div>

                {/* FORM FIELDS */}

                <div className="tenit-contact-form-grid">

                  {/* FULL NAME */}

                  <div className="tenit-contact-field">

                    <label htmlFor="name">

                      Full Name *

                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      maxLength={100}
                      pattern=".*\S.*"
                    />

                  </div>

                  {/* COMPANY NAME */}

                  <div className="tenit-contact-field">

                    <label htmlFor="company">

                      Company Name

                    </label>

                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Your organization"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={handleChange}
                      maxLength={150}
                    />

                  </div>

                  {/* EMAIL ADDRESS */}

                  <div className="tenit-contact-field">

                    <label htmlFor="email">

                      Email Address *

                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email address"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* PHONE NUMBER */}

                  <div className="tenit-contact-field">

                    <label htmlFor="phone">

                      Phone Number

                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={25}
                    />

                  </div>

                  {/* SERVICE DROPDOWN */}

                  <div
                    className="tenit-contact-field tenit-contact-field--full"
                  >

                    <label htmlFor="service">

                      Service Interested In *

                    </label>

                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >

                      <option value="" disabled>

                        Select a service

                      </option>

                      {services.map((service) => (

                        <option
                          key={service}
                          value={service}
                        >

                          {service}

                        </option>

                      ))}

                    </select>

                  </div>

                  {/* MESSAGE FIELD */}

                  <div
                    className="tenit-contact-field tenit-contact-field--full"
                  >

                    <label htmlFor="message">

                      Your Message *

                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      placeholder="Tell us about your business requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      minLength={5}
                      maxLength={2000}
                    ></textarea>

                  </div>

                </div>

                {/* ==================================
                    EMAIL & WHATSAPP BUTTONS
                ================================== */}

                <div className="tenit-contact-form-actions">

                  {/* EMAIL BUTTON */}

                  <button
                    type="submit"
                    className="tenit-contact-btn tenit-contact-btn--primary"
                  >

                    <Send size={18} strokeWidth={1.8} />

                    Send by Email

                  </button>

                  {/* WHATSAPP BUTTON */}

                  <button
                    type="button"
                    className="tenit-contact-btn tenit-contact-btn--whatsapp"
                    onClick={handleSendWhatsApp}
                  >

                    <MessageCircle
                      size={19}
                      strokeWidth={1.8}
                    />

                    Send by WhatsApp

                  </button>

                </div>

                {/* FORM NOTE */}

                <div className="tenit-contact-form-note">

                  <p>

                    Fields marked with * are required.
                    Your enquiry will open in your email
                    application or WhatsApp for you to send.

                  </p>

                </div>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* ==========================================
          SECTION 03 — FULL WIDTH GOOGLE MAP
      ========================================== */}

      <section className="tenit-contact-map-section">

        <div className="tenit-contact-container">

          {/* MAP HEADING */}

          <div className="tenit-contact-map-head">

            <div>

              <div className="tenit-contact-mini-eyebrow">

                <Globe size={17} strokeWidth={1.7} />

                OUR LOCATION

              </div>

              <h2>

                Find us here.

              </h2>

              <p>

                Connect with TENIT Technology at our
                office in Ras Al Khaimah,
                United Arab Emirates.

              </p>

            </div>

          </div>

          {/* ======================================
              MAP CARD
          ====================================== */}

          <div className="tenit-contact-map-card">

            {/* GOOGLE MAP IFRAME */}

            <div className="tenit-contact-map-frame">

              <iframe
                src={mapSrc}
                title="TENIT Technology Office Location"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

            </div>

            {/* ======================================
                ADDRESS & DIRECTIONS STRIP
            ====================================== */}

            <div className="tenit-contact-direction-strip">

              <div className="tenit-contact-direction-left">

                <div className="tenit-contact-direction-badge">

                  <Building2
                    size={22}
                    strokeWidth={1.7}
                  />

                </div>

                <div className="tenit-contact-direction-content">

                  <h3>

                    {companyDetails.company}

                  </h3>

                  <p>

                    {companyDetails.addressLine1},{" "}
                    {companyDetails.addressLine2},{" "}
                    {companyDetails.addressLine3}

                  </p>

                </div>

              </div>

              {/* GET DIRECTIONS BUTTON */}

              <a
                href={directionLink}
                target="_blank"
                rel="noopener noreferrer"
                className="tenit-contact-direction-btn"
              >

                Get Directions

                <ArrowUpRight
                  size={20}
                  strokeWidth={1.8}
                />

              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Contact;