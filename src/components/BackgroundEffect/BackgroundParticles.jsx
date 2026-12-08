import React from "react";
import "./BackgroundParticlesCSS.css";

const BackgroundParticles = () => {
  return (
    <div className="bg-mesh" aria-hidden="true">
      <div className="bg-wash" />
      <div className="bg-dots" />
      <div className="bg-vignette" />
    </div>
  );
};

export default BackgroundParticles;
