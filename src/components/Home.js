import React, { useState, useEffect } from "react";
import "../styles/home.css";
import { TypeAnimation } from "react-type-animation";
import PacmanLoader from "react-spinners/PacmanLoader";
import { Player } from "@lottiefiles/react-lottie-player";
import { Link } from "react-router-dom";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
  marginTop: "21rem",
};

function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1200);
  }, []);

  return (
    <div className="Home">
      {loading ? (
        <PacmanLoader
          color={"#feb800"}
          loading={true}
          cssOverride={override}
          size={25}
        />
      ) : (
        <div className="content">
          <div className="left">
            <h1 className="intro">👋 Hi, I'm</h1>

            <h1 className="name">Mohit Kumar</h1>

            <h2 className="role">
              <TypeAnimation
                sequence={[
                  "Senior Frontend Engineer",
                  1800,
                  "Learning Backend...🚀",
                  1800,
                  "Web Developer",
                  1800,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </h2>

            <p className="summary">
              I build scalable, high-performance web applications using React,
              Next.js, and TypeScript. Passionate about clean architecture and
              modern UI.
            </p>

            <div className="actions">
              <a
                href="https://drive.google.com/file/d/1mhaNhiGaQNkESigM2QXfjPGkye9FYlnS/view"
                target="_blank"
                rel="noopener noreferrer"
                className="btn primary"
              >
                📄 Download CV
              </a>

              <Link to="/projects" className="btn secondary">
                🚀 View Projects
              </Link>
            </div>
          </div>
          <div className="right">
            <Player
              autoplay
              loop
              speed="0.4"
              src="https://assets3.lottiefiles.com/private_files/lf30_WdTEui.json"
              className="developer"
            ></Player>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
