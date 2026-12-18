import "./styles/MobileTechStack.css";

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
