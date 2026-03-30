import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero">

      <motion.h1 initial={{opacity:0,y:-60}} animate={{opacity:1,y:0}}>
        Deepika P
      </motion.h1>

      <motion.h2 initial={{opacity:0}} animate={{opacity:1}}>
        Aspiring Software Developer
      </motion.h2>

      <p>Chennai, India • B.Tech IT</p>

      <div className="contact-row">
        <a href="tel:+919943718208">📞 Phone</a>

        <a href="mailto:deepika030516@gmail.com">
          ✉ Email
        </a>

        <a 
          href="https://www.linkedin.com/in/deepika-panchatcharam/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>

        <a 
          href="https://github.com/DeepikaPanchatcharam"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>

      <div className="hero-buttons">
        <a href="#projects" className="btn-primary">View Projects</a>
        <a href="#contact" className="btn-outline">Get In Touch</a>
      </div>

    </section>
  );
}