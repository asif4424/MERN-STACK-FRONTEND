import React from 'react';
import './App.css'; // Make sure the CSS file is in the same folder

const About= () => {
  return (
    <div className="about-container">
      <h1 className="about-title">About Us</h1>
      <p className="about-text">
        Welcome to <strong>Learn Hub</strong>, your trusted destination for high-quality, industry-relevant online courses designed to empower learners at every stage.
      </p>
      <p className="about-text">
        We are a passionate team of educators, developers, and industry experts committed to making education accessible, affordable, and effective. Our platform offers a wide range of courses across technology, business, design, and more — each crafted to provide practical skills and real-world knowledge.
      </p>
      <p className="about-text">
        Whether you're a student preparing for your future, a professional upskilling for career growth, or a lifelong learner exploring new interests, we’re here to support your journey. With interactive content, expert instructors, and hands-on projects, learning with us is both engaging and impactful.
      </p>
      <p className="about-text">
        Join thousands of learners and take the next step towards your goals with <strong>Learn Hub</strong>.
      </p>
    </div>
  );
};

export default About;
