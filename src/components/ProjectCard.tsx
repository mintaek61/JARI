'use client';

import Link from 'next/link';
import type { Project } from '@/constants/site-metadata';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="block p-6 border rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all"
    >
      <div className="h-40 bg-gradient-to-br from-purple-100 to-indigo-100 rounded mb-4 flex items-center justify-center">
        {project.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            className="w-full h-full object-cover rounded"
          />
        ) : (
          <span className="text-4xl text-gray-400">📁</span>
        )}
      </div>
      <h3 className="font-semibold text-lg text-gray-900 mb-2">{project.title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="flex gap-3 mt-4 text-sm">
        {project.links.demo && (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-purple-600 hover:underline"
          >
            데모
          </a>
        )}
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-600 hover:underline"
          >
            GitHub
          </a>
        )}
      </div>
    </Link>
  );
}
