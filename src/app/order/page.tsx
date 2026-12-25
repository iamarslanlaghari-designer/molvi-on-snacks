
"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";

const WHATSAPP_NUMBER = "923000000000"; // Replace with your real WhatsApp number

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

const products: Product[] = [
  // ICE CREAMS
  {
    id: "mango-masti",
    name: "Mango Masti",
    category: "Ice Creams",
    price: 499,
    image: "/images/ice-creams/mango-masti.png",
    description: "A refreshing mango treat.",
  },
  {
    id: "lotus-e-rehmat",
    name: "Lotus-e-Rehmat",
    category: "Ice Creams",
    price: 499,
    image: "/images/ice-creams/lotus-e-rehmat.png",
    description: "Creamy Lotus-inspired goodness.",
  },
  {
    id: "oreo-barkat",
    name: "Oreo Barkat",
    category: "Ice Creams",
    price: 499,
    image: "/images/ice-creams/oreo-barkat.png",
    description: "A delicious Oreo experience.",
  },
  {
    id: "ishq-e-strawberry",
    name: "Ishq-e-Strawberry",
    category: "Ice Creams",
    price: 499,
    image: "/images/ice-creams/ishq-e-strawberry.png",
    description: "Sweet strawberry happiness.",
  },
  {
    id: "shifa-e-pista",
    name: "Shifa-e-Pista",
    category: "Ice Creams",
    price: 499,
    image: "/images/ice-creams/shifa-e-pista.png",
    description: "Rich and nutty pistachio flavour.",
  },
  {
    id: "cookie-monster",
    name: "Cookie Monster",
    category: "Ice Creams",
    price: 499,
    image: "/images/ice-creams/cookie-monster.png",
    description: "A cookie lover's favourite.",
  },

  // SHAKES
  {
    id: "strawberry-shake",
    name: "Ishq-e-Strawberry Shake",
    category: "Shakes",
    price: 499,
    image: "/images/shakes/ishq-e-strawberry-shake.png",
    description: "A smooth strawberry shake.",
  },
  {
    id: "choco-bliss",
    name: "Choco Bliss",
    category: "Shakes",
    price: 499,
    image: "/images/shakes/choco-bliss.png",
    description: "Chocolate bliss in every sip.",
  },

  // SAMOSAS
  {
    id: "malai-boti",
    name: "Malai Boti",
    category: "Samosas",
    price: 99,
    image: "/images/samosas/malai-boti.png",
    description: "Creamy, savoury and delicious.",
  },
  {
    id: "chilli-cheese",
    name: "Chilli Cheese",
    category: "Samosas",
    price: 99,
    image: "/images/samosas/chilli-cheese-samosa.png",
    description: "A cheesy bite with a spicy kick.",
  },
  {
    id: "peri-peri",
    name: "Peri Peri",
    category: "Samosas",
    price: 99,
    image: "/images/samosas/peri-peri-samosa.png",
    description: "For those who love extra spice.",
  },
  {
    id: "cheesy-tikka",
    name: "Cheesy Tikka",
    category: "Samosas",
    price: 99,
    image: "/images/samosas/cheesy-tikka.png",
    description: "Tikka flavour with cheesy goodness.",
  },
  {
    id: "pizza-samosa",
    name: "Pizza Samosa",
    category: "Samosas",
    price: 99,
    image: "/images/samosas/pizza-samosa.png",
    description: "Your favourite pizza flavours in a samosa.",
  },
];

const categories = ["All", "Ice Creams", "Shakes", "Samosas"];

