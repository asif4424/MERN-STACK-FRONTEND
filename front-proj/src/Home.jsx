import React from 'react';
import { Link } from 'react-router-dom'; // ✅ Import Link
import './Home.css'; // Optional: For styling

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero-section">
        <h1>Welcome to LearnHub – Your Gateway to Knowledge!</h1>
        <p>
          Unlock your potential with our expertly designed online courses.
          Whether you're just starting out or looking to upgrade your skills,
          our platform offers a wide range of subjects to suit every learner’s needs.
          Learn at your own pace, anytime, from anywhere.
        </p>
      </section>

      <section className="why-choose-us">
        <h2>Why Choose Us?</h2>
        <ul>
          <li>🎓 <strong>Expert Instructors</strong> – Learn from industry leaders and certified professionals.</li>
          <li>⏳ <strong>Flexible Learning</strong> – Access courses on your schedule, 24/7.</li>
          <li>🏆 <strong>Certifications</strong> – Get recognized with shareable certificates upon completion.</li>
          <li>📚 <strong>Diverse Categories</strong> – From tech to business, arts to science — find your path.</li>
        </ul>
      </section>

      <section className="popular-courses">
        <h2>Explore Popular Courses</h2>
        <p>
          Browse our most in-demand courses handpicked by learners like you.
          Whether it's Python programming, graphic design, or data science — we’ve got you covered.
        </p>
      </section>

      <section className="community">
        <h2>Join a Community of Lifelong Learners</h2>
        <p>
          Over 10,000 students are already learning with us. Don’t miss out on the opportunity
          to grow your career or passion.
        </p>
      </section>

      <section className="cta">
        <h2>Ready to Start Learning?</h2>
        <p>Sign up now or browse our full course catalog to find the perfect fit for you.</p>
        <Link to="/courses">
          <button style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', border: 'none', backgroundColor: 'blue', color: 'white', borderRadius: '5px' }}>
            Browse Courses
          </button>
        </Link>
      </section>
    </div>
  );
};

export default Home;
