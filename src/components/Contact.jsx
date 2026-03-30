export default function Contact() {
  return (
    <section id="contact">
      <h2>Get In Touch</h2>

      <div className="grid">

        <div className="card">
          <h3>Phone</h3>
          <a href="tel:+919943718208">+91 9943718208</a>
        </div>

        <div className="card">
          <h3>Email</h3>
          <a href="mailto:deepika030516@gmail.com">
            deepika030516@gmail.com
          </a>
        </div>

        <div className="card">
          <h3>Location</h3>
          <p>Chennai, India</p>
        </div>

      </div>

      <div style={{marginTop:"40px"}}>
        <h3>Connect with me</h3>

        <div className="contact-row">
          <a href="https://github.com/DeepikaPanchatcharam" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>

          <a href="https://www.linkedin.com/in/deepika-panchatcharam/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>

    </section>
  );
}