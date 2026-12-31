import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import styles from "./work.module.css";

export default function ProjectLinks({ project }: { project: Project }) {
  if (!project.demoUrl && !project.githubUrl) return null;
  return (
    <div className={styles.links}>
      {project.demoUrl && (
        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer"
          aria-label={`${project.title} live demo`}>Live demo <ArrowUpRight className="inline-block" size="1em" aria-hidden="true" /></a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
          aria-label={`${project.title} on GitHub`}>GitHub <ArrowUpRight className="inline-block" size="1em" aria-hidden="true" /></a>
      )}
    </div>
  );
}
