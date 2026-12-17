import "./styles/MobileTechStack.css";

const techItems = [
  { name: "React.js", icon: "/images/react2.webp" },
  { name: "JavaScript", icon: "/images/javascript.webp" },
  { name: "Node.js", icon: "/images/node2.webp" },
  { name: "Express.js", icon: "/images/express.webp" },
  { name: "MongoDB", icon: "/images/mongo.webp" },
];

const extraSkills = [
  "Python",
  "FastAPI",
  "Three.js",
  "HTML5",
  "CSS",
  "REST APIs",
  "Machine Learning",
  "Git & GitHub",
  "Vercel",
  "Cloudinary",
];

const MobileTechStack = () => {
  return (
    <section className="mobile-techstack section-container">
      <h2>My Techstack</h2>
      <div className="mobile-tech-grid">
        {techItems.map((item) => (
          <div className="mobile-tech-card" key={item.name}>
            <img src={item.icon} alt={item.name} loading="lazy" />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
      <div className="mobile-tech-tags">
        {extraSkills.map((skill) => (
          <span className="mobile-tech-tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default MobileTechStack;
