export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="grid">

        <div className="card">
          <h3>Library Management System</h3>
          <p>Full-stack app using Spring Boot & React.</p>

          <div className="tags">
            <span>Java</span>
            <span>Spring Boot</span>
            <span>React</span>
            <span>MySQL</span>
          </div>
        </div>

        <div className="card">
          <h3>Blockchain Project</h3>
          <p>Secure system using blockchain.</p>

          <div className="tags">
            <span>Blockchain</span>
            <span>Java</span>
          </div>
        </div>

        <div className="card">
          <h3>Testing Project</h3>
          <p>Manual testing on SHEIN app.</p>

          <div className="tags">
            <span>Manual Testing</span>
            <span>Test Cases</span>
          </div>
        </div>

      </div>
    </section>
  );
}