import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Page from "../components/Page.jsx";
import Reveal from "../components/Reveal.jsx";
import MealCard from "../components/MealCard.jsx";
import Magnetic from "../components/Magnetic.jsx";
import { useCart } from "../CartContext.jsx";
import { categories, byCategory, byId, img } from "../data/meals.js";
import { scrollToTarget } from "../lib/scroll.js";

export default function Menu() {
  const { items, total, count, add, decrease, remove, clear } = useCart();
  const [done, setDone] = useState(null);
  const [orderType, setOrderType] = useState("delivery");
  const tableRows = categories.flatMap((c) => byCategory(c.id));

  const submit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    setDone({ total, count, name: e.target.elements.name.value, type: orderType });
    clear();
    e.target.reset();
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
        <div className="jump">
          {categories.map((c) => (
            <button key={c.id} className="glow" onClick={() => scrollToTarget(`#${c.id}`)}>
              {c.title}
            </button>
          ))}
        </div>

        {categories.map((c) => (
          <section id={c.id} key={c.id}>
            <Reveal as="h2"><span className="h2">{c.title}</span></Reveal>
            <p className="section-sub">{c.text}</p>
            <div className="meal-grid">
              {byCategory(c.id).map((meal, i) => (
                <Reveal key={meal.id} delay={(i % 3) * 0.1}>
                  <MealCard meal={meal} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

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

        <section id="order">
          <Reveal as="h2"><span className="h2">Place Your Order</span></Reveal>

          <div className="order-wrap">
            <div className="cart-box">
              <h3>🛒 Your Cart {count > 0 && <span className="cart-count">{count} items</span>}</h3>

              {items.length === 0 ? (
                <p className="cart-empty">
                  Cart is empty yet. <b>Add to Cart</b> any meal.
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
                    <textarea
                      id="address"
                      name="address"
                      rows="2"
                      placeholder="House #, Street, Area, City"
                      required
                    ></textarea>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="full">
                <label htmlFor="note">Special Instructions</label>
                <textarea id="note" name="note" rows="3"></textarea>
              </div>
              <div className="full">
                <Magnetic>
                  <button type="submit" className="submit-btn glow" disabled={items.length === 0}>
                    {items.length === 0 ? "Cart is empty!" : `Submit Order · Rs ${total}`}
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
                    ✅ Thank you {done.name}! Your order ({done.count} items, Rs {done.total}) is received.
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