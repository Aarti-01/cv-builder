import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../../api/axiosInstance";

import SidebarSteps from "./SidebarSteps";
import BasicDetailsForm from "./forms/BasicDetails";
import EducationForm from "./forms/Education";
import ExperienceForm from "./forms/Experience";
import SkillsForm from "./forms/Skills";
import ProjectsForm from "./forms/Projects";
import SocialProfilesForm from "./forms/SocialProfiles";

import { TEMPLATE_MAP } from "./preview/template";

export default function Editor() {
  const { cvId } = useParams();
  const [cv, setCv] = useState(null);
  const [step, setStep] = useState("basic");

  useEffect(() => {
    axios.get(`/api/cv/${cvId}`).then(res => {
      setCv(res.data.cv);
    });
  }, [cvId]);

  const updateField = async (section, value) => {
    const updated = { ...cv, [section]: value };
    setCv(updated);

    await axios.put(`/api/cv/${cvId}`, {
      [section]: value
    });
  };

  const stepsOrder = [
    "basic",
    "education",
    "skills",
    "experience",
    "projects",
    "social",
  ];

  const goNext = () => {
    const currentIndex = stepsOrder.indexOf(step);
    if (currentIndex < stepsOrder.length - 1) {
      setStep(stepsOrder[currentIndex + 1]);
    }
  };

  const renderForm = () => {
    switch (step) {
      case "basic":
        return (
          <BasicDetailsForm
            data={cv.basicDetails || {}}
            onChange={(data) => updateField("basicDetails", data)}
            onNext={goNext}
          />
        );

      case "education":
        return (
          <EducationForm
            data={cv.education || []}
            onChange={(data) => updateField("education", data)}
            onNext={goNext}
          />
        );

      case "skills":
        return (
          <SkillsForm
            data={cv.skills || []}
            onChange={(data) => updateField("skills", data)}
            onNext={goNext}
          />
        );

      case "experience":
        return (
          <ExperienceForm
            data={cv.experience || []}
            onChange={(data) => updateField("experience", data)}
            onNext={goNext}
          />
        );

      case "projects":
        return (
          <ProjectsForm
            data={cv.projects || []}
            onChange={(data) => updateField("projects", data)}
            onNext={goNext}
          />
        );

      case "social":
        return (
          <SocialProfilesForm
            data={cv.socialProfiles || []}
            onChange={(data) => updateField("socialProfiles", data)}
            onNext={goNext}
          />
        );

      default:
        return null;
    }
  };

  if (!cv) return <p>Loading...</p>;

  const TemplateComponent =
    TEMPLATE_MAP[cv.layoutKey] || TEMPLATE_MAP.classic;

  return (
    <div className="editor-page">
      <aside className="editor-sidebar">
        <SidebarSteps step={step} setStep={setStep} />
      </aside>

      <main className="editor-form-area">
        <div className="editor-form-card">
          {renderForm()}
        </div>
      </main>

      <aside className="editor-preview-area">
        <div className="cv-paper">
          <TemplateComponent data={cv} />
        </div>
      </aside>
    </div>
  );
}
