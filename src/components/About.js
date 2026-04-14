import React, { useState, useEffect } from "react";
import AboutUs from "../assets/images/about.png";
import "../styles/about.css";
import PacmanLoader from "react-spinners/PacmanLoader";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
  marginTop: "21rem",
};
function About() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1200);
  }, []);

  return (
    <>
      {loading ? (
        <PacmanLoader
          color={"#feb800"}
          loading={true}
          cssOverride={override}
          size={25}
        />
      ) : (
        <div className="about-container container">
          <div className="leftA About">
            <img src={AboutUs} alt="aboutUs" />
          </div>

          <div className="about-content">
            <h1>About Me</h1>

            <p>
              I am a <b>Sr. Front End Engineer</b> with 6+ years of experience
              building scalable and high-performance web applications. I
              specialize in
              <b> React, Next.js, and TypeScript</b>.
            </p>

            <p>
              I have hands-on experience integrating frontend systems with
              backend services and APIs. I focus on building reusable
              components, optimizing performance, and maintaining clean
              architecture.
            </p>

            <div className="skills">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Redux",
                "React Query",
                "Tailwind",
                "Zustand",
                "Node.js",
                "Express",
              ].map((skill, i) => (
                <span key={i}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default About;
