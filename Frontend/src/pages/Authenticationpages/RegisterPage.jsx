
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import logo from "../../assets/logo.png";
import styles from "./RegisterPage.module.css";
import { registerUser } from "../../config/redux/action/authAction";

function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
    name: ""
  });

  const [validated, setValidated] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    setValidated(true);
    setErrorMessage("");

    if (!form.checkValidity()) {
      e.stopPropagation();
      return;
    }

    try {
      await dispatch(registerUser(formData)).unwrap();

      // Registration successful
      navigate("/login");

    } catch (error) {
      // Show backend error inside the form
      setErrorMessage(
        typeof error === "string"
          ? error
          : error?.message || "Registration Failed"
      );
    }
  };

  return (
    <div className={styles.registerPage}>

      <div className={styles.leftSection}>

        <div className={styles.logo}>
          <img src={logo} alt="SkillOrbit Logo" />
        </div>

        <div className={styles.heroText}>
          <h1>
            Connect with
            <br />
            most incredible
            <br />
            professionals!
          </h1>
        </div>

        <div className={styles.community}>
          <div className={styles.avatars}>
            <span>R</span>
            <span>A</span>
            <span>S</span>
            <span>P</span>
            <span>K</span>
          </div>

          <p>Join 12,000+ peers.</p>
        </div>

      </div>

      <div className={styles.rightSection}>

        <div className={styles.registerCard}>

          <h2>Create your SkillOrbit account</h2>

          <p className={styles.subtitle}>
            Join our community of professionals
          </p>

          <form
            noValidate
            onSubmit={handleSubmit}
            className={validated ? "was-validated" : ""}
          >

            <div className={styles.inputGroup}>
              <label htmlFor="name">Full Name</label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                minLength={3}
              />

              {/* <div className="invalid-feedback">
                Please enter your name (at least 3 characters).
              </div> */}
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="username">Username</label>

              <input
                type="text"
                id="username"
                name="username"
                placeholder="Choose a username"
                value={formData.username}
                onChange={handleChange}
                required
                minLength={3}
              />
{/* 
              <div className="invalid-feedback">
                Username must contain at least 3 characters.
              </div> */}
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="email">Email</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@youremail.com"
                value={formData.email}
                onChange={handleChange}
                required
              />

              {/* <div className="invalid-feedback">
                Please enter a valid email address.
              </div> */}
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password">Password</label>

              <input
                type="password"
                id="password"
                name="password"
                placeholder="At least 8 characters long"
                value={formData.password}
                onChange={handleChange}
                minLength={8}
                required
              />

              {/* <div className="invalid-feedback">
                Password must contain at least 8 characters.
              </div> */}
            </div>

            {errorMessage && (
              <div className="alert alert-danger mt-2" role="alert">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              className={styles.registerBtn}
              disabled={isLoading}
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <div className={styles.loginLink}>
            Already have an account?
            <Link to="/login"> Log In</Link>
          </div>

        </div>

      </div>

    </div>
  );
}

export default RegisterPage;
