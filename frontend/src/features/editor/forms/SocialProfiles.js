import { Button, Card, Form, Row, Col, Alert } from "react-bootstrap";
import { useState } from "react";
import Joi from "joi";

const EMPTY_PROFILE = {
  platform: "",
  link: ""
};

export default function SocialProfilesForm({ data, onChange }) {
  const [errors, setErrors] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  const profileList = data.length > 0 ? data : [EMPTY_PROFILE];

  const add = () => {
    onChange([...profileList, { ...EMPTY_PROFILE }]);
    setErrors([...errors, {}]);
  };

  const update = (i, field, value) => {
    const copy = [...profileList];
    copy[i] = { ...copy[i], [field]: value };
    onChange(copy);
  };

  const remove = (i) => {
    if (profileList.length === 1) return;
    onChange(profileList.filter((_, idx) => idx !== i));
    setErrors(errors.filter((_, idx) => idx !== i));
  };

  const clearForm = () => {
    onChange(profileList.map(() => ({ ...EMPTY_PROFILE })));
    setErrors([]);
    setShowSuccess(false);
  };

  const profileSchema = Joi.object({
    platform: Joi.string()
      .min(2)
      .required()
      .messages({
        "string.empty": "Platform is required",
        "string.min": "Platform must be at least 2 characters"
      }),

    link: Joi.string()
      .uri()
      .required()
      .messages({
        "string.empty": "Profile URL is required",
        "string.uri": "Enter a valid URL (https://...)"
      })
  });

  const finish = () => {
    const validationErrors = [];

    profileList.forEach((profile, index) => {
      const { error } = profileSchema.validate(profile, {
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
      setShowSuccess(false);
      return;
    }

    setErrors([]);
    setShowSuccess(true);
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="form-title mb-0">Social Profiles</h4>

        <Button variant="primary" onClick={add}>
          + Add Profile
        </Button>
      </div>

      {showSuccess && (
        <Alert variant="success">
          🎉 Your CV is ready to download.  
          Click the download icon in the navbar.
        </Alert>
      )}

      {profileList.map((profile, i) => (
        <Card key={i} className="mb-3">
          <Card.Body>
            <Row className="mb-2">
              <Col md={4}>
                <Form.Control
                  placeholder="Platform (GitHub, LinkedIn)"
                  value={profile.platform}
                  isInvalid={!!errors[i]?.platform}
                  onChange={(e) =>
                    update(i, "platform", e.target.value)
                  }
                />
                <Form.Control.Feedback type="invalid">
                  {errors[i]?.platform}
                </Form.Control.Feedback>
              </Col>

              <Col md={8}>
                <Form.Control
                  placeholder="Profile URL"
                  value={profile.link}
                  isInvalid={!!errors[i]?.link}
                  onChange={(e) =>
                    update(i, "link", e.target.value)
                  }
                />
                <Form.Control.Feedback type="invalid">
                  {errors[i]?.link}
                </Form.Control.Feedback>
              </Col>
            </Row>

            <Button
              size="sm"
              variant="outline-danger"
              onClick={() => remove(i)}
              disabled={profileList.length === 1}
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

        <Button variant="success" onClick={finish}>
          Finish ✔
        </Button>
      </div>
    </>
  );
}
