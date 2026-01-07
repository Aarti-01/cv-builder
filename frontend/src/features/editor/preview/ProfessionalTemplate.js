export default function ProfessionalTemplate({ data }) {
  const DEFAULT_DATA = {
    basicDetails: {
      name: "Amit Verma",
      title: "Senior Software Engineer",
      email: "amit.verma@email.com",
      phone: "+91 98765 43210",
      location: "Delhi, India",
      summary:
        "Results-driven Software Engineer with 5+ years of experience in building scalable applications and leading teams.",
    },

    skills: [
      { name: "JavaScript" },
      { name: "React.js" },
      { name: "Node.js" },
      { name: "SQL" },
    ],

    experience: [
      {
        position: "Senior Software Engineer",
        company: "Tech Solutions Pvt Ltd",
        from: "Jan 2021",
        to: "Present",
        points: [
          "Built scalable frontend applications",
          "Led a team of 4 developers",
          "Improved application performance by 35%",
        ],
      },
    ],

    education: [
      {
        degree: "B.Tech in Computer Science",
        institute: "ABC Institute of Technology",
        from: "2016",
        to: "2020",
      },
    ],

    projects: [
      {
        title: "Resume Builder Platform",
        description:
          "Developed a resume builder with live preview and PDF export using React.",
      },
    ],

    socialProfiles: [
      { platform: "LinkedIn", link: "linkedin.com/in/amitverma" },
      { platform: "GitHub", link: "github.com/amitverma" },
    ],
  };

  const merged = {
    ...DEFAULT_DATA,
    ...data,
    basicDetails: {
      ...DEFAULT_DATA.basicDetails,
      ...data?.basicDetails,
    },
  };

  const {
    basicDetails,
    skills = [],
    experience = [],
    education = [],
    projects = [],
    socialProfiles = [],
  } = merged;

  return (
    <>
      <style>{`
        .cv-professional {
          width: 210mm;
          min-height: 297mm;
          padding: 40px;
          background: #fff;
          color: #111;
          font-family: "Times New Roman", serif;
          font-size: 14px;
          line-height: 1.5;
        }

        .cv-header {
          border-bottom: 2px solid #000;
          padding-bottom: 12px;
          margin-bottom: 20px;
        }

        .cv-header h1 {
          font-size: 28px;
          font-weight: 700;
        }

        .cv-header h2 {
          font-size: 14px;
          color: #444;
          margin: 6px 0;
        }

        .contact {
          font-size: 13px;
          color: #444;
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .section {
          margin-bottom: 20px;
        }

        .section h3 {
          font-size: 15px;
          font-weight: 700;
          text-transform: uppercase;
          border-bottom: 1px solid #000;
          padding-bottom: 4px;
          margin-bottom: 10px;
        }

        .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 12px 28px;
        }

        .job {
          margin-bottom: 16px;
        }

        .job-title {
          display: flex;
          justify-content: space-between;
          font-weight: 700;
        }

        .job-company {
          font-size: 13px;
          color: #444;
          margin-bottom: 6px;
        }

        .job ul {
          padding-left: 18px;
        }

        .job li {
          font-size: 13px;
        }

        .education-item {
          margin-bottom: 10px;
        }

        .education-meta {
          font-size: 13px;
          color: #555;
        }

        .project {
          margin-bottom: 10px;
        }

        .social span {
          display: block;
          font-size: 13px;
        }
      `}</style>

      <div className="cv-professional">
        <header className="cv-header">
          <h1>{basicDetails.name}</h1>
          <h2>{basicDetails.title}</h2>

          <div className="contact">
            {basicDetails.email && <span>{basicDetails.email}</span>}
            {basicDetails.phone && <span>{basicDetails.phone}</span>}
            {basicDetails.location && <span>{basicDetails.location}</span>}
          </div>
        </header>

        {basicDetails.summary && (
          <section className="section">
            <h3>Professional Summary</h3>
            <p>{basicDetails.summary}</p>
          </section>
        )}

          <section className="section">
            <h3>Core Skills</h3>
            <div className="skills-list">
              {skills.length > 0 && skills.map((s, i) => (
                <span key={i}>{s.name}</span>
              ))}
            </div>
          </section>

          <section className="section">
            <h3>Professional Experience</h3>
            {experience.length > 0 && experience.map((exp, i) => (
              <div key={i} className="job">
                <div className="job-title">
                  <span>{exp.position}</span>
                  <span>
                    {exp.from} – {exp.to || "Present"}
                  </span>
                </div>
                <div className="job-company">{exp.company}</div>
                <ul>
                  {exp.points?.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="section">
            <h3>Projects</h3>
            {projects.some(p => p.title?.trim()) &&  projects
              .filter(p => p.title?.trim())
              .map((p, i) => (
                <div key={i} className="project">
                  <strong>{p.title}</strong>
                  {p.description && <p>{p.description}</p>}
                </div>
              ))}
          </section>

          <section className="section">
            <h3>Education</h3>
            {education.length > 0 && education.map((edu, i) => (
              <div key={i} className="education-item">
                <strong>{edu.degree}</strong>
                <div className="education-meta">
                  {edu.institute} | {edu.from} – {edu.to}
                </div>
              </div>
            ))}
          </section>

          <section className="section social">
            <h3>Social Profiles</h3>
            {socialProfiles.length > 0 && socialProfiles.map((s, i) => (
              <span key={i}>
                <strong>{s.platform}:</strong> {s.link}
              </span>
            ))}
          </section>
      </div>
    </>
  );
}
