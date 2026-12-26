
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

import {
  googleLoginUser,
  loginUser
} from "../../config/redux/action/authAction";

import styles from "./LoginPage.module.css";
import logo from "../../assets/logo.png";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [validated, setValidated] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Normal email/password login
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
      await dispatch(
        loginUser({
          email,
          password,
        })
      ).unwrap();

      navigate("/home");

    } catch (error) {
      const message =
        typeof error === "string"
          ? error
          : error?.message || "Invalid email or password";

      setErrorMessage(message);
    }
  };

  // Google login
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setErrorMessage("");

      if (!credentialResponse.credential) {
        setErrorMessage("Google credential not received");
        return;
      }

      await dispatch(
        googleLoginUser(credentialResponse.credential)
      ).unwrap();

      navigate("/home");

    } catch (error) {
      const message =
        typeof error === "string"
          ? error
          : error?.message || "Google login failed";

      setErrorMessage(message);
    }
  };

  return (
    <div className={styles.loginPage}>

      <div className={styles.loginLeft}>

        <div className={styles.brand}>
          <img
            src={logo}
            alt="SkillOrbit Logo"
            className={styles.brandLogo}
          />
        </div>

        <div className={styles.heroContent}>
          <h1>
            Connect with <br />
            most incredible <br />
            professionals!
          </h1>
        </div>

        <div className={styles.community}>
          <div className={styles.avatars}>
            <img src="https://i.pravatar.cc/45?img=12" alt="User" />
            <img src="https://i.pravatar.cc/45?img=32" alt="User" />
            <img src="https://i.pravatar.cc/45?img=47" alt="User" />
            <img src="https://i.pravatar.cc/45?img=53" alt="User" />
            <img src="https://i.pravatar.cc/45?img=68" alt="User" />
          </div>

          <p>Join 12,000+ peers.</p>
        </div>

      </div>

      <div className={styles.loginRight}>

        <div className={styles.loginCard}>

          <h2>Log in to SkillOrbit</h2>

          {/* Google Login */}
          <div className={styles.googleBtn}>
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => {
                setErrorMessage(
                  "Google sign-in failed. Please try again."
                );
              }}
              theme="outline"
              shape="rectangular"
              text="continue_with"
              width="300"
            />
          </div>

          <div className={styles.separator}>
            <span>or</span>
          </div>

          {/* Email and Password Login */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className={validated ? "was-validated" : ""}
          >

            <div className={styles.formGroup}>
              <label>Email</label>

              <input
                type="email"
                placeholder="you@youremail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Password</label>

              <input
                type="password"
                placeholder="At least 8 character long"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
            </div>

            {errorMessage && (
              <div className="alert alert-danger mt-2" role="alert">
                {errorMessage}
              </div>
            )}

            <div className={styles.loginOptions}>
              <a href="/forgot-password">Forgot Password?</a>

              <button
                type="submit"
                className={styles.loginBtn}
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Log In"}
              </button>
            </div>

          </form>

        </div>

        <p className={styles.signupText}>
          Not a member? <a href="/register">Join SkillOrbit</a>
        </p>

      </div>

    </div>
  );
};

export default LoginPage;
