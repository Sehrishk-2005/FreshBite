import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Page from "../components/Page.jsx";
import Reveal from "../components/Reveal.jsx";
import MealCard from "../components/MealCard.jsx";
import Magnetic from "../components/Magnetic.jsx";
import { useCart } from "../CartContext.jsx";
import { categories, byCategory, byId, img } from "../data/meals.js";
import { scrollToTarget } from "../lib/scroll.js";

// ⚠️ Yahan apne asli account numbers likhein
const PAYMENTS = [
  { id: "cod", label: "Cash on Delivery", icon: "💵" },
  { id: "jazzcash", label: "JazzCash", icon: "📱", account: "0300-0000000", title: "FreshBite" },
  { id: "easypaisa", label: "Easypaisa", icon: "📲", account: "0300-0000000", title: "FreshBite" },
  { id: "bank", label: "Bank Transfer", icon: "🏦", account: "PK00 XXXX 0000 0000 0000 0000", title: "FreshBite - Bank Name" },
];

export default function Menu() {
  const { items, total, count, add, decrease, remove, clear } = useCart();
  const [done, setDone] = useState(null);
  const [orderType, setOrderType] = useState("delivery");
  const [payment, setPayment] = useState("cod");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const matches = (m) =>
    !q ||
    m.name.toLowerCase().includes(q) ||
    m.category.includes(q) ||
    m.tags.some((t) => t.toLowerCase().includes(q));

  const totalMatches = categories.reduce((s, c) => s + byCategory(c.id).filter(matches).length, 0);
  const tableRows = categories.flatMap((c) => byCategory(c.id)).filter(matches);
  const pay = PAYMENTS.find((p) => p.id === payment);

  const submit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    setDone({
      total,
      count,
      name: e.target.elements.name.value,
      type: orderType,
      payment: pay.label,
    });
    clear();
    e.target.reset();
    setOrderType("delivery");
    setPayment("cod");
  };

  return (
    <Page>
      <section className="banner">
        <div className="container">
          <motion.h1 initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            Our Menu
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            Healthy meals for every craving.
          </motion.p>
        </div>
      </section>

      <div className="container">
        {/* ---------- Search bar ---------- */}
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search meals... e.g. salmon, vegan, protein"
            aria-label="Search meals"
          />
          {query && (
            <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Clear search">
              ✕
            </button>
          )}
        </div>
        {q && (
          <p className="search-info">
            {totalMatches} {totalMatches === 1 ? "meal" : "meals"} found for “{query}”
          </p>
        )}

        <div className="jump">
          {categories.map((c) => (
            <button key={c.id} className="glow" onClick={() => scrollToTarget(`#${c.id}`)}>
              {c.title}
            </button>
          ))}
        </div>

        {q && totalMatches === 0 && (
          <div className="no-results">
            😕 Koi meal nahi mila. Kuch aur search karein (jaise "bowl", "vegan", "chicken").
          </div>
        )}

        {categories.map((c) => {
          const list = byCategory(c.id).filter(matches);
          if (list.length === 0) return null;
          return (
            <section id={c.id} key={c.id}>
              <Reveal as="h2"><span className="h2">{c.title}</span></Reveal>
              <p className="section-sub">{c.text}</p>
              <div className="meal-grid">
                {list.map((meal, i) => (
                  <Reveal key={meal.id} delay={(i % 3) * 0.1}>
                    <MealCard meal={meal} />
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}

        {tableRows.length > 0 && (
          <>
            <Reveal as="h2"><span className="h2">Full Menu: Calories &amp; Price</span></Reveal>
            <Reveal>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>Category</th><th>Meal</th><th>Calories</th><th>Price</th></tr>
                  </thead>
                  <tbody>
                    {tableRows.map((m) => (
                      <tr key={m.id}>
                        <td style={{ textTransform: "capitalize" }}>{m.category}</td>
                        <td>{m.name}</td>
                        <td>{m.kcal} kcal</td>
                        <td>Rs {m.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </>
        )}

        {/* ---------- Place Your Order ---------- */}
        <section id="order">
          <Reveal as="h2"><span className="h2">Place Your Order</span></Reveal>

          <div className="order-wrap">
            <div className="cart-box">
              <h3>🛒 Your Cart {count > 0 && <span className="cart-count">{count} items</span>}</h3>

              {items.length === 0 ? (
                <p className="cart-empty">
                  Cart abhi khali hai. Upar se meals ko <b>Add to Cart</b> karein, wo yahan aa jayenge.
                </p>
              ) : (
                <ul className="cart-list">
                  <AnimatePresence initial={false}>
                    {items.map(({ id, qty }) => {
                      const m = byId(id);
                      return (
                        <motion.li
                          key={id}
                          layout
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 30, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="cart-item"
                        >
                          <img src={img(m.image)} alt={m.name} />
                          <div className="cart-info">
                            <b>{m.name}</b>
                            <span>Rs {m.price} · {m.kcal} kcal</span>
                          </div>
                          <div className="qty">
                            <button type="button" onClick={() => decrease(id)} aria-label="kam karein">−</button>
                            <span>{qty}</span>
                            <button type="button" onClick={() => add(id)} aria-label="barhayein">+</button>
                          </div>
                          <div className="line-total">Rs {m.price * qty}</div>
                          <button type="button" className="rm" onClick={() => remove(id)} aria-label="hatayein">✕</button>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}

              {items.length > 0 && (
                <div className="cart-total">
                  <span>Total</span>
                  <motion.b key={total} initial={{ scale: 1.25 }} animate={{ scale: 1 }}>Rs {total}</motion.b>
                </div>
              )}
            </div>

            <form className="order-form" onSubmit={submit}>
              <div>
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" name="name" placeholder="Your Name" required />
              </div>
              <div>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="example@gmail.com" required />
              </div>
              <div className="full">
                <label htmlFor="phone">Phone</label>
                <input type="text" id="phone" name="phone" placeholder="03xx xxxxxxx" required />
              </div>

              <div className="full">
                <label>Order Type</label>
                <div className="radio-group">
                  <label>
                    <input type="radio" name="type" value="delivery" checked={orderType === "delivery"} onChange={() => setOrderType("delivery")} /> Delivery
                  </label>
                  <label>
                    <input type="radio" name="type" value="pickup" checked={orderType === "pickup"} onChange={() => setOrderType("pickup")} /> Pickup
                  </label>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {orderType === "delivery" && (
                  <motion.div
                    className="full"
                    key="address"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: "hidden" }}
                  >
                    <label htmlFor="address">Delivery Address</label>
                    <textarea id="address" name="address" rows="2" placeholder="House #, Street, Area, City" required></textarea>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ---------- Payment method ---------- */}
              <div className="full">
                <label>Payment Method</label>
                <div className="pay-grid">
                  {PAYMENTS.map((p) => (
                    <label key={p.id} className={`pay-opt ${payment === p.id ? "on" : ""}`}>
                      <input
                        type="radio"
                        name="payment"
                        value={p.id}
                        checked={payment === p.id}
                        onChange={() => setPayment(p.id)}
                      />
                      <span className="pay-icon">{p.icon}</span>
                      <span>{p.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <AnimatePresence initial={false} mode="wait">
                {payment !== "cod" && (
                  <motion.div
                    className="full pay-box"
                    key={payment}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p>
                      Pehle <b>Rs {total}</b> is account par bhejein:
                    </p>
                    <p className="pay-account">
                      <b>{pay.label}</b> · {pay.title}
                      <br />
                      <span>{pay.account}</span>
                    </p>
                    <label htmlFor="txn">Transaction ID / Reference No.</label>
                    <input type="text" id="txn" name="txn" placeholder="Payment karne ke baad ID likhein" required />
                  </motion.div>
                )}
                {payment === "cod" && (
                  <motion.p
                    className="full pay-cod"
                    key="cod"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    💵 Order milne par cash de dein.
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="full">
                <label htmlFor="note">Special Instructions</label>
                <textarea id="note" name="note" rows="3"></textarea>
              </div>
              <div className="full">
                <Magnetic>
                  <button type="submit" className="submit-btn glow" disabled={items.length === 0}>
                    {items.length === 0 ? "Cart khali hai" : `Submit Order · Rs ${total}`}
                  </button>
                </Magnetic>
              </div>
              <AnimatePresence>
                {done && (
                  <motion.div
                    className="full order-ok"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    ✅ Shukriya {done.name}! Aap ka {done.type} order ({done.count} items, Rs {done.total}) mil gaya hai. Payment: {done.payment}.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </section>
      </div>
    </Page>
  );
}
