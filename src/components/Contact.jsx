import React, { useRef, useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import emailjs from "emailjs-com";
import "../Contact.css";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");
    emailjs.sendForm("service_rxqowzg", "template_34ybb28", formRef.current, "LeqiDSsVakfC7dKis")
      .then(() => {
        setStatus("Message sent — thank you!");
        formRef.current.reset();
      })
      .catch((err) => {
        setStatus("Failed to send, try again later.");
        console.error(err);
      });
  };

  return (
    <section id="contact" className="py-5 bg-dark">
      <Container>
        <h2 className="text-info mb-4">Contact</h2>
        <Form ref={formRef} onSubmit={handleSubmit} className="contact-form">
          <Form.Group className="mb-3">
            <Form.Control name="user_name" placeholder="Your name" required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control name="user_email" type="email" placeholder="Your email" required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control as="textarea" name="message" rows={4} placeholder="Message" required />
          </Form.Group>
          <Button type="submit" variant="info">{status || "Send Message"}</Button>
        </Form>
      </Container>
    </section>
  );
}
