import { useState } from "react";
import { Button, Card, Form } from "react-bootstrap";
import Joi from "joi";

const EMPTY_EDU = { degree: "", institute: "", percentage: "" };

export default function EducationForm({ data, onChange, onNext }) {
  const [errors, setErrors] = useState([]);

  const educationList = data.length > 0 ? data : [EMPTY_EDU];

  const add = () => {
    onChange([...educationList, { ...EMPTY_EDU }]);
    setErrors([...errors, {}]);
  };

  const update = (i, field, value) => {
    const copy = [...educationList];
    copy[i] = { ...copy[i], [field]: value };
    onChange(copy);
  };

  const remove = (i) => {
    if (educationList.length === 1) return;
    onChange(educationList.filter((_, idx) => idx !== i));
    setErrors(errors.filter((_, idx) => idx !== i));
  };

  const clearForm = () => {
    onChange(educationList.map(() => ({ ...EMPTY_EDU })));
    setErrors([]);
  };

  // 🔹 Joi schema for ONE education entry
  const eduSchema = Joi.object({
    degree: Joi.string()
      .min(2)
      .required()
      .messages({
        "string.empty": "Degree is required",
        "string.min": "Degree must be at least 2 characters"
      }),

    institute: Joi.string()
      .min(2)
      .required()
      .messages({
        "string.empty": "Institute is required"
      }),

    percentage: Joi.string()
      .required()
      .messages({
        "string.empty": "Percentage / CGPA is required"
      })
  });

  // 🔹 Validate all education entries
  const handleNext = () => {
    const validationErrors = [];

    educationList.forEach((edu, index) => {
      const { error } = eduSchema.validate(edu, { abortEarly: false });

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
        <h4 className="form-title mb-0">Education</h4>

        <Button variant="primary" onClick={add}>
          + Add Education
        </Button>
      </div>

      {educationList.map((edu, i) => (
        <Card key={i} className="mb-3">
          <Card.Body>
            <Form.Control
              className="mb-2"
              placeholder="Degree"
              value={edu.degree}
              isInvalid={!!errors[i]?.degree}
              onChange={(e) => update(i, "degree", e.target.value)}
            />
            <Form.Control.Feedback type="invalid">
              {errors[i]?.degree}
            </Form.Control.Feedback>

            <Form.Control
              className="mb-2"
              placeholder="Institute"
              value={edu.institute}
              isInvalid={!!errors[i]?.institute}
              onChange={(e) => update(i, "institute", e.target.value)}
            />
            <Form.Control.Feedback type="invalid">
              {errors[i]?.institute}
            </Form.Control.Feedback>

            <Form.Control
              placeholder="Percentage / CGPA"
              value={edu.percentage}
              isInvalid={!!errors[i]?.percentage}
              onChange={(e) => update(i, "percentage", e.target.value)}
            />
            <Form.Control.Feedback type="invalid">
              {errors[i]?.percentage}
            </Form.Control.Feedback>

            <Button
              size="sm"
              variant="outline-danger"
              className="mt-2"
              onClick={() => remove(i)}
              disabled={educationList.length === 1}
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
