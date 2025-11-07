import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import "../About.css";

export default function About() {
  return (
    <section id="about" className="py-5">
      <Container>
        <Row className="align-items-center">
          <Col md={5}>
            <motion.img
              src="/about.jpg"
              alt="profile"
              className="about-photo"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            />
          </Col>
          <Col md={7}>
            <motion.div initial={{ x: 60, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h2 className="mb-3 text-info">About Me</h2>
              <p className="lead text-muted">
                I'm a Full Stack Developer focused on building responsive, performant web apps with React, Node.js and MongoDB.
                I enjoy UI details, clean code, and thinking about user experience.
              </p>
              <p className="text-muted">Currently learning advanced React patterns and improving backend skills with Express.</p>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
