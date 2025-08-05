import React, { useState, useEffect } from "react";
import "../styles/home.css";
import { TypeAnimation } from "react-type-animation";
import PacmanLoader from "react-spinners/PacmanLoader";
import { Player } from "@lottiefiles/react-lottie-player";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
  marginTop: "21rem",
};

function Home() {
  let [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1200);
  });
  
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
            <h1 className="h1">Hi,</h1>
            <h1>
              I am
              Mohit Kumar
              <br />a{" "}
              <TypeAnimation
                sequence={[
                  "Senior Frontend Engineer",
                  1800,
                  "Full Stack Developer", 
                  1800,
                  "React Developer",
                  1800,
                ]}
                wrapper="b"
                speed={50}
                repeat={Infinity}
                className="typical"
              />
            </h1>
            <h2> Senior Frontend Engineer / Full Stack Developer</h2>
            <a
              href="https://drive.google.com/file/d/1bg2fdE0g2v1c86LrIEQpHlT5gVsXd0rp/view"
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </a>
          </div>
          <div className="right">
            <Player
              autoplay
              loop
              speed="0.4"
              src="https://assets3.lottiefiles.com/private_files/lf30_WdTEui.json"
              className="developer"
            >
            </Player>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
