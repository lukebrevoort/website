import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import NotebookHeader from "@/components/notebook-header";
import ProjectSketch from "@/components/project-sketch";
import { getProjectBySlug } from "@/data/projects";
import ProjectLinks from "./project-links";
import styles from "./work.module.css";

type CaseStudyProps = {
  slug: "dispatch" | "sga-finance";
  introduction: string;
  caption: string;
  sections: { id: string; title: string; content: ReactNode }[];
};

export default function CaseStudy({ slug, introduction, caption, sections }: CaseStudyProps) {
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const dispatch = slug === "dispatch";
  const entries = [...sections, {
    id: "stack",
    title: "Tools",
    content: <p>{project.technologies.join(" · ")}</p>,
  }];

  return (
    <div className="notebook">
      <NotebookHeader />
      <main className={`notebook-inner ${styles.page}`} id="content">
        <Link className={styles.back} href="/projects">← All work</Link>
        <div className={styles.intro}>
          <div>
            <p className={styles.label}>Case study / {project.date}</p>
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
        <Link className={styles.back} href={dispatch ? "/projects/sga-finance" : "/projects/dispatch"}>
          Next case study · {dispatch ? "SGA Finance" : "Dispatch"} <ArrowUpRight className="inline-block" size="1em" aria-hidden="true" />
        </Link>
      </main>
    </div>
  );
}
