export default function ModernTemplate({ data }) {
  const {
    basicDetails = {},
    skills = [],
    languages = [],
    hobbies = [],
    education = [],
    experience = [],
  } = data;

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #eaeaea; font-family: Arial, sans-serif; }

        .cv {
          width: 210mm;
          min-height: 297mm;
          display: grid;
          grid-template-columns: 35% 65%;
          background: #fff;
        }

        .sidebar {
          background: #1f2933;
          color: #fff;
          padding: 32px 24px;
        }

        .profile-pic {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          margin: 0 auto 20px;
          overflow: hidden;
          border: 4px solid #fff;
        }

        .profile-pic img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .sidebar h1 {
          text-align: center;
          font-size: 24px;
          margin-bottom: 4px;
        }

        .sidebar h2 {
          text-align: center;
          font-size: 14px;
          font-weight: 400;
          color: #9ca3af;
          margin-bottom: 24px;
        }

        .side-section {
          margin-bottom: 24px;
        }

        .side-section h3 {
          font-size: 14px;
          border-bottom: 1px solid #374151;
          padding-bottom: 6px;
          margin-bottom: 10px;
          text-transform: uppercase;
        }

        .side-section p, .side-section li {
          font-size: 13px;
          margin-bottom: 6px;
          color: #e5e7eb;
        }

        .side-section ul {
          list-style: none;
          padding-left: 0;
        }

        .content {
          padding: 36px;
          color: #111;
        }

        .section {
          margin-bottom: 26px;
        }

        .section h3 {
          font-size: 16px;
          border-bottom: 2px solid #000;
          padding-bottom: 6px;
          margin-bottom: 12px;
        }

        .section p {
          font-size: 14px;
          line-height: 1.5;
          color: #333;
        }

        .job {
          margin-bottom: 18px;
        }

        .job h4 {
          font-size: 15px;
          font-weight: 700;
        }

        .job-meta {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          color: #555;
          margin-bottom: 6px;
        }

        .job ul {
          padding-left: 18px;
        }

        .job li {
          font-size: 13px;
          margin-bottom: 4px;
        }

        .education {
          margin-bottom: 14px;
        }

        .education strong {
          font-size: 14px;
        }

        .education span {
          font-size: 13px;
          color: #555;
        }
      `}</style>

      <div className="cv">
        {/* LEFT */}
        <aside className="sidebar">
          {/* <div className="profile-pic">
            <img
              src={basicDetails.photo || "https://i.pravatar.cc/300"}
              alt="profile"
            />
          </div> */}

          <h1>{basicDetails.name || "Your Name"}</h1>
          <h2>{basicDetails.title || "Software Engineer"}</h2>

          <div className="side-section">
            <h3>Contact</h3>
            {basicDetails.phone && <p>📞 {basicDetails.phone}</p>}
            {basicDetails.email && <p>✉ {basicDetails.email}</p>}
            {basicDetails.location && <p>📍 {basicDetails.location}</p>}
          </div>

      
            <div className="side-section">
              <h3>Skills</h3>
              <ul>
                {skills.length > 0 && skills.map((s, i) => (
                  <li key={i}>{s.name}</li>
                ))}
              </ul>
            </div>
          

            <div className="side-section">
              <h3>Languages</h3>
              {languages.length > 0 && languages.map((l, i) => (
                <p key={i}>
                  {l.name} — {l.level}
                </p>
              ))}
            </div>

            <div className="side-section">
              <h3>Hobbies</h3>
              {hobbies.length > 0 && hobbies.map((h, i) => (
                <p key={i}>{h}</p>
              ))}
            </div>
        </aside>

        {/* RIGHT */}
        <main className="content">
          {basicDetails.summary && (
            <section className="section">
              <h3>Profile</h3>
              <p>{basicDetails.summary}</p>
            </section>
          )}

            <section className="section">
              <h3>Work Experience</h3>
              {experience.length > 0 && experience.map((exp, i) => (
                <div key={i} className="job">
                  <h4>{exp.position}</h4>
                  <div className="job-meta">
                    <span>{exp.company}</span>
                    <span>
                      {exp.from} – {exp.to || "Present"}
                    </span>
                  </div>
                  <ul>
                    {exp.points?.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className="section">
              <h3>Education</h3>
              {education.length > 0 && education.map((edu, i) => (
                <div key={i} className="education">
                  <strong>{edu.degree}</strong>
                  <br />
                  <span>{edu.from} – {edu.to}</span>
                  <p>{edu.institute}</p>
                </div>
              ))}
            </section>
        </main>
      </div>
    </>
  );
}
