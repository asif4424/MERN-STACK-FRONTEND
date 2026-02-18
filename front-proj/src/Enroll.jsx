import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const courseDetails = {
  1: {
    title: "Full Stack Web Developer",
    image: "fswd.jpg",
    description: "Learn front-end and back-end web development with modern technologies like React, Node.js, and MongoDB."
  },
  2: {
    title: "Artificial Intelligence",
    image: "ai.jpeg",
    description: "Understand machine learning, neural networks, and practical AI applications."
  },
  3: {
    title: "Data Science",
    image: "ds.jpeg",
    description: "Dive into data analysis, visualization, Python, and predictive modeling."
  },
  4: {
    title: "Deep Learning",
    image: "dl.jpeg",
    description: "Explore deep neural networks, CNNs, RNNs, and real-world applications."
  },
  5: {
    title: "Amazon Web Services",
    image: "aws.jpg",
    description: "Master cloud computing with AWS services like EC2, S3, Lambda, and more."
  },
  6: {
    title: "Cyber Security",
    image: "cs.jpeg",
    description: "Learn about cyber threats, penetration testing, and securing networks."
  }
};

const Enroll= () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = courseDetails[id];

  if (!course) {
    return <div>Course not found</div>;
  }

  const handleEnroll = () => {
    alert(`You have successfully enrolled in "${course.title}"!`);
    navigate('/'); // Redirect back to home or courses
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>{course.title}</h2>
      <img src={`/${course.image}`} alt={course.title} style={{ width: '100%', borderRadius: '12px' , height :'530px'}} />
      <p style={{ marginTop: '20px', fontSize: '18px' }}>{course.description}</p>
      <button
        onClick={handleEnroll}
        style={{
          marginTop: '20px',
          backgroundColor: 'navy',
          color: 'white',
          border: '1px solid grey',
          borderRadius: '10px',
          padding: '10px 20px',
          fontSize: '16px'
        }}
      >
        Enroll
      </button>
    </div>
  );
};

export default Enroll;
