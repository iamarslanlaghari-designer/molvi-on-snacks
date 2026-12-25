
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

const PHONE = "923000000000";
const EMAIL = "info@example.com";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("General Enquiry");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const text = `
Hello Molvi On Snacks!

Name: ${name}
Phone: ${phone}
Subject: ${subject}

Message:
${message}
    `.trim();

    window.open(
      `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="ice-page">

      {/* HEADER */}
      <header className="ice-header">

        <Link href="/" className="ice-logo">
          <img
            src="/images/molvi-logo.png"
            alt="Molvi On Snacks"
          />
        </Link>

        <nav className="ice-nav">
          <Link href="/ice-cream">Ice Creams</Link>
          <Link href="/shakes">Shakes</Link>
          <Link href="/samosas">Samosas</Link>
          <Link href="/contact" className="active">
            Contact
          </Link>
        </nav>

        <Link href="/order" className="ice-order-btn">
          Order Now
        </Link>

      </header>

      {/* HERO */}
      <section className="ice-hero">

        <div className="ice-hero-content">

          <span className="ice-eyebrow">
            💬 WE WOULD LOVE TO HEAR FROM YOU
          </span>

          <h1>
            Let's
            <br />
            Talk
            <br />
            <span>Delicious.</span>
          </h1>

          <p>
            Have a question, feedback or craving?
            We're just a message away.
            Get in touch with Molvi On Snacks!
          </p>

          <div className="ice-hero-actions">

            <a
              href={`https://wa.me/${PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ice-primary-btn"
            >
              Chat on WhatsApp →
            </a>

            <div className="ice-price-note">
              <strong>We're Here!</strong>
              Let's make your day delicious.
            </div>

          </div>

          <div className="ice-mini-trust">
            <span>✓ Quick Enquiries</span>
            <span>✓ Easy Communication</span>
            <span>✓ Customer Support</span>
          </div>

        </div>

        <div className="ice-hero-visual">

          <div className="ice-hero-circle" />

          <img
            className="ice-hero-product"
            src="/images/shakes/ishq-e-strawberry-shake.png"
            alt="Molvi On Snacks"
          />

          <div className="ice-hero-sticker">
            <span>HELLO!</span>
            SAY HI 👋
          </div>

          <span className="ice-hero-sparkle sparkle-one">
            ✦
          </span>

          <span className="ice-hero-sparkle sparkle-two">
            ✧
          </span>

          <div className="ice-hero-caption">
            <span>YOUR FAVOURITE FOOD SPOT</span>
            <strong>Molvi On Snacks ❤️</strong>
          </div>

        </div>

      </section>

      {/* MARQUEE */}
      <div className="ice-marquee">
        <div className="ice-marquee-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i}>
              SAY HELLO ✦ WE'RE LISTENING ✦
              LET'S CONNECT ✦ GOOD FOOD GOOD MOOD ✦
            </span>
          ))}
        </div>
      </div>

      {/* CONTACT INFORMATION */}
      <section className="ice-menu-section">

        <div className="ice-section-heading">

          <span>GET IN TOUCH</span>

          <h2>
            We're Just
            <br />
            <em>A Message Away.</em>
          </h2>

          <p>
            Reach out to us through your preferred
            contact method.
          </p>

        </div>

        <div className="contact-info-grid">

          {/* WHATSAPP */}
          <a
            href={`https://wa.me/${PHONE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-info-card"
          >
            <span className="contact-icon">💬</span>

            <small>CHAT WITH US</small>

            <h3>WhatsApp</h3>

            <p>Send us a message anytime.</p>

            <strong>Chat Now →</strong>
          </a>

          {/* PHONE */}
          <a
            href={`tel:+${PHONE}`}
            className="contact-info-card"
          >
            <span className="contact-icon">📞</span>

            <small>GIVE US A CALL</small>

            <h3>Phone</h3>

            <p>Speak directly with our team.</p>

            <strong>Call Us →</strong>
          </a>

          {/* EMAIL */}
          <a
            href={`mailto:${EMAIL}`}
            className="contact-info-card"
          >
            <span className="contact-icon">✉️</span>

            <small>WRITE TO US</small>

            <h3>Email</h3>

            <p>Send your questions and feedback.</p>

            <strong>Email Us →</strong>
          </a>

        </div>

      </section>

      {/* CONTACT FORM */}
      <section className="contact-form-section">

        <div className="contact-form-intro">

          <span>LET'S CONNECT</span>

          <h2>
            Drop Us
            <br />
            A <em>Message.</em>
          </h2>

          <p>
            Tell us what's on your mind.
            Fill out the form and we'll connect
            with you through WhatsApp.
          </p>

          <div className="contact-form-note">
            <span>✦</span>
            <div>
              <strong>We value your feedback.</strong>
              <p>
                Your suggestions help us serve
                you better.
              </p>
            </div>
          </div>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <label htmlFor="contact-name">
            Your Name
          </label>

          <input
            id="contact-name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label htmlFor="contact-phone">
            Phone Number
          </label>

          <input
            id="contact-phone"
            type="tel"
            placeholder="Enter your phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <label htmlFor="contact-subject">
            Subject
          </label>

          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          >
            <option>General Enquiry</option>
            <option>Product Information</option>
            <option>Order Related</option>
            <option>Feedback</option>
            <option>Complaint</option>
            <option>Other</option>
          </select>

          <label htmlFor="contact-message">
            Your Message
          </label>

          <textarea
            id="contact-message"
            placeholder="Write your message here..."
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <button
            type="submit"
            className="contact-submit-btn"
          >
            Send Message on WhatsApp →
          </button>

          <p className="contact-form-disclaimer">
            You'll be redirected to WhatsApp
            to send your message.
          </p>

        </form>

      </section>

      {/* FINAL CTA */}
      <section className="ice-feature">

        <div className="ice-feature-content">

          <span>YOUR NEXT DELICIOUS MOMENT</span>

          <h2>
            Hungry?
            <br />
            Let's Fix That.
          </h2>

          <p>
            Explore our delicious ice creams,
            refreshing shakes and crispy samosas.
            Your favourite flavour is waiting!
          </p>

          <Link
            href="/order"
            className="ice-feature-btn"
          >
            Order Now →
          </Link>

        </div>

        <img
          className="ice-feature-image"
          src="/images/ice-creams/mango-masti.png"
          alt="Mango Masti"
          loading="lazy"
        />

        <span className="ice-feature-decoration">
          ✦
        </span>

      </section>

      {/* FOOTER */}
      <footer className="ice-footer">

        <div className="ice-footer-brand">

          <Link href="/">
            <img
              src="/images/molvi-logo.png"
              alt="Molvi On Snacks"
            />
          </Link>

          <p>
            Crunchy. Fun. Desi.
            <br />
            Made to make your day delicious.
          </p>

        </div>

        <div>
          <strong>EXPLORE</strong>

          <Link href="/">Home</Link>
          <Link href="/ice-cream">Ice Creams</Link>
          <Link href="/shakes">Shakes</Link>
          <Link href="/samosas">Samosas</Link>
        </div>

        <div>
          <strong>GET IN TOUCH</strong>

          <Link href="/contact">Contact Us</Link>
          <Link href="/order">Order Now</Link>

          <a href={`tel:+${PHONE}`}>
            +92 300 0000000
          </a>

          <a href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>

        <div className="ice-footer-bottom">
          © {new Date().getFullYear()} Molvi On Snacks.
          All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}
