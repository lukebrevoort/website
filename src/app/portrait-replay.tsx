"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./side-b.module.css";

// Keep both figures readable before hydration and when scripts are disabled.
const subscribe = () => () => {};
function useInteractive() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

const photos = [
  { file: "greenSweater.jpg", alt: "Luke outside in a green sweater", note: "hey, I’m Luke", caption: "Portrait" },
  { file: "Skiing.jpg", alt: "Skiers on a snowy slope", note: "back outside", caption: "On the slopes" },
  { file: "NYC.jpg", alt: "Manhattan beyond a playing field across the Hudson", note: "my other view", caption: "Across the Hudson" },
];

export function Portrait() {
  const ready = useInteractive();
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const photo = photos[index];
  function advance(offset: number) {
    setFailed(false);
    setIndex(current => (current + offset + photos.length) % photos.length);
  }
  return (
    <figure className={styles.portrait}>
      <div className={styles.photo}>
        {failed ? <p>{photo.alt} · Photo unavailable</p> :
          <Image key={photo.file} fill src={`/images/${photo.file}`} alt={photo.alt}
            sizes="(max-width: 760px) 92vw, (max-width: 1260px) 41vw, 505px"
            onError={() => setFailed(true)} preload={index === 0} />}
        <span aria-hidden="true">{photo.note}</span>
      </div>
      <figcaption className={styles.bar}>
        <span className={styles.label} aria-live="polite" aria-atomic="true">
          {ready && `0${index + 1} / 0${photos.length} · `}{photo.caption}
        </span>
        {ready && <span>
          <button onClick={() => advance(-1)} aria-label="Previous photo"><ArrowLeft size={19} /></button>
          <button onClick={() => advance(1)} aria-label="Next photo"><ArrowRight size={19} /></button>
        </span>}
      </figcaption>
    </figure>
  );
}

// A two-link leg with a fixed segment length. The foot moves back on the
// ground and lifts on the return stroke. This drawing uses no recorded data.
function leg(front: boolean, far: boolean, phase: number, bob: number) {
  const angle = phase + (front === far ? 0 : Math.PI);
  const x = (front ? 363 : 161) + (far ? 19 : 0);
  const y = 111 + bob - (far ? 4 : 0);
  const u = x - 45 * Math.cos(angle);
  const v = 237 - Math.max(0, Math.sin(angle)) * 33 - (far ? 8 : 0);
  const d = Math.hypot(u - x, v - y);
  const h = Math.sqrt(79 ** 2 - d * d / 4) * (front ? 1 : -1);
  const k = (x + u) / 2 - h * (v - y) / d;
  const l = (y + v) / 2 + h * (u - x) / d;
  return (
    <g stroke={far ? "#6d9282" : "#e5f5e9"}>
      <path d={`M${x} ${y} L${k.toFixed(2)} ${l.toFixed(2)} L${u.toFixed(2)} ${v.toFixed(2)}h12`} strokeWidth="12" />
      {[[x,y,16],[k,l,10],[u,v,6]].map(([cx,cy,r]) => (
        <g key={r} transform={`translate(${cx.toFixed(2)} ${cy.toFixed(2)})`}>
          <circle r={r} strokeWidth="3" fill="#172923" />
          <circle r="4" stroke="none" fill={far ? "#6d9282" : "#c4fa65"} />
        </g>
      ))}
      {front && !far && <path stroke="#c4fa65" d={`M${k.toFixed(2)} ${l.toFixed(2)}L457 147H522`} />}
    </g>
  );
}

export function Stride() {
  const ready = useInteractive();
  const [value, setValue] = useState(18);
  const phase = value * Math.PI / 50;
  const bob = Number((3 * Math.sin(2 * phase)).toFixed(2));
  return (
    <figure className={styles.lab}>
      <figcaption className={styles.label}>Illustrative gait · No recorded data</figcaption>
      <svg viewBox="0 0 540 270" fill="none" strokeLinejoin="round" strokeLinecap="round"
        role="img" aria-label="Four-legged robot with linked hip and knee joints. Diagonal pairs of legs move together.">
        <path d="M16 242H524 M52 46V242 M488 46V242 M38 63H502" stroke="#66867a" strokeDasharray="3 7" />
        <ellipse cx="273" cy="240" rx="177" ry="11" fill="#0d1915" />
        {leg(false,true,phase,bob)}{leg(true,true,phase,bob)}
        <g transform={`translate(0 ${bob})`} stroke="#deefe5" strokeWidth="2">
          <path d="M127 70L158 46H364L399 66V123L366 139H142L116 116Z" fill="#233d33" />
          <path d="M126 70H385L398 82V111L368 127H144L126 110Z" fill="#14221e" />
          <path d="M130 68L157 46H365L397 68Z M168 46L151 68 M236 46L222 68 M322 46L308 68" />
          <path d="M393 80H426L445 92V118H399L393 109Z" fill="#547964" />
          <rect x="419" y="95" width="26" height="16" rx="4" fill="#c4fa65" stroke="none" />
          <path d="M182 43V24 M115 80L94 66H81" strokeWidth="4" />
          <circle cx="182" cy="23" r="4" fill="#c4fa65" />
          <path d="M213 83L204 108 M224 83L215 108 M235 83L226 108 M246 83L237 108" stroke="#a4c2af" strokeWidth="4" />
          <text x="278" y="101" fill="#c4fa65" stroke="none" fontFamily="monospace" fontSize="14">LB—01</text>
        </g>
        {leg(false,false,phase,bob)}{leg(true,false,phase,bob)}
        <path d={`M161 ${111+bob}L94 150H19`} stroke="#c4fa65" />
        <g fill="#c4fa65" fontSize="15" fontFamily="monospace">
          <text x="462" y="140">KNEE</text><text x="20" y="141">HIP</text>
        </g>
      </svg>
      {ready ? <label className={styles.control}>
        Stride
        <input type="range" min="0" max="100" value={value}
          aria-valuetext={`${value}% of stride`} onChange={event => setValue(event.target.valueAsNumber)} />
        <span aria-hidden="true">{value}%</span>
      </label> : <p>Diagonal legs move together in this walking model.</p>}
    </figure>
  );
}
