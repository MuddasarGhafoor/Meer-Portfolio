import { projects } from "../../lib/data";

export default function Work() {
  return (
    <div className="container">
      <div className="work">
        <h1 className="heading">Projects</h1>
        <p className="description">Here is some of my work.</p>

        <div className="cards">
          {projects.map((project) => (
            <div key={project.id} className="card">
              <div className="card-img">
                <img src={project.image} alt={project.title} className="img-box" />
              </div>

              <div className="card-content">
                <h2 className="card-title">{project.title}</h2>
                <p className="card-desc">{project.description}</p>

                <a href={project.link} target="_blank" className="card-btn">
                  <i className="fa-solid fa-arrow-right"></i>
                  View Project
                </a>
              </div>
                <div className="tech-icons">
                  {project.tech.map((icon, index) => (
                    <i key={index} className={icon}></i>
                  ))}
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
