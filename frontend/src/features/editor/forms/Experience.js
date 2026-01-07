import { useState } from "react";
import { Button, Card, Form, Row, Col } from "react-bootstrap";
import Joi from "joi";

const EMPTY_EXP = {
  company: "",
  position: "",
  from: "",
  to: ""
};

export default function ExperienceForm({ data, onChange, onNext }) {
  const [errors, setErrors] = useState([]);

  const experienceList = data.length > 0 ? data : [EMPTY_EXP];

  const add = () => {
    onChange([...experienceList, { ...EMPTY_EXP }]);
    setErrors([...errors, {}]);
  };

  const update = (i, field, value) => {
    const copy = [...experienceList];
    copy[i] = { ...copy[i], [field]: value };
    onChange(copy);
  };

  const remove = (i) => {
    if (experienceList.length === 1) return;
    onChange(experienceList.filter((_, idx) => idx !== i));
    setErrors(errors.filter((_, idx) => idx !== i));
  };

  const clearForm = () => {
    onChange(experienceList.map(() => ({ ...EMPTY_EXP })));
    setErrors([]);
  };

  // 🔹 Joi schema for ONE experience
  const expSchema = Joi.object({
    company: Joi.string()
      .min(2)
      .required()
      .messages({
        "string.empty": "Company is required"
      }),

    position: Joi.string()
      .min(2)
      .required()
      .messages({
        "string.empty": "Position is required"
      }),

    from: Joi.date()
      .required()
      .messages({
        "date.base": "From date is required"
      }),

    to: Joi.date()
      .min(Joi.ref("from"))
      .required()
      .messages({
        "date.base": "To date is required",
        "date.min": "To date must be after From date"
      })
  });

  const handleNext = () => {
    const validationErrors = [];

    experienceList.forEach((exp, index) => {
      const { error } = expSchema.validate(exp, { abortEarly: false });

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
        <h4 className="form-title mb-0">Work Experience</h4>

        <Button variant="primary" onClick={add}>
          + Add Experience
        </Button>
      </div>

      {experienceList.map((exp, i) => (
        <Card key={i} className="mb-3">
          <Card.Body>
            <Row className="mb-2">
              <Col md={6}>
                <Form.Control
                  placeholder="Company"
                  value={exp.company}
                  isInvalid={!!errors[i]?.company}
                  onChange={(e) => update(i, "company", e.target.value)}
                />
                <Form.Control.Feedback type="invalid">
                  {errors[i]?.company}
                </Form.Control.Feedback>
              </Col>

              <Col md={6}>
                <Form.Control
                  placeholder="Position"
                  value={exp.position}
                  isInvalid={!!errors[i]?.position}
                  onChange={(e) => update(i, "position", e.target.value)}
                />
                <Form.Control.Feedback type="invalid">
                  {errors[i]?.position}
                </Form.Control.Feedback>
              </Col>
            </Row>

            <Row className="mb-2">
              <Col>
                <Form.Control
                  type="date"
                  placeholder="From"
                  value={exp.from}
                  isInvalid={!!errors[i]?.from}
                  onChange={(e) => update(i, "from", e.target.value)}
                />
                <Form.Control.Feedback type="invalid">
                  {errors[i]?.from}
                </Form.Control.Feedback>
              </Col>

              <Col>
                <Form.Control
                  type="date"
                  placeholder="To"
                  value={exp.to}
                  isInvalid={!!errors[i]?.to}
                  onChange={(e) => update(i, "to", e.target.value)}
                />
                <Form.Control.Feedback type="invalid">
                  {errors[i]?.to}
                </Form.Control.Feedback>
              </Col>
            </Row>

            <Button
              size="sm"
              variant="outline-danger"
              onClick={() => remove(i)}
              disabled={experienceList.length === 1}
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
