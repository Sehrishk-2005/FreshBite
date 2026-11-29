import { useState } from "react";
import { Link } from "react-router-dom";
import Tilt from "./Tilt.jsx";
import Magnetic from "./Magnetic.jsx";
import { useCart } from "../CartContext.jsx";
import { img } from "../data/meals.js";

export default function MealCard({ meal }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    add(meal.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <Tilt className="card">
      <Link to={`/meal/${meal.id}`} data-cursor="View" className="card-link">
        <div className="photo">
          <img src={img(meal.image)} alt={meal.name} loading="lazy" />
        </div>
        <h3>{meal.name}</h3>
      </Link>
      <div className="tags">
        {meal.tags.map((t) => (
          <span className="tag" key={t}>{t}</span>
        ))}
      </div>
      <p className="price">{meal.kcal} kcal - Rs {meal.price}</p>
      <Magnetic strength={0.25}>
        <button className={`btn glow ${added ? "btn-added" : ""}`} onClick={onAdd}>
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </Magnetic>
    </Tilt>
  );
}