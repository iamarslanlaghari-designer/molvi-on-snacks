
"use client";

import Link from "next/link";
import type { CSSProperties } from "react";

const PHONE = "923000000000";

const orderLink = (name?: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(
    name
      ? `Hi! I want to order ${name} from Molvi On Snacks.`
      : "Hi! I want to order from Molvi On Snacks."
  )}`;

const samosas = [
  {
    name: "Cheesy Tikka",
    image: "/images/samosas/cheesy-tikka.png",
    price: "99",
    color: "#d96a08",
    emoji: "🧀",
    tag: "CHEESY FAVOURITE",
    description:
      "A delicious combination of cheesy goodness and tikka flavour.",
  },
  {
    name: "Chilli Cheese Samosa",
    image: "/images/samosas/chilli-cheese-samosa.png",
    price: "99",
    color: "#d94327",
    emoji: "🌶️",
    tag: "SPICY & CHEESY",
    description:
      "A spicy, cheesy bite made for people who love bold flavours.",
  },
  {
    name: "Malai Boti",
    image: "/images/samosas/malai-boti.png",
    price: "99",
    color: "#d4a15c",
    emoji: "🥛",
    tag: "CREAMY SPECIAL",
    description:
      "Enjoy the rich and creamy taste of a delicious malai boti filling.",
  },
  {
    name: "Peri Peri",
    image: "/images/samosas/peri-peri-samosa.png",
    price: "99",
    color: "#e04b22",
    emoji: "🔥",
    tag: "EXTRA FLAVOUR",
    description:
      "A flavour-packed peri peri experience for spicy food lovers.",
  },
  {
    name: "Pizza Samosa",
    image: "/images/samosas/pizza-samosa.png",
    price: "99",
    color: "#e49a23",
    emoji: "🍕",
    tag: "PIZZA LOVERS",
    description:
      "Your favourite pizza-inspired flavours wrapped in a crispy samosa.",
  },
];

export default function SamosasPage() {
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
          <Link href="/ice-cream">
            Ice Creams
          </Link>

          <Link href="/shakes">
            Shakes
          </Link>

          <Link href="/samosas" className="active">
            Samosas
          </Link>

          <Link href="/contact">
            Contact
          </Link>
        </nav>

        <Link href="/order" className="ice-order-btn">
          Order Now
        </Link>

      </header>

      {/* HERO SECTION */}
      <section className="ice-hero">

        <div className="ice-hero-content">

          <span className="ice-eyebrow">
            🔥 THE DESI CRUNCH
          </span>

          <h1>
            Crispy Bites.
            <br />
            Bold
            <br />
            <span>Flavours.</span>
          </h1>

          <p>
            From cheesy goodness to spicy perfection,
            discover samosas that make every bite
            unforgettable.
          </p>

          <div className="ice-hero-actions">

            <a
              href="#samosa-menu"
              className="ice-primary-btn"
            >
              Explore Samosas →
            </a>

            <div className="ice-price-note">
              <strong>99 PKR</strong>
              Delicious bites at a great price
            </div>

          </div>

          <div className="ice-mini-trust">
            <span>✓ Delicious Fillings</span>
            <span>✓ Bold Flavours</span>
            <span>✓ Easy Ordering</span>
          </div>

        </div>

        <div className="ice-hero-visual">

          <div
            className="ice-hero-circle"
            style={{
              background:
                "radial-gradient(circle, #ffd9a3 0%, #ffe9d4 65%, transparent 70%)",
            }}
          />

          <img
            className="ice-hero-product"
            src="/images/samosas/cheesy-tikka.png"
            alt="Cheesy Tikka Samosa"
          />

          <div className="ice-hero-sticker">
            <span>100%</span>
            DESI LOVE
          </div>

          <span className="ice-hero-sparkle sparkle-one">
            ✦
          </span>

          <span className="ice-hero-sparkle sparkle-two">
            ✧
          </span>

          <div className="ice-hero-caption">
            <span>MEET YOUR NEW FAVOURITE</span>
            <strong>Cheesy Tikka 🧀</strong>
          </div>

        </div>

      </section>

      {/* MARQUEE */}
      <div className="ice-marquee">
        <div className="ice-marquee-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i}>
              CRISPY BITES ✦ CHEESY GOODNESS ✦
              SPICY FLAVOURS ✦ DESI CRUNCH ✦
            </span>
          ))}
        </div>
      </div>

      {/* PRODUCT SECTION */}
      <section
        className="ice-menu-section"
        id="samosa-menu"
      >

        <div className="ice-section-heading">

          <span>THE SAMOSA COLLECTION</span>

          <h2>
            A Bite Of
            <br />
            <em>Pure Happiness.</em>
          </h2>

          <p>
            Five exciting flavours. One irresistible crunch.
            Find your favourite.
          </p>

        </div>

        <div className="ice-product-grid">

          {samosas.map((item, index) => (
            <article
              className="ice-product-card"
              key={item.name}
              style={
                {
                  "--product-color": item.color,
                } as CSSProperties
              }
            >

              <div className="ice-product-image">

                <span className="ice-product-number">
                  0{index + 1}
                </span>

                <span className="ice-product-emoji">
                  {item.emoji}
                </span>

                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                />

                <span className="ice-product-tag">
                  {item.tag}
                </span>

              </div>

              <div className="ice-product-info">

                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <div className="ice-product-bottom">

                  <div>
                    <small>PRICE</small>

                    <strong>
                      {item.price} <span>PKR</span>
                    </strong>
                  </div>

                  <a
                    href={orderLink(item.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ice-card-order"
                  >
                    Order Now →
                  </a>

                </div>

              </div>

            </article>
          ))}

        </div>

      </section>

      {/* FEATURE BANNER */}
      <section className="ice-feature">

        <div className="ice-feature-content">

          <span>GOOD FOOD. GREAT MOOD.</span>

          <h2>
            Crunch Into
            <br />
            Happiness.
          </h2>

          <p>
            Whether you love cheesy, creamy or spicy,
            there's a perfect samosa waiting for you.
            Pick your favourite and order today!
          </p>

          <Link
            href="/order"
            className="ice-feature-btn"
          >
            Order Your Samosas →
          </Link>

        </div>

        <img
          className="ice-feature-image"
          src="/images/samosas/peri-peri-samosa.png"
          alt="Peri Peri Samosa"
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

          <Link href="/contact">
            Contact Us
          </Link>

          <Link href="/order">
            Order Now
          </Link>
        </div>

        <div className="ice-footer-bottom">
          © {new Date().getFullYear()} Molvi On Snacks.
          All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}
