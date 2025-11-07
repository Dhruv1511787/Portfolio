import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import "../Projects.css";

const data = [
  { title: "E-commerce MERN", desc: "Products, cart, auth, admin." },
  { title: "JWT Auth App", desc: "Login/Signup with JWT & protected routes." },
  { title: "CRUD App", desc: "React + Express + MySQL CRUD." },
];

export default function Projects() {
  return (
    <section id="projects" className="py-5">
      <Container>
        <h2 className="text-info mb-4">Projects</h2>
        <Row>
          {data.map((p, i) => (
            <Col md={4} key={i} className="mb-4">
              <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                <Card className="project-card h-100">
                  <Card.Body>
                    <Card.Title>{p.title}</Card.Title>
                    <Card.Text className="text-muted">{p.desc}</Card.Text>
                    <Button variant="info" href="#">View</Button>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
