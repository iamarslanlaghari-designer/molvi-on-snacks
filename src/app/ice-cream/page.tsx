
import Link from "next/link";
import type { CSSProperties } from "react";

const WHATSAPP = "923000000000";

const products = [
  {
    name: "Mango Masti",
    image: "/images/ice-creams/mango-masti.png",
    price: 499,
    emoji: "🥭",
    color: "#f57c00",
    description: "A tropical mango-inspired treat for your sweet cravings.",
    tag: "Fan Favourite",
  },
  {
    name: "Lotus-e-Rehmat",
    image: "/images/ice-creams/lotus-e-rehmat.png",
    price: 499,
    emoji: "🍪",
    color: "#b9722d",
    description: "A delicious Lotus-inspired dessert experience.",
    tag: "Special Pick",
  },
  {
    name: "Oreo Barkat",
    image: "/images/ice-creams/oreo-barkat.png",
    price: 499,
    emoji: "🍫",
    color: "#4d3b47",
    description: "A chocolatey cookie-inspired treat for every mood.",
    tag: "Chocolate Lover",
  },
  {
    name: "Ishq-e-Strawberry",
    image: "/images/ice-creams/ishq-e-strawberry.png",
    price: 499,
    emoji: "🍓",
    color: "#d92f66",
    description: "A sweet strawberry-inspired scoop full of happiness.",
    tag: "Berry Special",
  },
  {
    name: "Shifa-e-Pista",
    image: "/images/ice-creams/shifa-e-pista.png",
    price: 499,
    emoji: "🌿",
    color: "#8c9a0e",
    description: "A pistachio-inspired flavour for your sweet moments.",
    tag: "Must Try",
  },
  {
    name: "Cookie Monster",
    image: "/images/ice-creams/cookie-monster.png",
    price: 499,
    emoji: "🍪",
    color: "#1877c9",
    description: "A cookie-inspired delight made for dessert lovers.",
    tag: "Cookie Special",
  },
];

function orderLink(name: string) {
  const message = `Hi! I want to order ${name} from Molvi On Snacks.`;

  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export default function IceCreamPage() {
  return (
    <main className="ice-page">

      {/* NAVIGATION */}
      <header className="ice-header">
        <Link href="/" className="ice-logo">
          <img
            src="/images/molvi-logo.png"
            alt="Molvi On Snacks"
          />
        </Link>

        <nav className="ice-nav">
          <Link href="/">Home</Link>
          <Link href="/#about">About</Link>
          <Link href="/ice-cream" className="active">
            Ice Creams
          </Link>
          <Link href="/#shakes">Shakes</Link>
          <Link href="/#samosas">Samosas</Link>
        </nav>

        <a
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
            "Hi! I want to order from Molvi On Snacks."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="ice-order-btn"
        >
          Order Now ↗
        </a>
      </header>

      {/* HERO */}
      <section className="ice-hero">

        <div className="ice-hero-content">
          <span className="ice-eyebrow">
            🍦 THE SWEET SIDE OF HAPPINESS
          </span>

          <h1>
            Life is better
            <br />
            with a little
            <span> ice cream.</span>
          </h1>

          <p>
            Discover your favourite scoops, explore delicious
            flavours and make every moment a little sweeter.
            Your next favourite scoop is waiting!
          </p>

          <div className="ice-hero-actions">
            <a href="#ice-menu" className="ice-primary-btn">
              Explore Flavours ↓
            </a>

            <span className="ice-price-note">
              Starting at
              <strong>499 PKR</strong>
            </span>
          </div>

          <div className="ice-mini-trust">
            <span>🍦 Delicious Flavours</span>
            <span>💗 Made for Sweet Moments</span>
          </div>
        </div>

        <div className="ice-hero-visual">
          <div className="ice-hero-circle"></div>

          <div className="ice-hero-sparkle sparkle-one">✦</div>
          <div className="ice-hero-sparkle sparkle-two">✦</div>

          <div className="ice-hero-sticker">
            <span>6</span>
            UNIQUE FLAVOURS
          </div>

          <img
            src="/images/ice-creams/mango-masti.png"
            alt="Mango Masti Ice Cream"
            className="ice-hero-product"
          />

          <div className="ice-hero-caption">
            <span>OUR SPECIAL PICK</span>
            <strong>Mango Masti 🥭</strong>
          </div>
        </div>

      </section>

      {/* MARQUEE */}
      <div className="ice-marquee">
        <div className="ice-marquee-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <span key={index}>
              SCOOP THE HAPPINESS ✦ TASTE THE JOY ✦
              MAKE EVERY BITE SPECIAL ✦ ICE CREAM LOVE ✦
            </span>
          ))}
        </div>
      </div>

      {/* PRODUCT MENU */}
      <section className="ice-menu-section" id="ice-menu">

        <div className="ice-section-heading">
          <span>OUR ICE CREAM COLLECTION</span>

          <h2>
            Meet your new
            <br />
            <em>favourite flavour.</em>
          </h2>

          <p>
            Six delicious choices. One sweet destination.
            Which one will you try first?
          </p>
        </div>

        <div className="ice-product-grid">
          {products.map((product, index) => (
            <article
              className="ice-product-card"
              key={product.name}
              style={
                { "--product-color": product.color } as CSSProperties
              }
            >
              <div className="ice-product-image">

                <span className="ice-product-number">
                  0{index + 1}
                </span>

                <span className="ice-product-emoji">
                  {product.emoji}
                </span>

                <span className="ice-product-tag">
                  {product.tag}
                </span>

                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />

              </div>

              <div className="ice-product-info">

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="ice-product-bottom">

                  <div>
                    <small>PRICE</small>

                    <strong>
                      {product.price} <span>PKR</span>
                    </strong>
                  </div>

                  <a
                    href={orderLink(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ice-card-order"
                    aria-label={`Order ${product.name}`}
                  >
                    Order ↗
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

          <span>YOUR NEXT HAPPY MOMENT</span>

          <h2>
            One scoop.
            <br />
            Endless smiles.
          </h2>

          <p>
            Something sweet is always a good idea.
            Pick your flavour and let the happiness begin.
          </p>

          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
              "Hi! I want to order ice cream from Molvi On Snacks."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ice-feature-btn"
          >
            Order Your Favourite ↗
          </a>

        </div>

        <img
          src="/images/ice-creams/ishq-e-strawberry.png"
          alt="Ishq-e-Strawberry"
          className="ice-feature-image"
        />

        <div className="ice-feature-decoration">🍓</div>

      </section>

      {/* FOOTER */}
      <footer className="ice-footer">

        <div className="ice-footer-brand">
          <img
            src="/images/molvi-logo.png"
            alt="Molvi On Snacks"
          />

          <p>Crunchy. Fun. Desi.</p>
        </div>

        <div>
          <strong>Explore</strong>
          <Link href="/">Home</Link>
          <Link href="/ice-cream">Ice Creams</Link>
          <Link href="/#shakes">Shakes</Link>
          <Link href="/#samosas">Samosas</Link>
        </div>

        <div>
          <strong>Order With Us</strong>

          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>

          <Link href="/#contact">Contact Us</Link>
        </div>

        <div className="ice-footer-bottom">
          © {new Date().getFullYear()} Molvi On Snacks.
          All rights reserved.
        </div>

      </footer>

    </main>
  );
}
