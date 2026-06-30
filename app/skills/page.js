import { skillCategories, services } from "../../lib/data";

export default function Skills() {
  return (
    <div className="container">
      <div className="skills-services">
        <div className="services">
          <h1 className="heading">Services</h1>
          <p className="description">What I can do for you</p>
          <div className="services-grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-header">
                  <i className={`service-icon ${service.icon}`}></i>
                  <h3 className="service-name">{service.name}</h3>
                </div>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="seperator"></div>
        <div className="skills">
          <h1 className="heading">My Skills</h1>
          <p className="description">Some of my skills grouped by categories</p>
          {skillCategories.map((category) => (
            <div key={category.name} className="skill-category">
              <h2 className="category-heading">{category.name}</h2>
              <div className="skills-grid">
                {category.skills.map((skill) => (
                  <div key={skill.id} className="skill-card">
                    <i className={`skill-icon ${skill.icon}`}></i>
                    <p className="skill-name">{skill.name}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
