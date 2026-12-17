import "./styles/Work.css";
import WorkImage from "./WorkImage";

const projects = [
  {
    title: "Akaar AI",
    category: "AI 3D Model Generation Platform",
    tools:
      "React.js, Three.js, Python, FastAPI, AI/ML — Converts 2D product images into editable 3D models with an interactive Three.js viewer and editing interface.",
    image: "/images/akaar-ai.jpg",
    link: "https://github.com/Saket056",
  },
  {
    title: "Dhoomchhalle",
    category: "Travel Guide Web Application",
    tools:
      "React.js, Node.js, MongoDB, Express.js, Cloudinary, Git & GitHub — Varanasi travel guide with tourist info, route guidance, estimated fares, and local safety info.",
    image: "/images/dhoomchhalle.jpg",
    link: "https://github.com/Saket056",
  },
  {
    title: "Student Performance Predictor",
    category: "Machine Learning Web Application",
    tools:
      "Python, Machine Learning, Web Development — Built during EISystem Technologies internship in collaboration with Prabandhan IIT Kanpur.",
    image: "/images/student-performance.png",
    link: "https://github.com/Saket056",
  },
  {
    title: "Saket Pandey Portfolio",
    category: "Full Stack & Interactive Web",
    tools:
      "React.js, JavaScript, HTML5, CSS, Three.js, Vercel — Live developer profile and responsive web applications showcasing full-stack and AI/ML work.",
    image: "/images/portfolio.jpg",
    link: "https://saketpandeyprofile.vercel.app",
  },
];

const Work = () => {
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.title}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
