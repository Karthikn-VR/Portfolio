export default function EducationSection() {
  return (
    <section className="education" id="education">
      <div className="section-head mono">
        <span>EDUCATION</span>
        <span>2020 — 2026</span>
      </div>
      <div className="edu-grid">
        <div className="edu-card">
          <div className="edu-top mono">
            <span>01 — B.E</span>
            <span>CHENNAI, IN</span>
          </div>
          <div className="edu-main">
            <h3>SA Engineering College</h3>
            <p className="edu-degree">B.E Computer Science and Engineering</p>
            <div className="edu-meta mono">
              <span>2022 — 2026</span>
              <span>•</span>
              <span>CGPA 8.6 / 10</span>
            </div>
          </div>
          <a
            className="edu-foot mono"
            href="https://saec.ac.in/"
            target="_blank"
            rel="noreferrer"
            aria-label="S.A. Engineering College website"
          >
            <span>SAEC • ANNA UNIVERSITY</span>
            <span>↗</span>
          </a>
        </div>

        <div className="edu-card">
          <div className="edu-top mono">
            <span>02 — HSC</span>
            <span>CHENNAI, IN</span>
          </div>
          <div className="edu-main">
            <h3>ICF Higher Secondary School</h3>
            <p className="edu-degree">12th Standard — Computer Science</p>
            <div className="edu-meta mono">
              <span>2020 — 2022</span>
              <span>•</span>
              <span>73%</span>
            </div>
          </div>
          <a
            className="edu-foot mono"
            href="https://hss.icfschools.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="ICF Higher Secondary School website"
          >
            <span>ICF HSS • CHENNAI</span>
            <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
