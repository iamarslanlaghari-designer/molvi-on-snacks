
"use client";

import Link from "next/link";

const PHONE = "923000000000";

const orderLink = (name: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(
    `Hi! I want to order ${name} from Molvi On Snacks.`
  )}`;

const shakes = [
  {
    name: "Choco Bliss",
    image: "/images/shakes/choco-bliss.png",
    price: "499",
    color: "#8a4a24",
    emoji: "🍫",
    tag: "CHOCOLATE FAVOURITE",
    description:
      "A rich chocolate shake made for your sweetest cravings.",
  },
  {
    name: "Ishq-e-Strawberry Shake",
    image: "/images/shakes/ishq-e-strawberry-shake.png",
    price: "499",
    color: "#d92f66",
    emoji: "🍓",
    tag: "STRAWBERRY SPECIAL",
    description:
      "A delicious strawberry experience in every refreshing sip.",
  },
];

export default function ShakesPage() {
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
          <Link href="/shakes" className="active">
            Shakes
          </Link>
          <Link href="/#samosas">Samosas</Link>
          <Link href="/#contact">Contact</Link>
        </nav>

        <a
          href={orderLink("")}
          target="_blank"
          rel="noopener noreferrer"
          className="ice-order-btn"
        >
          Order Now
        </a>
      </header>

      {/* HERO SECTION */}
      <section className="ice-hero">

        <div className="ice-hero-content">

          <span className="ice-eyebrow">
            🥤 THE PERFECT SIP
          </span>

          <h1>
            Sip Into
            <br />
            Something
            <br />
            <span>Delicious.</span>
          </h1>

          <p>
            Chocolate dreams or strawberry love?
            Discover your favourite shakes and
            make every sip a little more special.
          </p>

          <div className="ice-hero-actions">
            <a href="#shake-menu" className="ice-primary-btn">
              Explore Shakes →
            </a>

            <div className="ice-price-note">
              <strong>499 PKR</strong>
              Deliciousness in every sip
            </div>
          </div>

          <div className="ice-mini-trust">
            <span>✓ Made to Enjoy</span>
            <span>✓ Delicious Flavours</span>
            <span>✓ Order Online</span>
          </div>

        </div>

        <div className="ice-hero-visual">

          <div className="ice-hero-circle" />

          <img
            className="ice-hero-product"
            src="/images/shakes/choco-bliss.png"
            alt="Choco Bliss Shake"
          />

          <div className="ice-hero-sticker">
            <span>100%</span>
            SHAKE LOVE
          </div>

          <span className="ice-hero-sparkle sparkle-one">
            ✦
          </span>

          <span className="ice-hero-sparkle sparkle-two">
            ✧
          </span>

          <div className="ice-hero-caption">
            <span>MEET YOUR NEW FAVOURITE</span>
            <strong>Choco Bliss 🍫</strong>
          </div>

        </div>

      </section>

      {/* MARQUEE */}
      <div className="ice-marquee">
        <div className="ice-marquee-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i}>
              CHOCO BLISS ✦ STRAWBERRY LOVE ✦
              SHAKE YOUR DAY ✦ MADE TO ENJOY ✦
            </span>
          ))}
        </div>
      </div>

      {/* SHAKE MENU */}
      <section className="ice-menu-section" id="shake-menu">

        <div className="ice-section-heading">

          <span>THE SHAKE COLLECTION</span>

          <h2>
            Find Your
            <br />
            <em>Favourite Sip.</em>
          </h2>

          <p>
            Two delicious choices. Endless reasons to smile.
          </p>

        </div>

        <div className="ice-product-grid">

          {shakes.map((shake, index) => (
            <article
              className="ice-product-card"
              key={shake.name}
              style={{
                "--product-color": shake.color,
              } as React.CSSProperties}
            >

              <div className="ice-product-image">

                <span className="ice-product-number">
                  0{index + 1}
                </span>

                <span className="ice-product-emoji">
                  {shake.emoji}
                </span>

                <img
                  src={shake.image}
                  alt={shake.name}
                  loading="lazy"
                />

                <span className="ice-product-tag">
                  {shake.tag}
                </span>

              </div>

              <div className="ice-product-info">

                <h3>{shake.name}</h3>

                <p>{shake.description}</p>

                <div className="ice-product-bottom">

                  <div>
                    <small>PRICE</small>
                    <strong>
                      {shake.price}{" "}
                      <span>PKR</span>
                    </strong>
                  </div>

                  <a
                    href={orderLink(shake.name)}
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

          <span>YOUR NEXT FAVOURITE IS WAITING</span>

          <h2>
            Life Is Better
            <br />
            With A Shake.
          </h2>

          <p>
            Make your day sweeter with a delicious
            shake from Molvi On Snacks.
            Pick your favourite and order today!
          </p>

          <a
            href={orderLink("")}
            target="_blank"
            rel="noopener noreferrer"
            className="ice-feature-btn"
          >
            Order Your Shake →
          </a>

        </div>

        <img
          className="ice-feature-image"
          src="/images/shakes/ishq-e-strawberry-shake.png"
          alt="Ishq-e-Strawberry Shake"
          loading="lazy"
        />

        <span className="ice-feature-decoration">
          ✦
        </span>

      </section>

      {/* FOOTER */}
      <footer className="ice-footer">

        <div className="ice-footer-brand">

          <img
            src="/images/molvi-logo.png"
            alt="Molvi On Snacks"
          />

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
          <Link href="/#samosas">Samosas</Link>
        </div>

        <div>
          <strong>ORDER WITH US</strong>

          <a
            href={orderLink("")}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Orders
          </a>

          <a href="/#contact">
            Contact Us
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
