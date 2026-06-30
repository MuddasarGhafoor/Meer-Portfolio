export default function About() {
  const startDate = new Date("2023-01-01");
  const today = new Date();

  let experienceYears = today.getFullYear() - startDate.getFullYear();

  if (
    today.getMonth() < startDate.getMonth() ||
    (today.getMonth() === startDate.getMonth() && today.getDate() < startDate.getDate())
  ) {
    experienceYears--;
  }

  return (
    <div className="container">
      <div className="about">
        <div className="profile-panel">
          <img src="/pic.png" alt="profile" className="profile-img" />
          <div className="profile">
            <div className="contact-list">
              <p><strong>Name:</strong>Muddasar Ali Ghafoor</p>
              <p><strong>Profession:</strong>Web Developer</p>
              <p><strong>Experience:</strong>{experienceYears} Years</p>
              <p><strong>Email:</strong>muddasaralighafoor@gmail.com</p>
              <p><strong>Languages:</strong>English, Urdu</p>
            </div>
          </div>
        </div>

        <div className="about-content">
          <section>
            <h1 className="heading">About Me</h1>
            <p className="description">
              I'm a passionate web developer focused on building clean, modern,
              and visually appealing responsive websites. With {experienceYears} years of experience,
              I specialize in developing smooth UIs, connecting databases, API integration, and full-stack applications.
            </p>
            <p className="description">
              Outside of coding, I love design, animations, and discovering new
              creative ideas. I believe in continuous learning and building something
              better every day.
            </p>
          </section>
          <div className="seperator"></div>
          <div className="background">
            <section>
              <h2>Experience</h2>
              <div className="timeline">
                <div className="timeline-item">
                  <span className="year">Jan 2026 — May 2026</span>
                  <h3>Web Developer</h3>
                  <p>Villaex Technologies</p>
                </div>
                <div className="timeline-item">
                  <span className="year">Jun 2025 — Dec 2025</span>
                  <h3>Web Developer</h3>
                  <p>NYTE - (Unfinished Project)</p>
                </div>
              </div>
            </section>
            <section>
              <h2>Education</h2>
              <div className="timeline">
                <div className="timeline-item">
                  <span className="year">2024 — 2028</span>
                  <h3>Software Engineering</h3>
                  <p>COMSATS University Lahore</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
