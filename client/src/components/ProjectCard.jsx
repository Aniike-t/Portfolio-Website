import React, { useRef, useState } from 'react';
import './ProjectCard.css';

function ProjectCard({ project }) {
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);

  // Find a suitable preview media
  const previewMedia = project.media?.[0];

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current && !hasVideoError) {
      videoRef.current.play().catch(e => console.debug("Autoplay blocked", e));
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current && !hasVideoError) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div 
        className={`project-card-v2 ${isHovered ? 'hovered' : ''}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
    >
      <div className="card-media-container">
        {previewMedia?.type === 'video/mp4' && !hasVideoError ? (
          <video
            ref={videoRef}
            src={previewMedia.url}
            muted
            loop
            playsInline
            className="card-video"
            aria-label={`${project.name} preview video`}
            onError={() => setHasVideoError(true)}
          >
            <track kind="captions" srcLang="en" label="No audio" default />
          </video>
        ) : previewMedia?.type === 'image' || hasVideoError ? (
          <img src={previewMedia?.url} alt={`${project.name} preview`} className="card-image" />
        ) : (
          <div className="card-placeholder" aria-hidden="true">
             <div className="logo-placeholder">{project.name?.charAt(0)}</div>
          </div>
        )}
        <div className="card-overlay" aria-hidden="true"></div>
      </div>

      <div className="card-content-v2">
        <div className="card-top">
            <div className="tech-pills">
                {project.technologies_used?.slice(0, 3).map((tech, i) => (
                    <span key={i} className="tech-pill">{tech}</span>
                ))}
            </div>
        </div>
        
        <div className="card-bottom">
            <h3 className="project-title">{project.name}</h3>
            <div className="view-project-link">
                EXPLORE CASE STUDY 
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
