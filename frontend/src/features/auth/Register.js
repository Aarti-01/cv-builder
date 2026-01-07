import { useDispatch } from "react-redux";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, Button, Form, InputGroup } from "react-bootstrap";
import { registerUser } from "./authSlice";
import AuthLayout from "../../components/layout/AuthLayout";
import { FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { HiOutlineMail, HiOutlineUser } from "react-icons/hi";
import { RiLockPasswordLine } from "react-icons/ri";
import { FiPhone } from "react-icons/fi";
import Joi from "joi";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const [formData, setFormData] = useState({
    username: "",
    email: "",
    contactNumber: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = useState({});


  const schema = Joi.object({
    username: Joi.string()
      .min(3)
      .required()
      .messages({
        "string.empty": "Username is required",
        "string.min": "Username must be at least 3 characters"
      }),

    email: Joi.string()
      .email({ tlds: { allow: false } })
      .required()
      .messages({
        "string.empty": "Email is required",
        "string.email": "Enter a valid email address"
      }),

    contactNumber: Joi.string()
      .allow("")
      .optional(),

    password: Joi.string()
      .pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$"))
      .required()
      .messages({
        "string.empty": "Password is required",
        "string.pattern.base":
          "Password must be at least 8 characters with uppercase, lowercase and number"
      }),

    confirmPassword: Joi.string()
      .required()
      .valid(Joi.ref("password"))
      .messages({
        "any.only": "Passwords do not match",
        "string.empty": "Confirm password is required"
      })
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
      await dispatch(
        registerUser({
          username: formData.username,
          email: formData.email,
          password: formData.password,
          contactNumber: formData.contactNumber
        })
      ).unwrap();

      navigate("/dashboard");
    } catch (err) {
      alert(err.message || "Registration failed");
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
      title="Start Building Your Future"
      subtitle="Create a free account and unlock all CV builder features."
    >
      <Card style={{ width: "440px" }} className="shadow-sm">
        <Card.Body className="p-4">
          <h3 className="text-center fw-bold mb-1">Create Account</h3>
          <p className="text-center text-muted mb-4">
            Get started with your free account
          </p>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Username</Form.Label>
              <InputGroup>
                <Form.Control
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  isInvalid={!!errors.username}
                />
                <InputGroup.Text className="bg-white">
                  <HiOutlineUser size={18} />
                </InputGroup.Text>
              </InputGroup>
               {errors.username && (
                  <small className="text-danger">{errors.username}</small>
                )}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <InputGroup>
                <Form.Control
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  isInvalid={!!errors.email}
                />

                <InputGroup.Text className="bg-white">
                  <HiOutlineMail size={18} />
                </InputGroup.Text>
              </InputGroup>
                {errors.email && (
                  <small className="text-danger">{errors.email}</small>
                )}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Contact Number (Optional)</Form.Label>
              <InputGroup>
                <Form.Control
                  name="contactNumber"
                  placeholder="Enter contact number"
                  value={formData.contactNumber}
                  onChange={handleChange}
                />
                <InputGroup.Text className="bg-white">
                  <FiPhone size={16} />
                </InputGroup.Text>
              </InputGroup>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <InputGroup>
                <Form.Control
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  isInvalid={!!errors.password}
                />

                <InputGroup.Text className="bg-white">
                  <RiLockPasswordLine size={18} />
                </InputGroup.Text>
              </InputGroup>
                {errors.password && (
                  <small className="text-danger">{errors.password}</small>
                )}
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Confirm Password</Form.Label>
              <InputGroup>
                <Form.Control
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  isInvalid={!!errors.confirmPassword}
                />

                <InputGroup.Text className="bg-white">
                  <RiLockPasswordLine size={18} />
                </InputGroup.Text>
              </InputGroup>
                {errors.confirmPassword && (
                  <small className="text-danger">{errors.confirmPassword}</small>
                )}
            </Form.Group>

            <Button type="submit" className="w-100 mb-3">
              Create Account
            </Button>
            <div className="text-center text-muted my-3">
              OR SIGN UP WITH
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
              Already have an account?{" "}
              <Link to="/login" className="fw-semibold">
                Sign in
              </Link>
            </p>
          </Form>
        </Card.Body>
      </Card>
    </AuthLayout>
  );
}
