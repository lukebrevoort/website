"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import NotebookHeader from "@/components/notebook-header";
import { projects } from "@/data/projects";
import ProjectLinks from "./project-links";
import styles from "./work.module.css";

const categories = Array.from(new Set(projects.map(project => project.category)));
const selections = ["dispatch", "sga-finance", "malcom"];
const rank = (slug: string) => {
  const index = selections.indexOf(slug);
  return index < 0 ? selections.length : index;
};
const archive = [...projects]
  .sort((a, b) => rank(a.slug) - rank(b.slug) || Number(b.id) - Number(a.id))
  .map((project, index) => ({ ...project, number: String(index + 1).padStart(2, "0") }));

const notes: Record<string, string> = {
  dispatch: "I built the whiteboards where people and coding agents sketch together in real time.",
  "sga-finance": "One CampusGroups export becomes a weekly spreadsheet and a presentation for the Senate.",
  malcom: "A command line for starting, tracking and recovering coding sessions on a remote Mac.",
  "orca-mail": "An email client that separates conversations with people from automated messages in Gmail and Outlook.",
};

export default function ProjectsPage() {
  const searchInput = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = archive.filter(project => {
    if (category && project.category !== category) return false;
    if (status && project.status !== status) return false;
    const text = [
      project.title, project.category, project.description, notes[project.slug], ...project.technologies,
    ].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });

  return (
    <div className="notebook">
      <NotebookHeader />
      <main id="content" className={`notebook-inner ${styles.page}`}>
        <p className={styles.label}>Luke Brevoort / Work</p>
        <h1>Things I’ve made.</h1>
        <div className={styles.filters} role="search" aria-label="Filter projects">
          <label>Search
            <input ref={searchInput} type="search" value={query} onChange={event => setQuery(event.target.value)}
              placeholder="Search projects or tools" />
          </label>
          <label>Category
            <select value={category} onChange={event => setCategory(event.target.value)}>
              <option value="">All categories</option>
              {categories.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>Status
            <select value={status} onChange={event => setStatus(event.target.value)}>
              <option value="">All statuses</option>
              <option value="in-progress">In progress</option>
              <option value="completed">Completed</option>
            </select>
          </label>
        </div>
        <div className={styles.count}>
          <span role="status" aria-atomic="true">{visible.length} of {archive.length} projects</span>
          {(query || category || status) && (
            <button onClick={() => {
              setQuery("");
              setCategory("");
              setStatus("");
              searchInput.current?.focus();
            }}>Reset filters</button>
          )}
        </div>
        {!visible.length && <p>No matches. Try a different tool or category.</p>}
        <ol role="list" aria-label="Projects">
          {visible.map(project => (
            <li key={project.slug} className={styles.row}>
              <div>
                <h2>
                  <span className={styles.number} aria-hidden="true">{project.number} / </span>
                  <Link href={`/projects/${project.slug}`} prefetch={false}>
                    {project.title} <ArrowUpRight className="inline-block" size="1em" aria-hidden="true" />
                  </Link>
                </h2>
                <p>{notes[project.slug] ?? project.description}</p>
                <p className={styles.tools}>{project.technologies.join(" · ")}</p>
              </div>
              <div className={styles.details}>
                <p>{project.category} · {project.status.replace("-", " ")} <span>{project.date}</span></p>
                <ProjectLinks project={project} />
              </div>
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
}
