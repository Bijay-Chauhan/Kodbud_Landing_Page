import { motion } from "framer-motion";
import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <motion.div
          className="hero-text"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1>Empower Your Business With Technology</h1>

          <p>
            Smart digital solutions that help your business grow faster in the
            modern competitive market.
          </p>

          <button className="btn">Get Started</button>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
            alt="tech"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
