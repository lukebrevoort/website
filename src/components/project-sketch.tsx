type SketchProps = { slug: "dispatch" | "sga-finance" | "foundry" | "blackbox" | "folio" };

export default function ProjectSketch({ slug }: SketchProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 440 90"
      width="100%"
      height="100%"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      {slug === "foundry" ? (
        <Foundry />
      ) : slug === "blackbox" ? (
        <Blackbox />
      ) : slug === "folio" ? (
        <Folio />
      ) : slug === "dispatch" ? (
        <>
          <path d="M48 34 Q72 36 88 65 L391 39" />
          {[[32, 33], [101, 64], [406, 38]].map(([x, y], index) => (
            <g key={x} transform={`translate(${x},${y})`}>
              <rect x="-16" y="-16" width="32" height="32" rx="5" fill="#fff8e7" />
              <text textAnchor="middle" y="6" fontSize="18" fill="currentColor" stroke="none">
                {index + 1}
              </text>
            </g>
          ))}
        </>
      ) : (
        <>
          <path fill="#d8a62e" d="M15 12h133v14H15z" />
          <path d="M15 12h133v66H15zM15 26h133M15 39h133M15 52h133M15 65h133M48 12v66M81 12v66M114 12v66" />
          <path d="M163 45q79 -6 158 0l-10 -7m10 7 -11 6" />
          <path fill="#d8a62e" stroke="none" d="M350 77V47h16v30M373 77V14h16v63M396 77V29h16v48" />
          <path d="M339 77h85" />
        </>
      )}
    </svg>
  );
}

function Foundry() {
  return (
    <g strokeWidth="2" strokeLinecap="round">
      <g transform="rotate(-3 48 45)">
        <rect x="17" y="21" width="63" height="49" rx="7" fill="#fff8e7" />
        <path d="M17 34h63M25 28h1m6 0h1m6 0h1" />
        <path d="m32 43 10 8-10 8m17 0h14" strokeWidth="3" />
      </g>
      <path d="M81 45h50m-39 0c17 0 11-28 31-28h8M92 45c17 0 11 28 31 28h8" />
      {[17, 45, 73].map((y, index) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <rect x="131" y="-10" width="180" height="20" rx="5" fill="#fff8e7" />
          <path d="m141 -4 5 4-5 4" />
          <path
            d={["M157 0h36m10 0h12m10 0h56", "M157 0h18m10 0h49m10 0h19", "M157 0h52m10 0h14m10 0h49"][index]}
            strokeWidth="4"
          />
          <path d="M322 0h49" strokeDasharray="4 6" />
          <circle cx="390" cy="0" r="11" fill="#d8a62e" />
          <path d="m384 0 4 4 8-9" strokeWidth="2.6" />
        </g>
      ))}
    </g>
  );
}

function Blackbox() {
  return (
    <g strokeWidth="2" strokeLinecap="round">
      <rect x="15" y="11" width="315" height="68" rx="7" fill="#fff8e7" />
      <circle cx="36" cy="30" r="7" fill="#d8a62e" />
      <path d="M29 52h14m-14 6h14m-14 6h14M56 12v66" />
      <path d="M70 45h242" opacity=".35" strokeDasharray="2 6" />
      <path
        d="M69 45h21l7-9 9 20 11-34 9 44 9-28 8 7h27l8-6 7 9 10-16 11 34 12-45 12 40 11-23 8 7h21l8-9 7 15 6-6h24"
        strokeWidth="2.8"
      />
      <path d="M218 12v66" strokeWidth="3" stroke="#bb531f" />
      <path d="M208 6h20v9l-10 9-10-9Z" fill="#d8a62e" />
      <path d="M364 29a29 29 0 1 1-3 27M364 14v15h15" strokeWidth="3" />
      <path d="M380 32v27l22-14Z" fill="#d8a62e" />
    </g>
  );
}

function Folio() {
  return (
    <g strokeWidth="2" strokeLinecap="round">
      <g transform="rotate(-1 150 45)">
        <rect x="21" y="7" width="262" height="76" rx="10" fill="#fff8e7" />
        <path d="M35 21h233M35 45h233M35 69h233" opacity=".2" />
        <path d="M110 13h83" strokeWidth="3" />
        <path
          d="M42 42q15-26 12-7t12-5q-8 19 9 6t6 2q2 6 15-4t5 2q-4 9 18-3m9 2q7-7 4 3t19-5
             M42 62q18-23 13-5t15-3q-2 13 15 2t6 1q-1 7 26-4m9 3q16-9 10 1t23-3"
          strokeWidth="2.6"
        />
        <path d="m187 43 55-16-16 33-14-11-9 9-1-11Z" fill="#d8a62e" />
        <path d="M202 47 242 27 212 49" />
        <path
          d="M185 65c-34-15-6-48 38-45 55 3 44 52-10 50-24 0-51-12-38-23"
          strokeDasharray="5 5"
        />
      </g>
      <g transform="translate(300 75) rotate(-25)">
        <path d="M0 0 19-7h105a7 7 0 0 1 0 14H19Z" fill="#fff8e7" />
        <path d="M0 0 19-7V7Z" fill="#d8a62e" />
        <path d="M113-7V7m-7-14V7" />
      </g>
    </g>
  );
}
