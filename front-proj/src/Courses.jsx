import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Courses.css'; // Assuming you have a CSS file for styling

const courseData = [
  { id: 1, title: "Full Stack Web Developer", image: "fswd.jpg" },
  { id: 2, title: "Artificial Intelligence", image: "ai.jpeg" },
  { id: 3, title: "Data Science", image: "ds.jpeg" },
  { id: 4, title: "Deep Learning", image: "dl.jpeg" },
  { id: 5, title: "Amazon Web Services", image: "aws.jpg" },
  { id: 6, title: "Cyber Security", image: "cs.jpeg" }
];

const Courses = () => {
  const navigate = useNavigate();

  const verify = (id) => {
    const da = localStorage.getItem("login");
    if (da !== "true") {
      alert("Login to buy courses");
      navigate('/login');
    } else {
      navigate(`/enroll/${id}`);
    }
  };

  return (
    <div>
      {/* First row */}
      <div className="card-cont">
        {courseData.slice(0, 3).map(course => (
          <div className="card-container" key={course.id}>
            <div className="card custom-card">
              <img src={course.image} alt={course.title} id='fswd' />
              <div className="card-body">
                <h5 className="card-title">{course.title}</h5>
                <button
                  onClick={() => verify(course.id)}
                  style={{
                    backgroundColor: 'navy',
                    color: 'white',
                    border: '1px solid grey',
                    borderRadius: '10px',
                    width: '80px',
                    height: '40px'
                  }}
                >
                Enroll
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Second row */}
      <div className="card-cont">
        {courseData.slice(3, 6).map(course => (
          <div className="card-container" key={course.id}>
            <div className="card custom-card">
              <img src={course.image} alt={course.title} id='fswd' />
              <div className="card-body">
                <h5 className="card-title">{course.title}</h5>
                <button
                  onClick={() => verify(course.id)}
                  style={{
                    backgroundColor: 'navy',
                    color: 'white',
                    border: '1px solid grey',
                    borderRadius: '10px',
                    width: '80px',
                    height: '40px'
                  }}
                >
                  Enroll
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
