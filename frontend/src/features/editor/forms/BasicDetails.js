import { useState } from "react";
import { Form, Row, Col, Button } from "react-bootstrap";
import Joi from "joi";

export default function BasicDetailsForm({ data, onChange, onNext }) {
  const [errors, setErrors] = useState({});

  const update = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const clearForm = () => {
    onChange({
      name: "",
      title: "",
      email: "",
      phone: "",
      summary: ""
    });
    setErrors({});
  };

  // 🔹 Joi Schema (same file)
  const schema = Joi.object({
    name: Joi.string()
      .min(3)
      .required()
      .messages({
        "string.empty": "Full name is required",
        "string.min": "Name must be at least 3 characters"
      }),

    title: Joi.string()
      .min(2)
      .required()
      .messages({
        "string.empty": "Title is required"
      }),

    email: Joi.string()
      .email({ tlds: { allow: false } })
      .required()
      .messages({
        "string.empty": "Email is required",
        "string.email": "Enter a valid email"
      }),

    phone: Joi.string()
      .pattern(/^[0-9+\-\s]{8,15}$/)
      .required()
      .messages({
        "string.empty": "Phone number is required",
        "string.pattern.base": "Enter a valid phone number"
      }),

    summary: Joi.string()
      .min(20)
      .required()
      .messages({
        "string.empty": "Professional summary is required",
        "string.min": "Summary must be at least 20 characters"
      })
  });

  // 🔹 Validate on Next
  const handleNext = () => {
    const { error } = schema.validate(data, { abortEarly: false });

    if (error) {
      const validationErrors = {};
      error.details.forEach((item) => {
        validationErrors[item.path[0]] = item.message;
      });
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    onNext();
  };

  return (
    <>
      <h4 className="form-title">Basic Details</h4>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              value={data.name || ""}
              placeholder="John Doe"
              isInvalid={!!errors.name}
              onChange={(e) => update("name", e.target.value)}
            />
            <Form.Control.Feedback type="invalid">
              {errors.name}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>Title</Form.Label>
            <Form.Control
              value={data.title || ""}
              placeholder="Software Developer"
              isInvalid={!!errors.title}
              onChange={(e) => update("title", e.target.value)}
            />
            <Form.Control.Feedback type="invalid">
              {errors.title}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Email</Form.Label>
            <Form.Control
              value={data.email || ""}
              placeholder="john@email.com"
              isInvalid={!!errors.email}
              onChange={(e) => update("email", e.target.value)}
            />
            <Form.Control.Feedback type="invalid">
              {errors.email}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>Phone</Form.Label>
            <Form.Control
              value={data.phone || ""}
              placeholder="+91 98765 43210"
              isInvalid={!!errors.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
            <Form.Control.Feedback type="invalid">
              {errors.phone}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3">
        <Form.Label>Professional Summary</Form.Label>
        <Form.Control
          as="textarea"
          rows={4}
          value={data.summary || ""}
          placeholder="Write a short professional summary..."
          isInvalid={!!errors.summary}
          onChange={(e) => update("summary", e.target.value)}
        />
        <Form.Control.Feedback type="invalid">
          {errors.summary}
        </Form.Control.Feedback>
      </Form.Group>

      <div className="d-flex justify-content-between">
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
