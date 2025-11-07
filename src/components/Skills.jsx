import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaDatabase } from "react-icons/fa";
import "../Skills.css";

const list = [
  { Icon: FaHtml5, name: "HTML" },
  { Icon: FaCss3Alt, name: "CSS" },
  { Icon: FaJs, name: "JavaScript" },
  { Icon: FaReact, name: "React" },
  { Icon: FaNodeJs, name: "Node.js" },
  { Icon: FaDatabase, name: "MongoDB" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-5 bg-dark">
      <Container>
        <h2 className="text-info mb-4">Skills</h2>
        <Row>
          {list.map((s, i) => {
            const Icon = s.Icon;
            return (
              <Col key={i} xs={6} md={4} className="mb-4">
                <motion.div className="skill-card" whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                  <div className="skill-icon"><Icon /></div>
                  <div className="skill-name">{s.name}</div>
                </motion.div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
}
