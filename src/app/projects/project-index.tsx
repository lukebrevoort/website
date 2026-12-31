"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import NotebookHeader from "@/components/notebook-header";
import { projects } from "@/data/projects";
import ProjectLinks from "./project-links";
import { selectedWork } from "@/data/selected-work";
import styles from "./work.module.css";

const categories = Array.from(new Set(projects.map(project => project.category)));
const selections: string[] = selectedWork.map(item => item.slug);
const rank = (slug: string) => {
  if (slug === "dispatch") return selections.length + 1;
  const index = selections.indexOf(slug);
  return index < 0 ? selections.length : index;
};
const catalog = [...projects]
  .sort((a, b) => rank(a.slug) - rank(b.slug) || Number(b.id) - Number(a.id))
  .map((project, index) => ({ ...project, number: String(index + 1).padStart(2, "0") }));

const notes: Record<string, string> = {
  dispatch: "I built the whiteboards where people and coding agents sketch together in real time.",
  malcom: "A command line for starting, tracking and recovering coding sessions on a remote Mac.",
  "orca-mail": "An email client that separates conversations with people from automated messages in Gmail and Outlook.",
};

export default function ProjectsPage() {
  const searchInput = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  // Keep the search on this history entry only. A fresh visit starts unfiltered.
  useLayoutEffect(() => {
    const saved = window.history.state?.workReturn;
    if (!saved || !catalog.some(project => project.slug === saved.slug)) return;
    setQuery(saved.query);
    setCategory(saved.category);
    setStatus(saved.status);
    const frame = requestAnimationFrame(() => {
      if (!document.activeElement?.matches("body, main")) return;
      document.getElementById(`work-${saved.slug}`)?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function rememberResult(slug: string) {
    window.history.replaceState({
      ...window.history.state,
      workReturn: { query, category, status, slug },
    }, "");
  }

  function forgetResult() {
    if (window.history.state?.workReturn) {
      window.history.replaceState({ ...window.history.state, workReturn: null }, "");
    }
  }

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = catalog.filter(project => {
    if (category && project.category !== category) return false;
    if (status && project.status !== status) return false;
    const text = [
      project.title, project.category, project.status, project.description, notes[project.slug], ...project.technologies,
    ].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });

  const groups = [
    { id: "selected", label: "Selected work", items: visible.filter(project => selections.includes(project.slug)) },
    { id: "more", label: "More projects", items: visible.filter(project => !selections.includes(project.slug) && project.status !== "archived") },
    { id: "archive", label: "Archive", items: visible.filter(project => project.status === "archived") },
  ];

  return (
    <div className="notebook">
      <NotebookHeader />
      <main id="content" tabIndex={-1} className={`notebook-inner ${styles.page}`}>
        <p className={styles.label}>Luke Brevoort / Work</p>
        <h1>Things I’ve made.</h1>
        <div className={styles.filters} role="search" aria-label="Filter projects" onChange={forgetResult}>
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
              <option value="archived">Archived</option>
            </select>
          </label>
        </div>
        <div className={styles.count}>
          <span role="status" aria-atomic="true">{visible.length} of {catalog.length} projects</span>
          {!query && !category && !status && <a href="#archive">Archive ↓</a>}
          {(query || category || status) && (
            <button onClick={() => {
              forgetResult();
              setQuery("");
              setCategory("");
              setStatus("");
              searchInput.current?.focus();
            }}>Reset filters</button>
          )}
        </div>
        {!visible.length && <p>No matches. Try a different tool or category.</p>}
        {groups.map(({ id, label, items }) => items.length > 0 && (
          <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`} className={styles.group}>{label}</h2>
            <ol role="list" aria-label={label}>
              {items.map(project => (
                <li key={project.slug} className={styles.row}>
                  <div>
                    <h3>
                      <span className={styles.number} aria-hidden="true">{project.number} / </span>
                      <Link
                        id={`work-${project.slug}`}
                        href={`/projects/${project.slug}`}
                        prefetch={false}
                        onNavigate={() => rememberResult(project.slug)}
                      >
                        {project.title} <ArrowUpRight className="inline-block" size="1em" aria-hidden="true" />
                      </Link>
                    </h3>
                    <p>{notes[project.slug] ?? project.description}</p>
                    <p className={styles.tools}>{project.technologies.join(" · ")}</p>
                  </div>
                  <div className={styles.details}>
                    <p>{project.category} · {project.status.replace("-", " ")} {project.date && <span>{project.date}</span>}</p>
                    <ProjectLinks project={project} />
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </main>
    </div>
  );
}
