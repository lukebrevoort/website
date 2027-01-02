"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, X } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { ModernAppSidebar } from "@/components/modern-app-sidebar";
import { crimsonText, satoshi } from "@/app/fonts";

type StatusFilter = "all" | "in-progress" | "completed" | "archived";

const orderedProjects = [...projects].sort((a, b) =>
  Number(b.featured) - Number(a.featured) || Number(b.id) - Number(a.id)
);

const categories = Array.from(new Set(projects.map(project => project.category))).sort();
const selectStyle = "min-h-11 min-w-0 rounded-full border border-stone-300 bg-white px-2 text-base text-stone-800 focus-visible:outline-stone-700";

export default function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState<StatusFilter>("all");

  const reduced = useReducedMotion();

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return orderedProjects.filter((project) => {
      const matchesQuery = !normalizedQuery || [project.title, project.description, ...project.technologies]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
      const matchesCategory = category === "All" || project.category === category;
      const matchesStatus = status === "all" ? project.status !== "archived" : project.status === status;
      return matchesQuery && matchesCategory && matchesStatus;
    });
  }, [category, query, status]);

  const archiveMatch = status !== "archived" && query.trim() && projects.some(project =>
    project.status === "archived" && project.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setStatus("all");
  };

  return (
    <ModernAppSidebar currentPath="/projects" inlineMobileNav backgroundGradient="bg-[#f7f5f0]">
      <main className={`min-h-screen overflow-hidden ${satoshi.className}`}>
        <div className="relative border-b border-stone-300/70 bg-[#ede9df] px-5 pb-3 pt-1 sm:px-8 md:pb-6 md:pt-12 lg:px-12">
          <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(#897e6d_0.65px,transparent_0.65px)] [background-size:12px_12px]" />
          <div className="relative mx-auto max-w-7xl">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="hidden text-xs font-bold uppercase tracking-[0.32em] text-stone-600 md:block"
            >
              Selected work
            </motion.p>
            <motion.div className="mt-3 md:mt-4" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
              <h1 className={`${crimsonText.className} max-w-4xl text-[clamp(2.25rem,12vw,3rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-stone-900 sm:text-7xl`}>
                Things I&apos;ve made,
                <span className="block text-stone-500">and keep making.</span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-lg">
                {orderedProjects.filter(project => project.featured).map(project => (
                  <Link key={project.slug} prefetch={false} href={`/projects/${project.slug}`}
                    className="mr-3 inline-flex min-h-11 items-center font-bold text-stone-800 underline decoration-stone-400 underline-offset-4 hover:decoration-stone-900">
                    {project.slug === "sga-finance" ? "SGA Finance" : project.title}
                  </Link>
                ))}
              </p>
            </motion.div>
          </div>
        </div>

        <section className="mx-auto max-w-7xl px-5 py-3 sm:px-8 md:py-5 lg:px-12 lg:py-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search projects or tools"
                placeholder="Search projects or tools"
                className="w-full rounded-full border border-stone-200 bg-white py-3 pl-10 pr-12 text-base text-stone-800 outline-none transition focus:border-stone-400 focus:ring-4 focus:ring-stone-200/60"
              />
              {query && (
                <button onClick={() => setQuery("")} className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-stone-400 hover:bg-stone-100 hover:text-stone-700" aria-label="Clear search">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2 sm:w-[310px]">
              <select aria-label="Filter by category" value={category}
                onChange={event => setCategory(event.target.value)} className={selectStyle}>
                <option value="All">Category</option>
                {categories.map(item => <option key={item} value={item}>{item === "Web Development" ? "Web dev" : item}</option>)}
              </select>
              <select aria-label="Filter by status" value={status}
                onChange={event => setStatus(event.target.value as StatusFilter)} className={selectStyle}>
                <option value="all">All current</option>
                <option value="in-progress">In progress</option>
                <option value="completed">Completed</option>
                <option value="archived">Archive</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-stone-700">
            <span role="status">{visibleProjects.length} of {projects.length} projects</span>
            <button className="min-h-11 text-right font-semibold underline underline-offset-4"
              onClick={() => {
                setQuery(archiveMatch ? query : "");
                setCategory("All");
                setStatus(status === "archived" ? "all" : "archived");
              }}>
              {status === "archived" ? "Back to current" : archiveMatch ? "View matching archived projects" : "Archive"}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {visibleProjects.length > 0 ? (
              <motion.div key="project-list" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {visibleProjects.map((project, index) => (
                  <motion.div key={project.id} initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index * 0.045, 0.3) }} className={index === 0 ? "md:col-span-2 xl:col-span-2" : ""}>
                    <ProjectCard {...project} variant={index === 0 ? "featured" : "standard"} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div key="empty" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 rounded-3xl border border-dashed border-stone-300 bg-stone-50 px-6 py-16 text-center">
                <p className={`${crimsonText.className} text-3xl text-stone-800`}>No matches. Try another filter or check Archive for past work.</p>
                <button onClick={clearFilters} className="mt-5 text-sm font-semibold text-stone-600 underline decoration-stone-300 underline-offset-4 hover:text-stone-900">Reset filters</button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>
    </ModernAppSidebar>
  );
}
