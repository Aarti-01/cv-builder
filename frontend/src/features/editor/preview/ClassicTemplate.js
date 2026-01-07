export default function ClassicTemplate({ data }) {
  const {
    basicDetails = {},
    education = [],
    experience = [],
    skills = [],
    projects = [],
    socialProfiles = [],
  } = data;

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          background: #eaeaea;
        }

        .cv.enhancv {
          width: 210mm;
          min-height: 297mm;
          margin: 20px auto;
          padding: 32px;
          background: #fff;
          color: #111;
          font-family: "Times New Roman", serif;
          font-size: 14px;
          line-height: 1.45;
        }

        /* HEADER */
        .cv-header {
          text-align: left;
        }

        .name {
          font-size: 36px;
          font-weight: 800;
          letter-spacing: 1px;
          margin-bottom: 6px;
        }

        .title {
          color: #6f9f6f;
          font-size: 15px;
          font-weight: 600;
          margin-bottom: 6px;
        }

        .contact-row {
          font-size: 13px;
          color: #444;
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        /* SECTIONS */
        .cv-section {
          margin-top: 18px;
          min-height: 50px;
        }

        .cv-section h3 {
          font-size: 15px;
          font-weight: 700;
          border-bottom: 3px solid #000;
          padding-bottom: 4px;
          margin-bottom: 8px;
        }

        /* SKILLS */
        .skills-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 30px;
        }

        .skills-grid span {
          border-bottom: 1px solid #ccc;
          padding-bottom: 2px;
        }

        /* EXPERIENCE */
        .job {
          margin-bottom: 14px;
        }

        .job h4 {
          font-size: 15px;
          font-weight: 700;
        }

        .job-meta {
          font-size: 13px;
          color: #555;
          display: flex;
          gap: 12px;
          margin-bottom: 6px;
          flex-wrap: wrap;
        }

        .job ul {
          padding-left: 18px;
        }

        .job li {
          margin-bottom: 4px;
        }

        /* EDUCATION */
        .education strong {
          font-size: 14px;
        }

        /* PROJECTS */
        .project {
          margin-bottom: 10px;
        }

        /* SOCIAL */
        .social-item {
          font-size: 13px;
          margin-bottom: 4px;
        }
      `}</style>

      <div className="cv enhancv">
        {/* HEADER */}
        <header className="cv-header">
          <h1 className="name">{basicDetails.name || "Your Name"}</h1>

          {basicDetails.title && (
            <h2 className="title">{basicDetails.title}</h2>
          )}

          <div className="contact-row">
            {basicDetails.email && <span>{basicDetails.email}</span>}
            {basicDetails.phone && <span>{basicDetails.phone}</span>}
            {basicDetails.address && <span>{basicDetails.address}</span>}
          </div>
        </header>

        {/* SUMMARY */}
          <section className="cv-section">
            <h3>SUMMARY</h3>
        {basicDetails.summary && (
            <p>{basicDetails.summary}</p>
          )}
          </section>

          {/* EDUCATION */}
          <section className="cv-section">
            <h3>EDUCATION</h3>

            {education.length > 0 && education.map((edu, i) => (
              <div key={i} className="education">
                <strong>{edu.degree}</strong>
                <p>{edu.institute}</p>
                <span>{edu.percentage}</span>
              </div>
            ))}
          </section>

        {/* SKILLS */}
          <section className="cv-section">
            <h3>SKILLS</h3>
        {skills.length > 0 && (
            <div className="skills-grid">
              {skills.map((s, i) => (
                <span key={i}>{s.name}</span>
              ))}
            </div>
        )}
          </section>

        {/* EXPERIENCE */}
          <section className="cv-section">
            <h3>EXPERIENCE</h3>

            {experience.length > 0 && experience.map((exp, i) => (
              <div key={i} className="job">
                <h4>{exp.position}</h4>

                <div className="job-meta">
                  <span>{exp.company}</span>
                  <span>
                    {exp.from} – {exp.to || "Present"}
                  </span>
                </div>

                {exp.points?.length > 0 && (
                  <ul>
                    {exp.points.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>

        {/* PROJECTS */}
        {projects.some(p => p.title) && (
          <section className="cv-section">
            <h3>PROJECTS</h3>

            {projects.map((p, i) => (
              <div key={i} className="project">
                <strong>{p.title}</strong>
                {p.description && <p>{p.description}</p>}
              </div>
            ))}
          </section>
        )}

        {/* SOCIAL PROFILES */}
          <section className="cv-section">
            <h3>SOCIAL PROFILES</h3>

            {socialProfiles.length > 0 && socialProfiles.map((s, i) => (
              <div key={i} className="social-item">
                <strong>{s.platform}:</strong> {s.link}
              </div>
            ))}
          </section>
      </div>
    </>
  );
}
