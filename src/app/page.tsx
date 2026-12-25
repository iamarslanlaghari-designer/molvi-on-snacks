
"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

type Product = {
  name: string;
  image: string;
  price: string;
  color: string;
  emoji: string;
  category: "ice" | "shakes" | "samosas";
};

const PHONE = "923272819101";
const EMAIL = "iam.arslan.laghari@gmail.com";

const orderUrl = () => "/order";

const products: Product[] = [
  {
    name: "Mango Masti",
    image: "/images/ice-creams/mango-masti.png",
    price: "499 Pkr",
    color: "#f57c00",
    emoji: "🥭",
    category: "ice",
  },
  {
    name: "Lotus-e-Rehmat",
    image: "/images/ice-creams/lotus-e-rehmat.png",
    price: "499 Pkr",
    color: "#b9722d",
    emoji: "🍪",
    category: "ice",
  },
  {
    name: "Oreo Barkat",
    image: "/images/ice-creams/oreo-barkat.png",
    price: "499 Pkr",
    color: "#4d3b47",
    emoji: "🍫",
    category: "ice",
  },
  {
    name: "Ishq-e-Strawberry",
    image: "/images/ice-creams/ishq-e-strawberry.png",
    price: "499 Pkr",
    color: "#d92f66",
    emoji: "🍓",
    category: "ice",
  },
  {
    name: "Shifa-e-Pista",
    image: "/images/ice-creams/shifa-e-pista.png",
    price: "499 Pkr",
    color: "#8c9a0e",
    emoji: "🌿",
    category: "ice",
  },
  {
    name: "Cookie Monster",
    image: "/images/ice-creams/cookie-monster.png",
    price: "499 Pkr",
    color: "#1877c9",
    emoji: "🍪",
    category: "ice",
  },
  {
    name: "Ishq-e-Strawberry Shake",
    image: "/images/shakes/ishq-e-strawberry-shake.png",
    price: "499 Pkr",
    color: "#d92f66",
    emoji: "🍓",
    category: "shakes",
  },
  {
    name: "Choco Bliss",
    image: "/images/shakes/choco-bliss.png",
    price: "499 Pkr",
    color: "#8a4a24",
    emoji: "🍫",
    category: "shakes",
  },
  {
    name: "Malai Boti",
    image: "/images/samosas/malai-boti.png",
    price: "99 Pkr",
    color: "#d96a08",
    emoji: "🥛",
    category: "samosas",
  },
  {
    name: "Chilli Cheese",
    image: "/images/samosas/chilli-cheese-samosa.png",
    price: "99 Pkr",
    color: "#d96a08",
    emoji: "🌶️",
    category: "samosas",
  },
  {
    name: "Peri Peri",
    image: "/images/samosas/peri-peri-samosa.png",
    price: "99 Pkr",
    color: "#d96a08",
    emoji: "🔥",
    category: "samosas",
  },
  {
    name: "Cheesy Tikka",
    image: "/images/samosas/cheesy-tikka.png",
    price: "99 Pkr",
    color: "#d96a08",
    emoji: "🧀",
    category: "samosas",
  },
  {
    name: "Pizza Samosa",
    image: "/images/samosas/pizza-samosa.png",
    price: "99 Pkr",
    color: "#d96a08",
    emoji: "🍕",
    category: "samosas",
  },
];

const flavours = products.slice(0, 6);

const tickerItems = ["ice-cream", "samosas", "shakes"];

function Ticker() {
  return (
    <div className="run" aria-hidden="true">
      <div>
        {Array.from({ length: 10 }).flatMap((_, i) =>
          tickerItems.map((item, j) => (
            <span key={`${i}-${j}`}>{item}</span>
          ))
        )}
      </div>
    </div>
  );
}

