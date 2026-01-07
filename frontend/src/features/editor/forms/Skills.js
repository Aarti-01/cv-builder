import { useState } from "react";
import { Button, Form } from "react-bootstrap";
import Joi from "joi";

const EMPTY_SKILL = {
  name: "",
  level: 70
};

export default function SkillsForm({ data, onChange, onNext }) {
  const [errors, setErrors] = useState([]);

  const skillsList = data.length > 0 ? data : [EMPTY_SKILL];

  const add = () => {
    onChange([...skillsList, { ...EMPTY_SKILL }]);
    setErrors([...errors, {}]);
  };

  const update = (i, field, value) => {
    const copy = [...skillsList];
    copy[i] = { ...copy[i], [field]: value };
    onChange(copy);
  };

  const remove = (i) => {
    if (skillsList.length === 1) return;
    onChange(skillsList.filter((_, idx) => idx !== i));
    setErrors(errors.filter((_, idx) => idx !== i));
  };

  const clearForm = () => {
    onChange(skillsList.map(() => ({ ...EMPTY_SKILL })));
    setErrors([]);
  };

  // 🔹 Joi schema for ONE skill
  const skillSchema = Joi.object({
    name: Joi.string()
      .min(2)
      .required()
      .messages({
        "string.empty": "Skill name is required",
        "string.min": "Skill name must be at least 2 characters"
      }),

    level: Joi.number()
      .min(1)
      .max(100)
      .required()
      .messages({
        "number.base": "Skill level is required",
        "number.min": "Skill level must be at least 1%",
        "number.max": "Skill level cannot exceed 100%"
      })
  });

  const handleNext = () => {
    const validationErrors = [];

    skillsList.forEach((skill, index) => {
      const { error } = skillSchema.validate(skill, {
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
        <h4 className="form-title mb-0">Skills</h4>

        <Button variant="primary" onClick={add}>
          + Add Skill
        </Button>
      </div>

      {skillsList.map((skill, i) => (
        <div key={i} className="mb-3 border rounded p-3">
          <Form.Control
            className="mb-2"
            placeholder="Skill name"
            value={skill.name}
            isInvalid={!!errors[i]?.name}
            onChange={(e) => update(i, "name", e.target.value)}
          />
          <Form.Control.Feedback type="invalid">
            {errors[i]?.name}
          </Form.Control.Feedback>

          <Form.Range
            value={skill.level}
            onChange={(e) =>
              update(i, "level", Number(e.target.value))
            }
            isInvalid={!!errors[i]?.level}
          />
          {errors[i]?.level && (
            <div className="text-danger small">
              {errors[i]?.level}
            </div>
          )}

          <div className="text-muted small">
            Level: {skill.level}%
          </div>

          <Button
            size="sm"
            variant="outline-danger"
            className="mt-2"
            onClick={() => remove(i)}
            disabled={skillsList.length === 1}
          >
            Remove
          </Button>
        </div>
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
