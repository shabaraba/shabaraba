import React, { useEffect, useRef } from 'react';

interface ProjectVideoProps {
  src: string;
  poster: string;
  label: string;
}

const ProjectVideo: React.FC<ProjectVideoProps> = ({ src, poster, label }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      videoRef.current?.play().catch(() => undefined);
    }
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      controls
      preload="metadata"
    />
  );
};

export default ProjectVideo;