export default function OrderPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [orderNotes, setOrderNotes] = useState("");

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((product) => product.category === activeCategory);

  const cartItems = useMemo(
    () =>
      products
        .filter((product) => (cart[product.id] || 0) > 0)
        .map((product) => ({
          ...product,
          quantity: cart[product.id],
        })),
    [cart]
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(productId: string) {
    setCart((previous) => ({
      ...previous,
      [productId]: (previous[productId] || 0) + 1,
    }));
  }

  function decreaseQuantity(productId: string) {
    setCart((previous) => {
      const next = { ...previous };
      const currentQuantity = next[productId] || 0;

      if (currentQuantity <= 1) {
        delete next[productId];
      } else {
        next[productId] = currentQuantity - 1;
      }

      return next;
    });
  }

  function removeFromCart(productId: string) {
    setCart((previous) => {
      const next = { ...previous };
      delete next[productId];
      return next;
    });
  }

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (cartItems.length === 0) {
      alert("Please add at least one item to your cart.");
      return;
    }

    const orderLines = cartItems
      .map(
        (item) =>
          `• ${item.name} x ${item.quantity} = Rs. ${(
            item.price * item.quantity
          ).toLocaleString("en-PK")}`
      )
      .join("\n");

    const message = `*NEW ORDER - MOLVI ON SNACKS*

*Customer Details*
Name: ${customerName}
Phone: ${customerPhone}
Address: ${customerAddress}

*Order Items*
${orderLines}

*Total Items:* ${totalItems}
*Subtotal:* Rs. ${subtotal.toLocaleString("en-PK")}
*Payment Method:* ${paymentMethod}

*Special Instructions:*
${orderNotes.trim() || "None"}

Please confirm my order. Thank you!`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="ice-page order-page">
      {/* HEADER */}
      <header className="ice-header">
        <Link href="/" className="ice-logo">
          <img src="/images/molvi-logo.png" alt="Molvi On Snacks" />
        </Link>

        <nav className="ice-nav">
          <Link href="/">Home</Link>
          <Link href="/ice-cream">Ice Creams</Link>
          <Link href="/shakes">Shakes</Link>
          <Link href="/samosas">Samosas</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <Link href="#order-cart" className="ice-order-btn">
          My Cart ({totalItems})
        </Link>
      </header>

      {/* HERO */}
      <section className="order-hero">
        <div className="order-hero-content">
          <span className="ice-eyebrow">GOOD FOOD. GOOD MOOD.</span>

          <h1>
            Your Cravings.
            <br />
            <em>Your Order.</em>
          </h1>

          <p>
            From creamy ice creams to refreshing shakes and crispy samosas,
            your favourites are just a few clicks away.
          </p>

          <a href="#order-menu" className="ice-primary-btn">
            Explore Menu <span>↘</span>
          </a>

          <div className="order-hero-note">
            <span>✳</span>
            Fresh cravings, made worth it.
          </div>
        </div>

        <div className="order-hero-visual">
          <div className="order-hero-circle">
            <div className="order-hero-inner">
              <img
                src="/images/ice-creams/mango-masti.png"
                alt="Mango Masti ice cream"
              />
            </div>
          </div>

          <div className="order-hero-sticker">
            <span>MADE</span>
            <strong>WITH</strong>
            <span>LOVE ♥</span>
          </div>

          <span className="order-hero-star star-one">✳</span>
          <span className="order-hero-star star-two">✦</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="ice-marquee">
        <div className="ice-marquee-track">
          <span>ORDER YOUR FAVOURITES ✳</span>
          <span>FRESH FLAVOURS ✳</span>
          <span>GOOD FOOD GOOD MOOD ✳</span>
          <span>ORDER YOUR FAVOURITES ✳</span>
          <span>FRESH FLAVOURS ✳</span>
          <span>GOOD FOOD GOOD MOOD ✳</span>
        </div>
      </div>

      {/* MENU */}
      <section className="order-menu-section" id="order-menu">
        <div className="order-section-heading">
          <div>
            <span className="ice-eyebrow">PICK YOUR PLEASURE</span>
            <h2>
              The <em>Menu.</em>
            </h2>
          </div>

          <p>
            Choose your favourites and add them to your cart. Your next
            delicious moment is waiting.
          </p>
        </div>

        {/* CATEGORY FILTER */}
        <div className="order-categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`order-category ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PRODUCTS */}
        <div className="order-product-grid">
          {filteredProducts.map((product, index) => {
            const quantity = cart[product.id] || 0;

            return (
              <article className="order-product-card" key={product.id}>
                <div className="order-product-image">
                  <span className="order-product-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <img src={product.image} alt={product.name} />

                  <span className="order-product-category">
                    {product.category}
                  </span>
                </div>

                <div className="order-product-details">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="order-product-bottom">
                    <strong>
                      Rs. {product.price.toLocaleString("en-PK")}
                    </strong>

                    {quantity === 0 ? (
                      <button
                        type="button"
                        className="order-add-btn"
                        onClick={() => addToCart(product.id)}
                      >
                        + Add
                      </button>
                    ) : (
                      <div className="order-quantity">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(product.id)}
                          aria-label={`Decrease ${product.name} quantity`}
                        >
                          −
                        </button>

                        <span>{quantity}</span>

                        <button
                          type="button"
                          onClick={() => addToCart(product.id)}
                          aria-label={`Increase ${product.name} quantity`}
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CART AND CHECKOUT */}
      <section className="order-checkout-section" id="order-cart">
        <div className="order-checkout-intro">
          <span className="ice-eyebrow">ALMOST THERE</span>
          <h2>
            Your <em>Cart.</em>
          </h2>
          <p>
            Review your selection, add your delivery details and send your
            order directly to us on WhatsApp.
          </p>

          <div className="order-checkout-tip">
            <span>✳</span>
            <div>
              <strong>Made your choice?</strong>
              <p>We are ready to make your cravings happen.</p>
            </div>
          </div>
        </div>

        <div className="order-checkout-content">
          {/* CART */}
          <div className="order-cart-box">
            <div className="order-cart-heading">
              <div>
                <span className="ice-eyebrow">YOUR SELECTION</span>
                <h3>Order Summary</h3>
              </div>

              <span className="order-cart-count">
                {totalItems} {totalItems === 1 ? "ITEM" : "ITEMS"}
              </span>
            </div>

            {cartItems.length === 0 ? (
              <div className="order-empty-cart">
                <span>🛍️</span>
                <h4>Your cart is empty</h4>
                <p>Explore our menu and add something delicious!</p>
                <a href="#order-menu">Explore Menu ↗</a>
              </div>
            ) : (
              <div className="order-cart-items">
                {cartItems.map((item) => (
                  <div className="order-cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="order-cart-item-info">
                      <h4>{item.name}</h4>
                      <span>
                        Rs. {item.price.toLocaleString("en-PK")} each
                      </span>

                      <div className="order-quantity cart-quantity">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.id)}
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => addToCart(item.id)}
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="order-cart-item-price">
                      <strong>
                        Rs.{" "}
                        {(item.price * item.quantity).toLocaleString("en-PK")}
                      </strong>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="order-cart-total">
              <div>
                <span>Total Items</span>
                <strong>{totalItems}</strong>
              </div>

              <div className="order-subtotal">
                <span>Subtotal</span>
                <strong>
                  Rs. {subtotal.toLocaleString("en-PK")}
                </strong>
              </div>

              <p>Delivery charges, if any, will be confirmed on WhatsApp.</p>
            </div>
          </div>

          {/* CUSTOMER DETAILS */}
          <form className="order-details-form" onSubmit={placeOrder}>
            <div className="order-form-heading">
              <span className="ice-eyebrow">DELIVERY DETAILS</span>
              <h3>Where should we send it?</h3>
            </div>

            <label htmlFor="customer-name">Your Name *</label>
            <input
              id="customer-name"
              type="text"
              placeholder="Enter your full name"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              required
            />

            <label htmlFor="customer-phone">Phone Number *</label>
            <input
              id="customer-phone"
              type="tel"
              placeholder="+92 3XX XXXXXXX"
              value={customerPhone}
              onChange={(event) => setCustomerPhone(event.target.value)}
              required
            />

            <label htmlFor="customer-address">Delivery Address *</label>
            <textarea
              id="customer-address"
              placeholder="Enter your complete delivery address"
              rows={3}
              value={customerAddress}
              onChange={(event) => setCustomerAddress(event.target.value)}
              required
            />

            <label htmlFor="payment-method">Payment Method</label>
            <select
              id="payment-method"
              value={paymentMethod}
              onChange={(event) => setPaymentMethod(event.target.value)}
            >
              <option>Cash on Delivery</option>
              <option>Bank Transfer (Confirm on WhatsApp)</option>
              <option>Other (Confirm on WhatsApp)</option>
            </select>

            <label htmlFor="order-notes">
              Special Instructions (Optional)
            </label>
            <textarea
              id="order-notes"
              placeholder="Any extra instructions for your order?"
              rows={3}
              value={orderNotes}
              onChange={(event) => setOrderNotes(event.target.value)}
            />

            <button
              type="submit"
              className="order-whatsapp-btn"
              disabled={cartItems.length === 0}
            >
              <span>Place Order on WhatsApp</span>
              <span>↗</span>
            </button>

            <p className="order-form-disclaimer">
              Your order details will open in WhatsApp. Review and send the
              message to confirm your order.
            </p>
          </form>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="order-bottom-cta">
        <span>ONE MORE BITE?</span>
        <h2>
          Good things
          <br />
          are worth <em>sharing.</em>
        </h2>
        <Link href="/contact" className="ice-primary-btn">
          Get in Touch <span>↗</span>
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="ice-footer">
        <div className="ice-footer-brand">
          <Link href="/">
            <img src="/images/molvi-logo.png" alt="Molvi On Snacks" />
          </Link>

          <p>
            Serving happiness, one delicious bite at a time.
          </p>
        </div>

        <div className="ice-footer-links">
          <Link href="/">Home</Link>
          <Link href="/ice-cream">Ice Creams</Link>
          <Link href="/shakes">Shakes</Link>
          <Link href="/samosas">Samosas</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/order">Order Now</Link>
        </div>

        <div className="ice-footer-bottom">
          <span>© 2026 Molvi On Snacks.</span>
          <span>Made with ♥ for food lovers.</span>
        </div>
      </footer>
    </main>
  );
}
