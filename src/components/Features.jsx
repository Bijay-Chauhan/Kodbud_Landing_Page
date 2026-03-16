import { motion } from "framer-motion";
import { FaRocket, FaLock, FaCloud, FaRobot } from "react-icons/fa";
import "./Features.css";

const features = [
  { icon: <FaRocket />, title: "Fast Performance" },
  { icon: <FaLock />, title: "Secure Platform" },
  { icon: <FaCloud />, title: "Cloud Storage" },
  { icon: <FaRobot />, title: "AI Automation" },
];

function Features() {
  return (
    <section id="features" className="section">
      <h2>Our Features</h2>

      <div className="grid">
        {features.map((f, index) => (
          <motion.div className="card" key={index} whileHover={{ scale: 1.05 }}>
            <div className="icon">{f.icon}</div>

            <h3>{f.title}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Features;
