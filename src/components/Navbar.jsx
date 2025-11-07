import React, { useEffect, useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

const sections = ["home","about","skills","projects","contact"];

export default function NavigationBar(){
  const [active, setActive] = useState("home");

  useEffect(()=>{
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting) setActive(e.target.id);
      });
    }, { threshold: 0.5 });

    sections.forEach(id=>{
      const el = document.getElementById(id);
      if(el) obs.observe(el);
    });
    return ()=> obs.disconnect();
  },[]);

  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand href="#home">Dhruv</Navbar.Brand>
        <Navbar.Toggle aria-controls="nav" />
        <Navbar.Collapse id="nav">
          <Nav className="ms-auto">
            {sections.map(s=>(
              <Nav.Link key={s} href={`#${s}`} className={active===s? "active-link": ""}>
                {s.charAt(0).toUpperCase()+s.slice(1)}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
