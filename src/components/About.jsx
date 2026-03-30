import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about">
      <h2>About Me</h2>

      <motion.p style={{maxWidth:"800px",margin:"auto"}}>
        Aspiring Software Developer with strong foundational knowledge in programming 
        and software development concepts. Skilled in Java, Python, and SQL.
      </motion.p>

      <div className="grid">

        <div className="card">
          <h3>Education</h3>
          <p>B.Tech IT (CGPA: 8.77)</p>
        </div>

        <div className="card">
          <h3>Development</h3>
          <p>Java, Python, SQL</p>
        </div>

        <div className="card">
          <h3>Testing</h3>
          <p>Manual Testing</p>
        </div>

        <div className="card">
          <h3>Certification</h3>
          <p>Java Full Stack</p>
        </div>

      </div>
    </section>
  );
}