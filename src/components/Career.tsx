import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Web Developer Intern</h4>
                <h5>AICTE</h5>
              </div>
              <h3>2024–25</h3>
            </div>
            <p>
              December 2024 – January 2025: Developed responsive web interfaces
              using React.js, JavaScript, HTML5, and CSS, improving cross-device
              usability and gaining hands-on frontend and backend expertise.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Machine Learning Intern</h4>
                <h5>EISystem Technologies</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              May 2026 – July 2026: Completed training and internship in Machine
              Learning with Python in collaboration with Prabandhan IIT Kanpur,
              and built a student performance prediction web application.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech (AI &amp; Machine Learning)</h4>
                <h5>APJ Abdul Kalam Technical University (AKTU)</h5>
              </div>
              <h3>2023–27</h3>
            </div>
            <p>
              August 2023 – June 2027. Best Coordinator at Techkriti College
              Tech Fest, Team Leader at NASA Space Apps Challenge Hackathon, and
              Participant at GeeksforGeeks–Vultr Hackathon.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
