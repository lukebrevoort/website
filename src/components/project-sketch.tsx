type SketchProps = { slug: "dispatch" | "sga-finance" };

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
      {slug === "dispatch" ? (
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
