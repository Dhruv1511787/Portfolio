import React from "react";
import "../App.css";
import { motion } from "framer-motion";

function Home() {
  return (
    <section className="home-section">
      <div className="home-content">
        <motion.img
          src="/profile.jpg"
          alt="Profile"
          className="profile-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        />
        <h1>Hi, I'm Dhruv Solanki 👋</h1>
        <p>Full Stack Developer | React | Node.js | MongoDB</p>
      </div>
    </section>
  );
}

export default Home;
