import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Reveal>
        <div className="container footer-grid">
          <div>
            <div className="logo logo-light">FreshBite</div>
            Healthy Food, Happy You
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/meal/grilled-chicken-bowl">Meal Details</Link></li>
            </ul>
          </div>
          <div>
            <h4>Categories</h4>
            <ul>
              <li><Link to="/menu#breakfast">Breakfast</Link></li>
              <li><Link to="/menu#lunch">Lunch</Link></li>
              <li><Link to="/menu#dinner">Dinner</Link></li>
            </ul>
          </div>
        </div>
        <p className="copy">© 2026 FreshBite. All rights reserved.</p>
      </Reveal>
    </footer>
  );
}
