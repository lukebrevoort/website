import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import NotebookHeader from "@/components/notebook-header";
import ProjectSketch from "@/components/project-sketch";
import { getProjectBySlug } from "@/data/projects";
import ProjectLinks from "./project-links";
import { selectedWork, type SelectedSlug } from "@/data/selected-work";
import styles from "./work.module.css";

type CaseStudyProps = {
  slug: SelectedSlug | "dispatch";
  introduction: string;
  caption: string;
  sections: { id: string; title: string; content: ReactNode }[];
};

export default function CaseStudy({ slug, introduction, caption, sections }: CaseStudyProps) {
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const archived = project.status === "archived";
  const index = selectedWork.findIndex(item => item.slug === slug);
  const next = selectedWork[(index + 1) % selectedWork.length];
  const entries = [...sections, {
    id: "stack",
    title: "Tools & topics",
    content: <p>{project.technologies.join(" · ")}</p>,
  }];

  return (
    <div className="notebook">
      <NotebookHeader />
      <main className={`notebook-inner ${styles.page}`} id="content" tabIndex={-1}>
        <Link className={styles.back} href={archived ? "/projects#archive" : "/projects"}>← {archived ? "Archive" : "All work"}</Link>
        <div className={styles.intro}>
          <div>
            <p className={styles.label}>{archived ? "Archived" : "Selected work"} / Case study{project.date && ` / ${project.date}`}</p>
            <h1>{project.title}</h1>
            <p className={styles.summary}>{introduction}</p>
            <ProjectLinks project={project} />
          </div>
          <figure className={styles.sketch} data-project={slug}>
            <div><ProjectSketch slug={slug} /></div>
            <figcaption>{caption}</figcaption>
          </figure>
        </div>
        <nav className={styles.contents} aria-label="Case study sections">
          {entries.map(({ id, title }) => (
            <a key={id} href={`#${id}`}>{title}</a>
          ))}
        </nav>
        {entries.map(({ id, title, content }) => (
          <section className={styles.section} key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{title}</h2>
            <div>{content}</div>
          </section>
        ))}
        <Link className={styles.back} href={`/projects/${next.slug}`}>
          Next case study · {next.name} <ArrowUpRight className="inline-block" size="1em" aria-hidden="true" />
        </Link>
      </main>
    </div>
  );
}
