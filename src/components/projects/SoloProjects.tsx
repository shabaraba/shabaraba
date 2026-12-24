import React from 'react';
import FeaturedProject from './FeaturedProject';
import { archivedProjects, featuredProjects } from './projects';
import styles from './SoloProjects.module.css';

const SoloProjects: React.FC = () => (
  <>
    {featuredProjects.map((project) => (
      <FeaturedProject key={project.title} project={project} />
    ))}
    <details className={styles.archive}>
      <summary>これまでに作ったもの</summary>
      <ul>
        {archivedProjects.map((project) => (
          <li key={project.title}>
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              {project.title}
            </a>
          </li>
        ))}
      </ul>
    </details>
  </>
);

export default SoloProjects;
