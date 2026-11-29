import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Page from "../components/Page.jsx";
import Reveal from "../components/Reveal.jsx";
import MealCard from "../components/MealCard.jsx";
import Magnetic from "../components/Magnetic.jsx";
import { useCart } from "../CartContext.jsx";
import { categories, byCategory, byId, img } from "../data/meals.js";
import { scrollToTarget } from "../lib/scroll.js";

// IMPORTANT: Replace these with your real account details.
const ONLINE_METHODS = [
  { id: "jazzcash", label: "JazzCash", title: "FreshBite", account: "0300-0000000" },
  { id: "easypaisa", label: "Easypaisa", title: "FreshBite", account: "0300-0000000" },
  { id: "bank", label: "Bank Transfer", title: "FreshBite - Bank Name", account: "PK00 XXXX 0000 0000 0000 0000" },
];

export default function Menu() {
  const { items, total, count, add, decrease, remove, clear } = useCart();
  const [done, setDone] = useState(null);
  const [orderType, setOrderType] = useState("delivery");
  const [payment, setPayment] = useState("cod"); // "cod" or "online"
  const [method, setMethod] = useState(""); // selected online transfer method
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const matches = (m) =>
    !q ||
    m.name.toLowerCase().includes(q) ||
    m.category.includes(q) ||
    m.tags.some((t) => t.toLowerCase().includes(q));

  const totalMatches = categories.reduce((s, c) => s + byCategory(c.id).filter(matches).length, 0);
  const tableRows = categories.flatMap((c) => byCategory(c.id)).filter(matches);

  const codLabel = orderType === "delivery" ? "Cash on Delivery" : "Cash on Pickup";
  const selected = ONLINE_METHODS.find((m) => m.id === method);

  const submit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    setDone({
      total,
      count,
      name: e.target.elements.name.value,
      type: orderType,
      payment: payment === "cod" ? codLabel : `Online Transfer (${selected.label})`,
      online: payment === "online",
    });
    clear();
    e.target.reset();
    setOrderType("delivery");
    setPayment("cod");
    setMethod("");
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
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search meals, e.g. salmon, vegan, protein"
            aria-label="Search meals"
          />
          {query && (
            <button type="button" className="search-clear" onClick={() => setQuery("")}>
              Clear
            </button>
          )}
        </div>
        {q && (
          <p className="search-info">
            {totalMatches} {totalMatches === 1 ? "meal" : "meals"} found for "{query}"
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
            No meals found. Try a different keyword, such as "bowl", "vegan" or "chicken".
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
              <h3>Your Cart {count > 0 && <span className="cart-count">{count} {count === 1 ? "item" : "items"}</span>}</h3>

              {items.length === 0 ? (
                <p className="cart-empty">
                  Your cart is empty. Add meals from the menu above and they will appear here.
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
                            <button type="button" onClick={() => decrease(id)} aria-label="Decrease quantity">−</button>
                            <span>{qty}</span>
                            <button type="button" onClick={() => add(id)} aria-label="Increase quantity">+</button>
                          </div>
                          <div className="line-total">Rs {m.price * qty}</div>
                          <button type="button" className="rm" onClick={() => remove(id)}>Remove</button>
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
                <input type="text" id="name" name="name" placeholder="Your name" required />
              </div>
              <div>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="example@gmail.com" required />
              </div>
              <div className="full">
                <label htmlFor="phone">Phone Number</label>
                <input type="text" id="phone" name="phone" placeholder="03XX XXXXXXX" required />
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
                    <textarea id="address" name="address" rows="2" placeholder="House number, street, area, city" required></textarea>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ---------- Payment method ---------- */}
              <div className="full">
                <label>Payment Method</label>
                <div className="pay-grid">
                  <label className={`pay-opt ${payment === "cod" ? "on" : ""}`}>
                    <input type="radio" name="payment" value="cod" checked={payment === "cod"} onChange={() => { setPayment("cod"); setMethod(""); }} />
                    <span>{codLabel}</span>
                  </label>
                  <label className={`pay-opt ${payment === "online" ? "on" : ""}`}>
                    <input type="radio" name="payment" value="online" checked={payment === "online"} onChange={() => setPayment("online")} />
                    <span>Online Transfer</span>
                  </label>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {payment === "cod" && (
                  <motion.p
                    className="full pay-note"
                    key="cod"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{ overflow: "hidden" }}
                  >
                    Please pay in cash when your order {orderType === "delivery" ? "arrives" : "is ready for pickup"}.
                  </motion.p>
                )}

                {payment === "online" && (
                  <motion.div
                    className="full pay-box"
                    key="online"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: "hidden" }}
                  >
                    <p className="pay-title">Select a transfer method</p>
                    <div className="pay-sub">
                      {ONLINE_METHODS.map((m) => (
                        <label key={m.id} className={`pay-opt ${method === m.id ? "on" : ""}`}>
                          <input
                            type="radio"
                            name="method"
                            value={m.id}
                            checked={method === m.id}
                            onChange={() => setMethod(m.id)}
                            required
                          />
                          <span>{m.label}</span>
                        </label>
                      ))}
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                      {selected && (
                        <motion.div
                          key={selected.id}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <p className="pay-help">
                            Please transfer <b>Rs {total}</b> to the account below, then enter your transaction ID to confirm your order.
                          </p>
                          <div className="pay-account">
                            <div><span>Method</span><b>{selected.label}</b></div>
                            <div><span>Account Title</span><b>{selected.title}</b></div>
                            <div><span>Account Number</span><b>{selected.account}</b></div>
                          </div>
                          <label htmlFor="txn">Transaction ID</label>
                          <input type="text" id="txn" name="txn" placeholder="Enter the transaction ID from your payment receipt" required />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="full">
                <label htmlFor="note">Special Instructions</label>
                <textarea id="note" name="note" rows="3" placeholder="Optional"></textarea>
              </div>
              <div className="full">
                <Magnetic>
                  <button type="submit" className="submit-btn glow" disabled={items.length === 0}>
                    {items.length === 0 ? "Your cart is empty" : `Submit Order · Rs ${total}`}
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
                    Thank you, {done.name}. Your {done.type} order of {done.count} {done.count === 1 ? "item" : "items"} (Rs {done.total}) has been received.
                    Payment method: {done.payment}.{done.online ? " We will verify your payment shortly." : ""}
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
