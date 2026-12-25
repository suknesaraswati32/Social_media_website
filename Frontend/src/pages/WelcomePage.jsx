
import React from "react";
import {
  ArrowRight,
  Search,
  Users,
  Bell,
  BriefcaseBusiness,
  GraduationCap,
  ThumbsUp,
  MessageCircle,
  Share2,
  Send,
  MoreHorizontal,
} from "lucide-react";

import logo from "../assets/logo.png";
import styles from "./WelcomePage.module.css";

function Logo() {
  return (
    <div className={styles.logo}>
      <img src={logo} alt="SkillOrbit" />
    </div>
  );
}

function SocialPreview() {
  return (
    <div className={styles.previewArea}>
      <div className={styles.blueCircle}></div>

      <div className={`${styles.floatingIcon} ${styles.briefcase}`}>
        <BriefcaseBusiness />
      </div>

      <div className={`${styles.floatingIcon} ${styles.people}`}>
        <Users />
      </div>

      <div className={`${styles.floatingIcon} ${styles.graduation}`}>
        <GraduationCap />
      </div>

      <div className={styles.socialCard}>
        <div className={styles.socialHeader}>
          <div className={styles.searchBox}>
            <Search size={15} />
            <span>Search professionals...</span>
          </div>
          <Users size={19} />
          <Bell size={19} />
          <div className={styles.miniAvatar}>S</div>
        </div>

        <div className={styles.postUser}>
          <div className={styles.profileAvatar}>S</div>
          <div className={styles.profileInfo}>
            <strong>Sarah Johnson</strong>
            <span>Software Developer · 2h ago</span>
          </div>
          <MoreHorizontal className={styles.dots} />
        </div>

        <p className={styles.postText}>
          Excited to share my latest professional journey!
          Connecting, learning and growing with amazing people.
          🚀
        </p>

        <img
          className={styles.buildingImage}
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800"
          alt="Modern professional building"
        />

        <div className={styles.reactions}>
          <span>👍 ❤️ 👏</span>
          <span>1.2K reactions · 245 comments</span>
        </div>

        <div className={styles.postActions}>
          <span><ThumbsUp size={16} /> Like</span>
          <span><MessageCircle size={16} /> Comment</span>
          <span><Share2 size={16} /> Share</span>
          <span><Send size={16} /> Send</span>
        </div>
      </div>
    </div>
  );
}

function TrustSection() {
  const people = ["S", "A", "R", "P", "M"];

  return (
    <div className={styles.trustSection}>
      <div className={styles.trustTitle}>
        <span />
        Trusted by professionals worldwide
        <span />
      </div>

      <div className={styles.trustPeople}>
        {people.map((person, index) => (
          <div className={styles.trustAvatar} key={index}>
            {person}
          </div>
        ))}

        <strong>Join 500K+ professionals</strong>
      </div>
    </div>
  );
}

export default function WelcomePage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Logo />
      </header>

      <main className={styles.main}>
        <section className={styles.heroSection}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <Users size={15} />
              YOUR PROFESSIONAL COMMUNITY
            </span>

            <h1>
              Build Your
              <br />
              Professional
              <br />
              Network with
              <br />
              <span>SkillOrbit</span>
            </h1>

            <p>
              Connect, Learn and Grow —
              <br />
              Your Career, Our Community.
            </p>

            <div className={styles.heroButtons}>
              <a href="/login" className={styles.joinButton}>
                Join Now <ArrowRight size={19} />
              </a>

              <a href="/explore" className={styles.exploreButton}>
                Explore Profiles
              </a>
            </div>
          </div>

          <SocialPreview />
        </section>

        <TrustSection />
      </main>
    </div>
  );
}