function ProductSection({
  id,
  title,
  items,
  subtitle,
}: {
  id: string;
  title: string;
  items: Product[];
  subtitle?: string;
}) {
  return (
    <section id={id}>
      <h2 className="rv k">
        {title}
        {subtitle && (
          <small>
            <a href="/order">{subtitle}</a>
          </small>
        )}
      </h2>

      <ul>
        {items.map((item) => (
          <li
            className="card rv"
            style={{ "--c": item.color } as CSSProperties}
            key={item.name}
          >
            <span className="st a" aria-hidden="true">
              {item.emoji}
            </span>

            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
            />

            <h3>{item.name}</h3>

            <p>Price - {item.price}</p>

            <a className="btn" href={orderUrl()}>
              Grab a Bite
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function HomePage() {
  const homeRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState(0);
  const [heroOut, setHeroOut] = useState(false);
  const [heroProduct, setHeroProduct] = useState(flavours[0]);

  const changeTimer =
    useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const update = () => {
      if (!homeRef.current || !stageRef.current) return;

      const distance =
        (homeRef.current.offsetHeight -
          stageRef.current.offsetHeight) /
        flavours.length;

      const index = Math.max(
        0,
        Math.min(
          5,
          Math.floor(
            window.scrollY / Math.max(distance, 1)
          )
        )
      );

      setActive(index);

      if (heroProduct.name !== flavours[index].name) {
        setHeroOut(true);

        if (changeTimer.current) {
          clearTimeout(changeTimer.current);
        }

        changeTimer.current = setTimeout(() => {
          setHeroProduct(flavours[index]);
          setHeroOut(false);
        }, 250);
      }
    };

    window.addEventListener("scroll", update, {
      passive: true,
    });

    update();

    return () => {
      window.removeEventListener("scroll", update);

      if (changeTimer.current) {
        clearTimeout(changeTimer.current);
      }
    };
  }, [heroProduct.name]);

  useEffect(() => {
    document.documentElement.classList.add("js");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
        }
      });
    });

    document.querySelectorAll(".rv").forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("js");
    };
  }, []);

  useEffect(() => {
    const finePointer =
      window.matchMedia("(pointer:fine)").matches;

    const reducedMotion =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    if (!finePointer || reducedMotion) return;

    document.documentElement.classList.add("cur");

    const dot = document.createElement("div");
    const ring = document.createElement("div");

    dot.className = "dot";
    ring.className = "ring";

    document.body.append(dot, ring);

    let x = -99;
    let y = -99;
    let a = -99;
    let b = -99;

    let frame = 0;

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;

      dot.style.transform = `translate(${x}px,${y}px)`;

      ring.classList.toggle(
        "big",
        Boolean(
          (event.target as HTMLElement).closest(
            "a,button,.card"
          )
        )
      );
    };

    const animate = () => {
      a += (x - a) * 0.16;
      b += (y - b) * 0.16;

      ring.style.transform = `translate(${a}px,${b}px)`;

      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", move);

    animate();

    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      dot.remove();
      ring.remove();
      document.documentElement.classList.remove("cur");
    };
  }, []);

  const selectFlavour = (index: number) => {
    if (!homeRef.current || !stageRef.current) return;

    const distance =
      (homeRef.current.offsetHeight -
        stageRef.current.offsetHeight) /
      flavours.length;

    window.scrollTo({
      top: distance * (index + 0.5),
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* HEADER */}
      <header>
        <a href="/" aria-label="Home">
          <img
            src="/images/molvi-logo.png"
            alt="Molvi On Snacks"
          />
        </a>

        <nav>
          <a href="/ice-cream">Ice Creams</a>
          <a href="/shakes">Shakes</a>
          <a href="/samosas">Samosas</a>
          <a href="/contact">Contact</a>
        </nav>

        <a className="btn" href="/order">
          Order Now
        </a>
      </header>

      {/* PORTFOLIO ANNOUNCEMENT BAR */}
      <div className="portfolio-top-notice">
        This website is a portfolio project designed and developed
        to showcase web design and development skills.
      </div>

      {/* HERO */}
      <div id="home" ref={homeRef}>
        <div className="stage" ref={stageRef}>
          <p className="note">
            100% natural ingredients, no artificial colours
          </p>

          <div>
            <h1>{heroProduct.name}</h1>

            <p>
              Scoops, shakes and hot samosas. Pick your
              flavour and order in one tap.
            </p>

            <a className="btn" href="/order">
              Order this scoop
            </a>
          </div>

          <div className="shot">
            <img
              id="hero"
              className={heroOut ? "out" : ""}
              src={heroProduct.image}
              alt={heroProduct.name}
            />
          </div>

          <div className="side">
            {flavours.map((product, index) => (
              <button
                type="button"
                className={active === index ? "on" : ""}
                style={{ "--c": product.color } as CSSProperties}
                key={product.name}
                onClick={() => selectFlavour(index)}
              >
                <img src={product.image} alt="" />

                <span>
                  {product.name}
                  <b>{product.price}</b>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main>
        <ProductSection
          id="ice"
          title="ice cream"
          items={products.filter(
            (p) => p.category === "ice"
          )}
        />

        <Ticker />

        <ProductSection
          id="shakes"
          title="shakes"
          subtitle="Take a Sip 🥤"
          items={products.filter(
            (p) => p.category === "shakes"
          )}
        />

        <Ticker />

        <ProductSection
          id="samosas"
          title="samosas"
          items={products.filter(
            (p) => p.category === "samosas"
          )}
        />

        <Ticker />

        {/* CONTACT */}
        <section className="cta rv" id="contact">
          <div className="box">
            <img
              className="l"
              src="/images/ice-creams/mango-masti.png"
              alt=""
            />

            <img
              className="r"
              src="/images/shakes/ishq-e-strawberry-shake.png"
              alt=""
            />

            <h2>
              Come hungry.
              <br />
              Leave happier.
            </h2>

            <p>
              Scoops, shakes and hot samosas are waiting.
            </p>

            <a className="btn" href="/order">
              Order on WhatsApp
            </a>{" "}

            <a className="btn alt" href="/contact">
              Contact Us
            </a>
          </div>
        </section>
      </main>

      {/* PORTFOLIO NOTICE */}
      <div className="portfolio-notice">
        <p>
          Website designed and developed as a portfolio project.
          This project showcases my web design and development skills.
        </p>
      </div>

      {/* FOOTER */}
      <footer>
        <div>
          <a href="/">
            <img
              src="/images/molvi-logo.png"
              alt="Molvi On Snacks"
            />
          </a>

          <p>Crunchy. Fun. Desi.</p>
        </div>

        <div>
          <b>Our Menu</b>
          <a href="/ice-cream">Ice Creams</a>
          <a href="/shakes">Shakes</a>
          <a href="/samosas">Samosas</a>
        </div>

        <div>
          <b>Contact</b>
          <a href="/contact">Contact Us</a>
          <a href="/order">Order Now</a>
          <a href={`tel:+${PHONE}`}>+92 327 2819101</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </footer>

      {/* DEVELOPER CREDIT */}
      <div className="made-by">
        Website crafted by <span>Arslan Laghari</span>
        <span className="credit-dot">✦</span>
        Portfolio Project
      </div>
    </>
  );
}
