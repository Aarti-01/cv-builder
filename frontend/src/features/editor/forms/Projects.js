import { useState } from "react";
import { Button, Card, Form } from "react-bootstrap";
import Joi from "joi";

const EMPTY_PROJECT = {
  title: "",
  description: ""
};

export default function ProjectsForm({ data, onChange, onNext }) {
  const [errors, setErrors] = useState([]);

  const projectList = data.length > 0 ? data : [EMPTY_PROJECT];

  const add = () => {
    onChange([...projectList, { ...EMPTY_PROJECT }]);
    setErrors([...errors, {}]);
  };

  const update = (i, field, value) => {
    const copy = [...projectList];
    copy[i] = { ...copy[i], [field]: value };
    onChange(copy);
  };

  const remove = (i) => {
    if (projectList.length === 1) return;
    onChange(projectList.filter((_, idx) => idx !== i));
    setErrors(errors.filter((_, idx) => idx !== i));
  };

  const clearForm = () => {
    onChange(projectList.map(() => ({ ...EMPTY_PROJECT })));
    setErrors([]);
  };

  const projectSchema = Joi.object({
    title: Joi.string()
      .min(3)
      .required()
      .messages({
        "string.empty": "Project title is required",
        "string.min": "Title must be at least 3 characters"
      }),

    description: Joi.string()
      .min(20)
      .required()
      .messages({
        "string.empty": "Project description is required",
        "string.min": "Description must be at least 20 characters"
      })
  });

  const handleNext = () => {
    const validationErrors = [];

    projectList.forEach((project, index) => {
      const { error } = projectSchema.validate(project, {
        abortEarly: false
      });

      if (error) {
        const fieldErrors = {};
        error.details.forEach((item) => {
          fieldErrors[item.path[0]] = item.message;
        });
        validationErrors[index] = fieldErrors;
      }
    });

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    onNext();
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="form-title mb-0">Projects</h4>

        <Button variant="primary" onClick={add}>
          + Add Project
        </Button>
      </div>

      {projectList.map((project, i) => (
        <Card key={i} className="mb-3">
          <Card.Body>
            <Form.Control
              className="mb-2"
              placeholder="Project Title"
              value={project.title}
              isInvalid={!!errors[i]?.title}
              onChange={(e) => update(i, "title", e.target.value)}
            />
            <Form.Control.Feedback type="invalid">
              {errors[i]?.title}
            </Form.Control.Feedback>

            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Project Description"
              value={project.description}
              isInvalid={!!errors[i]?.description}
              onChange={(e) =>
                update(i, "description", e.target.value)
              }
            />
            <Form.Control.Feedback type="invalid">
              {errors[i]?.description}
            </Form.Control.Feedback>

            <Button
              size="sm"
              variant="outline-danger"
              className="mt-2"
              onClick={() => remove(i)}
              disabled={projectList.length === 1}
            >
              Remove
            </Button>
          </Card.Body>
        </Card>
      ))}

      <div className="d-flex justify-content-between mt-3">
        <Button variant="outline-danger" onClick={clearForm}>
          Clear Form
        </Button>

        <Button variant="primary" onClick={handleNext}>
          Next →
        </Button>
      </div>
    </>
  );
}
