import { useState } from "react";
import "./styles/WhatIDo.css";

const WhatIDo = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleCardToggle = (index: number) => {
    if (window.innerWidth > 1024 && !("ontouchstart" in window)) return;
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  const getCardClass = (index: number) => {
    if (activeIndex === null) return "what-content what-noTouch";
    if (activeIndex === index) return "what-content what-content-active";
    return "what-content what-sibling";
  };
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className={getCardClass(0)}
            onClick={() => handleCardToggle(0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>FULL STACK</h3>
              <h4>Web Development</h4>
              <p>
                Building responsive user interfaces, RESTful APIs, and scalable
                full-stack applications with cloud media management and
                deployment.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">JavaScript</div>
                <div className="what-tags">React.js</div>
                <div className="what-tags">HTML5</div>
                <div className="what-tags">CSS</div>
                <div className="what-tags">Node.js</div>
                <div className="what-tags">Express.js</div>
                <div className="what-tags">MongoDB</div>
                <div className="what-tags">REST APIs</div>
                <div className="what-tags">Git &amp; GitHub</div>
                <div className="what-tags">Vercel</div>
                <div className="what-tags">Cloudinary</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className={getCardClass(1)}
            onClick={() => handleCardToggle(1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>AI &amp; 3D</h3>
              <h4>Machine Learning &amp; 3D Web</h4>
              <p>
                Developing AI-powered platforms, ML prediction applications, and
                interactive 3D web experiences with Python, FastAPI, and
                Three.js.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Python</div>
                <div className="what-tags">FastAPI</div>
                <div className="what-tags">Three.js</div>
                <div className="what-tags">Machine Learning</div>
                <div className="what-tags">Responsive Design</div>
                <div className="what-tags">Debugging &amp; Testing</div>
                <div className="what-tags">Cloud Deployment</div>
                <div className="what-tags">Problem-Solving</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;
