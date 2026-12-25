
import React, { useState } from "react";
import styles from "./LoginPage.module.css";
import logo from "../../assets/logo.png";
// import {useRouter} from 'next/router'
// import { useSelector } from "react-redux";
const LoginPage = () => {
  // const authState=useSelector((state)=>state.auth)
  // const router=useRouter()
  // // const isLoginMethod=useState(false)
  // useEffect(()=>{
  //   if(authState.loggedIn){
  //     router.push("/dashboard")
  //   }
  // })
  return (
    <div className={styles.loginPage}>

      <div className={styles.loginLeft}>

        <div className={styles.brand}>
          <img
            src={logo}
            alt="SkillOrbit Logo"
            className={styles.brandLogo}
          />
          {/* <span>SkillOrbit</span> */}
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

      {/* Right Section */}
      <div className={styles.loginRight}>

        <div className={styles.loginCard}>

          <h2>Log in to SkillOrbit</h2>

          <button className={styles.googleBtn} type="button">
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
            />
            Continue with Google
          </button>

          <div className={styles.separator}>
            <span>or</span>
          </div>

          <form>
            <div className={styles.formGroup}>
              <label>Email</label>
              <input
                type="email"
                placeholder="you@youremail.com"
              />
            </div>

            <div className={styles.formGroup}>
              <label>Password</label>
              <input
                type="password"
                placeholder="At least 8 character long"
              />
            </div>

            <div className={styles.loginOptions}>
              <a href="/forgot-password">Forgot Password?</a>

              <button
                type="submit"
                className={styles.loginBtn}
              >
                Log In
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
