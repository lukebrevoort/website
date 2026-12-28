import { SpeedInsights } from "@vercel/speed-insights/next";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import NotebookHeader from "@/components/notebook-header";
import ProjectSketch from "@/components/project-sketch";
import ReturnToWork from "./return-to-work";
import styles from "./side-b.module.css";

export const metadata = {
  title: "Luke Brevoort · Software Engineer",
  description: "Selected software projects, writing, and workshop notes by Luke Brevoort.",
};

const notes = [
  {
    slug: "dispatch",
    name: "Dispatch",
    headline: "Draw, share, build.",
    summary: "I built a canvas where people and coding agents can sketch together.",
  },
  {
    slug: "sga-finance",
    name: "SGA Finance",
    headline: "Make budgets legible.",
    summary: "One export turns into weekly spreadsheets and slides for the Senate.",
  },
] as const;

export default function Home() {
  return (
    <div className="notebook">
      <ReturnToWork />
      <NotebookHeader />
      <main id="content" tabIndex={-1} className="notebook-inner">
        <section className={styles.hero} aria-labelledby="intro">
          <div>
            <p className={styles.label}>Luke Brevoort / Workshop notes</p>
            <h1 id="intro" className={styles.title}>
              Making things.
              <span>Making sense of things.</span>
            </h1>
            <p className={styles.lead}>
              I’m a software engineer. I’ve built a whiteboard for coding agents
              and budget tools for student government.
            </p>
            <div className={styles.actions}>
              <a href="#work">Selected work <ArrowDown aria-hidden="true" size="1em" /></a>
              <Link prefetch={false} href="/resume">Résumé <ArrowUpRight aria-hidden="true" size="1em" /></Link>
              <Link prefetch={false} href="/explore">Explore <ArrowUpRight aria-hidden="true" size="1em" /></Link>
            </div>
          </div>
          <figure className={styles.photo}>
            <Image
              src="/images/hawaii.jpg"
              alt="A mountain rises above the clouds under a pink sky in Hawaii."
              width={4032}
              height={3024}
              sizes="(max-width: 760px) 92vw, (max-width: 1260px) 30vw, 380px"
              preload
            />
            <figcaption>above the clouds in Hawaii.</figcaption>
          </figure>
        </section>
        <section className={styles.work} id="work" tabIndex={-1} aria-labelledby="desk">
          <div className={styles.row}>
            <h2 className={styles.label} id="desk">On the desk</h2>
            <Link prefetch={false} href="/projects">All projects <ArrowUpRight aria-hidden="true" size="1em" /></Link>
          </div>
          <div className={styles.notes}>
            {notes.map(({ slug, name, headline, summary }, index) => (
              <Link prefetch={false} key={slug} className={styles.note} aria-label={`Open ${name} case study`} href={`/projects/${slug}`}>
                <h3><span aria-hidden="true">0{index + 1} / </span>{name}</h3>
                <div className={styles.sketch}><ProjectSketch slug={slug} /></div>
                <strong>{headline}</strong>
                <p>{summary}</p>
                <span className={styles.open}>Open case study <ArrowUpRight aria-hidden="true" size="1em" /></span>
              </Link>
            ))}
          </div>
        </section>
        <div className={styles.row}>
          <span className={styles.label}>Off the desk</span>
          <Link prefetch={false} href="/story">Read my story <ArrowUpRight aria-hidden="true" size="1em" /></Link>
        </div>
      </main>
      <SpeedInsights />
    </div>
  );
}
