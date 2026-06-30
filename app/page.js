import Link from "next/link";

export default function Page() {
  return (
    <div className="container">
      <div className="home">
        <div className="hero-text">
          <div className="role-badge"><span></span>Web Developer</div>
          <h1 className="title">Muddasar Ali</h1>
          <p className="tagline">
            I develop modern, responsive, and visually appealing websites using
            the latest technologies. My focus is on building digital products
            that provide seamless user experiences.
          </p>

          <a href="/Muddasar Ali Ghafoor.pdf" download className="btn">
            <button>
              <i className="fa-solid fa-download"></i>
              Download CV
            </button>
          </a>

          <div className="page-links">
            <Link href="/skills" className="page-link"><i className="fa-solid fa-arrow-right"></i>Skills and Services</Link>
            <Link href="/work" className="page-link"><i className="fa-solid fa-arrow-right"></i>Projects</Link>
            <Link href="/contact" className="page-link"><i className="fa-solid fa-arrow-right"></i>Let's work together</Link>
          </div>

          <div className="quick-highlights">
            <div className="highlight">
              <h2>08</h2>
              <p>Technologies Mastered</p>
            </div>
            <div className="highlight">
              <h2>03</h2>
              <p>Years of Experience</p>
            </div>
            <div className="highlight">
              <h2>07</h2>
              <p>Projects Completed</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="profile-image">
            <img src="/pic.png" alt="Muddasar" />
            <div className="rotating-line"></div>
          </div>
        </div>
      </div>
    </div >
  );
}
