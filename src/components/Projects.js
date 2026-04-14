import React, { useState, useEffect } from "react";
import "../styles/projects.css";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { CardActionArea } from "@mui/material";
import PacmanLoader from "react-spinners/PacmanLoader";
import projects from "./Data";
import Tooltip from "@mui/material/Tooltip";
import Button from "@mui/material/Button";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
  marginTop: "21rem",
};

function Projects() {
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
        <Typography component="div" className="Project">
          <h1>Projects</h1>
          <div className="projects">
            {projects.map((p, index) => {
              let image = p.image;
              return (
                <Card
                  sx={{
                    maxWidth: 345,
                    minHeight: 420,
                    borderRadius: "20px",
                    overflow: "hidden",
                    background: "rgba(255,255,255,0.05)",
                    backdropFilter: "blur(10px)",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
                    transition: "all 0.4s ease",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    "&:hover": {
                      transform: "translateY(-10px) scale(1.02)",
                      boxShadow: "0 15px 40px rgba(0,0,0,0.4)",
                    },
                  }}
                >
                  <CardActionArea>
                    <div style={{ overflow: "hidden" }}>
                      <CardMedia
                        component="img"
                        height="200"
                        image={image}
                        alt={p.title}
                        sx={{
                          transition: "transform 0.4s ease",
                          "&:hover": {
                            transform: "scale(1.1)",
                          },
                        }}
                      />
                    </div>

                    <CardContent sx={{ px: 2 }}>
                      <Typography
                        gutterBottom
                        variant="h5"
                        sx={{ fontWeight: 600 }}
                        color="primary"
                      >
                        {p.title}
                      </Typography>

                      <Tooltip title={p.description} arrow>
                        <Typography
                          variant="body2"
                          color="secondary"
                          sx={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            lineHeight: 1.6,
                          }}
                        >
                          {p.description}
                        </Typography>
                      </Tooltip>
                    </CardContent>
                  </CardActionArea>

                  {/* Bottom Section */}
                  <div style={{ padding: "16px" }}>
                    <Button
                      fullWidth
                      variant="contained"
                      sx={{
                        borderRadius: "30px",
                        textTransform: "none",
                        fontWeight: 600,
                        background: "linear-gradient(45deg, #6366f1, #8b5cf6)",
                        boxShadow: "0 4px 15px rgba(99,102,241,0.4)",
                        "&:hover": {
                          background:
                            "linear-gradient(45deg, #4f46e5, #7c3aed)",
                        },
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(p.link, "_blank");
                      }}
                    >
                      🚀 Preview
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </Typography>
      )}
    </>
  );
}

export default Projects;
