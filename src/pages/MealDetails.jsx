import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Page from "../components/Page.jsx";
import Tilt from "../components/Tilt.jsx";
import Magnetic from "../components/Magnetic.jsx";
import Reveal from "../components/Reveal.jsx";
import MealCard from "../components/MealCard.jsx";
import { useCart } from "../CartContext.jsx";
import { byId, meals, img } from "../data/meals.js";

const list = { show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } };
const item = { hidden: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0 } };

export default function MealDetails() {
  const { id } = useParams();
  const { add } = useCart();
    const [added, setAdded] = useState(false);
  const onAdd = (id) => {
    add(id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };
  const meal = byId(id) || byId("grilled-chicken-bowl");
  const n = meal.nutrition;
  const ingredients = meal.ingredients || ["Fresh seasonal ingredients", "Chef's special dressing", "Packed fresh daily"];
  const related = meals
    .filter((m) => m.id !== meal.id && m.category !== "featured" && m.category === (meal.category === "featured" ? "lunch" : meal.category))
    .slice(0, 4);
  const catLabel = meal.category === "featured" ? "Lunch" : meal.category;

  return (
    <Page>
      <div className="container">
        <p className="crumbs">
          <Link to="/">Home</Link> / <Link to={`/menu#${meal.category === "featured" ? "lunch" : meal.category}`} style={{ textTransform: "capitalize" }}>{catLabel}</Link> / {meal.name}
        </p>

        <section className="detail">
          <motion.div
            className="product-img"
            initial={{ opacity: 0, scale: 0.85, rotateY: -25 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Tilt max={14} className="detail-tilt">
              <div className="photo" style={{ height: 420 }}>
                <img src={img(meal.detailImage || meal.image)} alt={meal.name} />
              </div>
            </Tilt>
          </motion.div>

          <motion.div className="product-info" variants={list} initial="hidden" animate="show">
            <motion.h1 variants={item}>{meal.name}</motion.h1>
            <motion.div variants={item}>
              {meal.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </motion.div>
            <motion.p variants={item} className="price-big">Rs {meal.price}</motion.p>
            <motion.p variants={item}>
              {meal.description || `${meal.name} - fresh, balanced and made with care, ready in minutes.`}
            </motion.p>
            <motion.h3 variants={item}>Ingredients</motion.h3>
            <motion.ul variants={item} className="check-list">
              {ingredients.map((x) => <li key={x}>{x}</li>)}
            </motion.ul>
            <motion.h3 variants={item}>Nutrition Facts</motion.h3>
            <motion.div variants={item} className="table-wrap">
              <table>
                <thead>
                  <tr><th>Calories</th><th>Protein</th><th>Carbs</th><th>Fat</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{meal.kcal} kcal</td>
                    <td>{n ? `${n.protein} g` : "—"}</td>
                    <td>{n ? `${n.carbs} g` : "—"}</td>
                    <td>{n ? `${n.fat} g` : "—"}</td>
                  </tr>
                </tbody>
              </table>
            </motion.div>
            <motion.div variants={item}>
              <Magnetic>
                 <button className={`btn btn-lg glow ${added ? "btn-added" : ""}`} onClick={() => onAdd(meal.id)}>
  {added ? "Added ✓" : "Add to Cart"}
</button>
              </Magnetic>
            </motion.div>
          </motion.div>
        </section>

        <Reveal as="h2"><span className="h2">You May Also Like</span></Reveal>
        <div className="related-grid">
          {related.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.1}>
              <MealCard meal={m} />
            </Reveal>
          ))}
        </div>
      </div>
    </Page>
  );
}
