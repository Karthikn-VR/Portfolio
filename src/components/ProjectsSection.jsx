export default function ProjectsSection({ projectsData }) {
  return (
    <section className="projects" id="projects">
      <div className="section-head mono">
        <span>SELECTED WORKS / 01—06</span>
        <a href="https://github.com/Karthikn-VR?tab=repositories" target="_blank" rel="noreferrer">VIEW ALL ↗</a>
      </div>

      <div className="projects-cards">
        {projectsData.map((p, idx) => (
          <div key={p.n} className={`project-card ${p.demo ? 'has-demo' : ''}`}>
            <div className="project-card-img">
              {p.image && (
                <img
                  src={p.image}
                  alt={p.title}
                  className="project-card-image"
                  loading="lazy"
                />
              )}
              <div className="project-card-overlay" />
              <div className="project-card-top mono">
                <span>{p.n}</span>
                <span>{p.year}</span>
              </div>
            </div>
            <h3 className="project-card-title">{p.title}</h3>
            <p className="project-card-desc">{p.desc}</p>
            <div className="project-card-tags mono">
              {p.tags.map(t => <span key={t}>{t}</span>)}
            </div>
            <div className="project-card-links single">
              <a href={p.href} target="_blank" rel="noreferrer" className="gh-link">GitHub ↗</a>
            </div>

            {p.demo && (
              <a href={p.demo} target="_blank" rel="noreferrer" className="demo-overlay">
                <div className="demo-overlay-bg" />
                <span className="demo-overlay-text">Live Demo ↗</span>
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
