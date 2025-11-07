import React from "react";
import NavigationBar from "./components/Navbar";
import Hero from "./components/home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import "./About.css";
import "./Skills.css";
import "./Projects.css";
import "./Contact.css";
import "./App.css";

export default function App() {
  return (
    <>
      <NavigationBar />
      <main style={{ marginTop: 70 }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
