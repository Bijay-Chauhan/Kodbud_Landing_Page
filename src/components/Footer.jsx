import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer>
      <p>© 2026 TechNova</p>

      <div className="socials">
        <FaGithub />

        <FaLinkedin />

        <FaTwitter />
      </div>
    </footer>
  );
}

export default Footer;
