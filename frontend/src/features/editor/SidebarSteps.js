export default function SidebarSteps({ step, setStep }) {
  const steps = [
    { id: "basic", label: "Basic Details" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "social", label: "Social Profiles" }
  ];

  return (
    <div className="sidebar-steps">
      <h6 className="sidebar-title">Sections</h6>

      {steps.map((s, index) => (
        <div
          key={s.id}
          className={`sidebar-step-item ${
            step === s.id ? "active" : ""
          }`}
          onClick={() => setStep(s.id)}
        >
          <span className="step-index">{index + 1}</span>
          <span className="step-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
