import { useDispatch } from "react-redux";
import { useState } from "react";
import { Card, Button, Form, InputGroup } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "./authSlice";
import AuthLayout from "../../components/layout/AuthLayout";
import { HiOutlineMail } from "react-icons/hi";
import { RiLockPasswordLine } from "react-icons/ri";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";
import Joi from "joi";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const schema = Joi.object({
    email: Joi.string()
      .email({ tlds: { allow: false } })
      .required()
      .messages({
        "string.empty": "Email is required",
        "string.email": "Enter a valid email address"
      }),

    password: Joi.string()
      .pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$"))
      .required()
      .messages({
        "string.empty": "Password is required",
        "string.pattern.base":
          "Password must be at least 8 characters with uppercase, lowercase and number"
      })
  });


  const handleSubmit = async (e) => {
    e.preventDefault();

    const { error } = schema.validate(formData, {
      abortEarly: false
    });

    if (error) {
      const validationErrors = {};
      error.details.forEach((item) => {
        validationErrors[item.path[0]] = item.message;
      });
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    try {
      await dispatch(loginUser(formData)).unwrap();
      navigate("/dashboard");
    } catch (err) {
      alert("Invalid credentials");
    }
  };


  const handleGoogleLogin = () => {
    window.location.href =
      `${process.env.REACT_APP_API_URL}/api/auth/google`;
  };

  const handleFacebookLogin = () => {
    window.location.href =
      `${process.env.REACT_APP_API_URL}/api/auth/facebook`;
  };



  return (
    <AuthLayout
      title="Craft Your Perfect Professional CV"
      subtitle="Create stunning, ATS-friendly resumes in minutes."
    >
      <Card style={{ width: "450px" }} className="shadow-sm">
        <Card.Body className="p-4">
          <h3 className="text-center fw-bold mb-1">Welcome Back</h3>
          <p className="text-center text-muted mb-4">
            Sign in to continue building your CV
          </p>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <InputGroup>
                <Form.Control
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  isInvalid={!!errors.email}
                />
                <InputGroup.Text>
                  <HiOutlineMail />
                </InputGroup.Text>
              </InputGroup>
              {errors.email && (
                <small className="text-danger">{errors.email}</small>
              )}
            </Form.Group>


            <Form.Group className="mb-3">
              <InputGroup>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  isInvalid={!!errors.password}
                />
                <InputGroup.Text>
                  <RiLockPasswordLine />
                </InputGroup.Text>
              </InputGroup>
              {errors.password && (
                <small className="text-danger">{errors.password}</small>
              )}
            </Form.Group>


            <Button type="submit" className="w-100">
              Sign In
            </Button>
            <div className="text-center text-muted my-3">
              OR CONTINUE WITH
            </div>

            <div className="d-flex flex-column flex-md-row gap-2">
              <Button
                onClick={handleGoogleLogin}
                variant="light"
                className="w-100 d-flex align-items-center justify-content-center gap-2 border"
              >
                <FcGoogle size={18} />
                Google
              </Button>

              <Button
                onClick={handleFacebookLogin}
                variant="light"
                className="w-100 d-flex align-items-center justify-content-center gap-2 border"
              >
                <FaFacebookF size={16} style={{ color: "#1877F2" }} />
                Facebook
              </Button>
            </div>

            <p className="text-center mt-4 mb-0">
              Don’t have an account?{" "}
              <Link to="/register" className="fw-semibold">
                Sign up
              </Link>
            </p>
          </Form>
        </Card.Body>
      </Card>
    </AuthLayout>
  );
}
