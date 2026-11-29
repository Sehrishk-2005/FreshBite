import { Link, NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../CartContext.jsx";
import { scrollToTarget } from "../lib/scroll.js";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/menu", label: "Menu" },
  { to: "/meal/grilled-chicken-bowl", label: "Meal Details" },
];

export default function Header() {
  const { count } = useCart();
  const location = useLocation();

  const goToOrder = () => {
    if (location.pathname === "/menu") scrollToTarget("#order");
  };

  return (
    <motion.header
      className="site-header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container header-inner">
        <Link to="/" className="logo" data-cursor="Home">
          Fresh<span>Bite</span>
        </Link>
        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className="nav-link glow">
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="nav-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="nav-text">{l.label}</span>
                </>
              )}
            </NavLink>
          ))}
          <Link to="/menu#order" className="cart-pill" onClick={goToOrder} data-cursor="Order">
            🛒
            <motion.b
              key={count}
              initial={{ scale: 1.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 15 }}
            >
              {count}
            </motion.b>
          </Link>
        </nav>
      </div>
    </motion.header>
  );
}