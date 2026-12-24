import React from 'react';
import ProjectVideo from './ProjectVideo';
import { FeaturedProjectData } from './projects';
import styles from './SoloProjects.module.css';

const FeaturedProject: React.FC<{ project: FeaturedProjectData }> = ({ project }) => {
  const { title, kind, description, url, linkLabel, media } = project;

  return (
    <div className={styles.project}>
      <div className={styles.media}>
        {media.type === 'video' ? (
          <ProjectVideo src={media.src} poster={media.poster} label={`${title} のデモ`} />
        ) : (
          <a href={url} target="_blank" rel="noopener noreferrer" className={styles.mediaLink}>
            <img src={media.src} alt={`${title} の画面`} loading="lazy" />
          </a>
        )}
      </div>
      <div>
        <p className={styles.kind}>{kind}</p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className={styles.link}>
          {linkLabel}
        </a>
      </div>
    </div>
  );
};

export default FeaturedProject;
