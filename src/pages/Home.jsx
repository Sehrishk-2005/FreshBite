import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Page from "../components/Page.jsx";
import Hero3D from "../components/Hero3D.jsx";
import Tilt from "../components/Tilt.jsx";
import Magnetic from "../components/Magnetic.jsx";
import Reveal from "../components/Reveal.jsx";
import MealCard from "../components/MealCard.jsx";
import { categories, popularIds, byId, img } from "../data/meals.js";

const word = {
  hidden: { y: "110%" },
  show: (i) => ({ y: 0, transition: { duration: 0.9, delay: 0.25 + i * 0.12, ease: [0.22, 1, 0.36, 1] } }),
};

function Words({ text, className }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span className="word-mask" key={i}>
          <motion.span className="word" variants={word} initial="hidden" animate="show" custom={i}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

const features = [
  { icon: "🌿", title: "100% Natural" },
  { icon: "✅", title: "Dietitian Approved" },
  { icon: "🍃", title: "Customizable Plans" },
  { icon: "♻️", title: "Eco-Friendly Packaging" },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const imgRotate = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);

  return (
    <Page>
      <section className="hero" ref={heroRef}>
        <Hero3D />
        <div className="container hero-flex">
          <motion.div className="text" style={{ y: textY, opacity: fade }}>
            <span className="eyebrow"> Fresh · Healthy · Delivered</span>
            <h1>
              <Words text="Eat Healthy." />
              <br />
              <Words text="Feel Better." className="accent" />
            </h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }}>
              Fresh, nutritious and delicious meals - now just a click away!
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }}>
              <Magnetic>
                <Link to="/menu" className="btn btn-lg glow">Order Now →</Link>
              </Magnetic>
            </motion.div>
          </motion.div>
          <motion.div className="hero-visual" style={{ y: imgY, rotate: imgRotate }}>
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Tilt max={16} glare={false} className="hero-tilt">
                <motion.img
                  src={img("hero.png")}
                  alt="hero"
                  initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                />
              </Tilt>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              Fresh Meals ✦ Dietitian Approved ✦ 100% Natural ✦ Eco-Friendly ✦ Delivered Fast ✦ Healthy Food, Happy You ✦{" "}
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <Reveal as="h2"><span className="h2">Choose Your Category</span></Reveal>
        <div className="row cat-row">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <Tilt className="card cat-card">
                <Link to={`/menu#${c.id}`} data-cursor="Open" className="card-link">
                  <div className="photo" style={{ height: 130 }}>
                    <img src={img(c.image)} alt={c.title} loading="lazy" />
                  </div>
                  <h3>{c.title}</h3>
                </Link>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal as="h2"><span className="h2">Most Popular Meals</span></Reveal>
        <div className="row popular-row">
          {popularIds.map((id, i) => (
            <Reveal key={id} delay={i * 0.1}>
              <MealCard meal={byId(id)} />
            </Reveal>
          ))}
        </div>

        <Reveal as="h2"><span className="h2">Why Choose FreshBite?</span></Reveal>
        <div className="features">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1}>
              <Tilt className="feature glow" max={18}>
                <motion.div className="feature-icon" whileHover={{ rotate: 360, scale: 1.2 }} transition={{ duration: 0.7 }}>
                  {f.icon}
                </motion.div>
                <b>{f.title}</b>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </Page>
  );
}
