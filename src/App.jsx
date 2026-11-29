import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import SmoothScroll from "./components/SmoothScroll.jsx";
import Cursor from "./components/Cursor.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import MealDetails from "./pages/MealDetails.jsx";
import { scrollToTarget } from "./lib/scroll.js";

export default function App() {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  // Page badalne par upar se shuru karo (hash ho to us section tak jao)
  useEffect(() => {
    if (location.hash) {
      const t = setTimeout(() => scrollToTarget(location.hash), 700);
      return () => clearTimeout(t);
    }
    scrollToTarget(0, { immediate: true, offset: 0 });
  }, [location.pathname, location.hash]);

  return (
    <>
      <SmoothScroll />
      <Cursor />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <Header />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/meal/:id" element={<MealDetails />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
}
