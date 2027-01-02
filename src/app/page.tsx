import { SpeedInsights } from "@vercel/speed-insights/next";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import NotebookHeader from "@/components/notebook-header";
import { selectedWork } from "@/data/selected-work";
import ReturnToWork from "./return-to-work";
import { Portrait, Stride } from "./portrait-replay";
import styles from "./side-b.module.css";

export const metadata = {
  title: "Luke Brevoort · Software Engineer",
  description: "I’m a Colorado kid studying CS at Stevens. I build tools for robotics, AI evaluation and handwriting on iPad.",
};

export default function Home() {
  return (
    <div className={`notebook ${styles.page}`}>
      <ReturnToWork />
      <NotebookHeader />
      <main id="content" tabIndex={-1} className="notebook-inner">
        <section className={styles.hero} aria-labelledby="intro">
          <div>
            <p className={styles.label}>Software engineer · Hoboken, NJ</p>
            <h1 id="intro">Luke <span>Brevoort</span></h1>
            <p className={styles.bio}>
              I’m a Colorado kid studying CS at Stevens. I build tools to test AI,
              replay simulated robot incidents and take notes by hand.
            </p>
            <div className={styles.actions}>
              <a href="#work">See my work <ArrowDown size={17} aria-hidden="true" /></a>
              <Link prefetch={false} href="/story">My story <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <Portrait />
        </section>
        <section id="work" tabIndex={-1} className={styles.work} aria-labelledby="selected">
          <div className={styles.bar}>
            <h2 id="selected">Selected work</h2>
            <Link prefetch={false} href="/projects">All projects <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className={styles.feature}>
            <div className={styles.story}>
              <p className={styles.label}>Robotics · Rust</p>
              <h3>
                <Link prefetch={false} href="/projects/blackbox">
                  Blackbox <ArrowUpRight size={30} aria-hidden="true" />
                </Link>
              </h3>
              <p>What happened before the robot stumbled? I built a recorder to replay telemetry and trace a finding back to the signal.</p>
              <div className={styles.result}>
                <strong>432.397 → 22.075 ms</strong>
                <p>Longest gap between the first two receipts after file rollover in two 30-minute MuJoCo walks on Linux. I moved writes off the capture thread.</p>
              </div>
            </div>
            <Stride />
          </div>
          {selectedWork.filter(project => project.slug !== "blackbox").map(project => (
            <Link key={project.slug} className={styles.row} prefetch={false} href={`/projects/${project.slug}`}>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </section>
        <footer className={styles.bar}>
          <a href="mailto:luke@brevoort.com">luke@brevoort.com</a>
          <Link prefetch={false} href="/explore">Explore <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </footer>
      </main>
      <SpeedInsights />
    </div>
  );
}
