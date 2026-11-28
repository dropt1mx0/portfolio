import React from 'react';
import { ProjectItem } from '../data/projects';

export const ProjectMonitorScene: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const targetUrl = project.liveUrl || project.githubUrl;

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="monitor-shot-link"
      title={project.name}
    >
      <img
        src={project.screenshot}
        alt={`${project.name} screenshot`}
        className="monitor-shot-img"
      />
    </a>
  );
};
