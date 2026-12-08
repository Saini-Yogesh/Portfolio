import "./ProjectItemCSS.css";

const Projectitem = (props) => {
  const {
    sourceCodeLink,
    deployedLink,
    name,
    description,
    languages,
    image,
    index,
    projectType,
  } = props;
  const isImageLeft = index % 2 !== 0;

  return (
    <div
      className={`project-card ${isImageLeft ? "reverse" : ""}`}
      data-reveal="up"
      style={{ "--reveal-delay": `${Math.min(index, 3) * 70}ms` }}
    >
      <div className="project-content">
        <div className="project-details">
          <p className="project-subtitle">— {projectType}</p>
          <h3 className="project-title">{name}</h3>
          <p>{description}</p>
          <div className="tech-tags">
            {languages.split("|").map((lang) => (
              <span key={lang.trim()} className="tech-tag">
                {lang.trim()}
              </span>
            ))}
          </div>
          <div className="project-buttons">
            <a
              href={sourceCodeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary shine-button"
            >
              GitHub ↗
            </a>
            {deployedLink && (
              <a
                href={deployedLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary shine-button"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
        <div className="project-image">
          <div className="image-wrapper">
            <img
              src={image + "-600.webp"}
              srcSet={image + "-600.webp 600w, " + image + "-1200.webp 1200w"}
              sizes="(max-width: 900px) 90vw, 45vw"
              alt={`${name} Screenshot`}
              loading="lazy"
              decoding="async"
              width={600}
              height={380}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projectitem;
