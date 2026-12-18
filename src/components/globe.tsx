const contours = Array.from({ length: 37 }, (_, i) => {
  const y = -180 + i * 10;
  const width = Math.sqrt(188 * 188 - y * y);
  const points = Array.from({ length: 101 }, (_, j) => {
    const x = -width + (2 * width * j) / 100;
    const depth = Math.sqrt(Math.max(0, 188 * 188 - x * x - y * y)) / 188;
    const wave =
      Math.sin(x / 44 + i / 4) * 13 * depth +
      Math.cos(x / 72 - i / 5) * 9 * depth;
    return (250 + x).toFixed(2) + "," + (250 + y * 0.98 + wave).toFixed(2);
  });
  return points.join(" ");
});
const meridians = Array.from({ length: 17 }, (_, i) => {
  const longitude = -Math.PI / 2 + (i / 16) * Math.PI;
  return Array.from({ length: 101 }, (_, j) => {
    const latitude = -Math.PI / 2 + (j / 100) * Math.PI;
    return (
      (250 + 188 * Math.cos(latitude) * Math.sin(longitude)).toFixed(2) +
      "," +
      (250 + 185 * Math.sin(latitude)).toFixed(2)
    );
  }).join(" ");
});
export function DataGlobe() {
  return (
    <div className="globe-scene" aria-hidden="true">
      <div className="globe-halo" />
      <svg className="globe-svg" viewBox="0 0 500 500" fill="none">
        <defs>
          <radialGradient id="sphere-fill" cx="0.32" cy="0.25" r="0.8">
            <stop stopColor="#44694c" />
            <stop offset="0.56" stopColor="#183e30" />
            <stop offset="1" stopColor="#0d241e" />
          </radialGradient>
          <radialGradient id="sphere-glow" cx="0.35" cy="0.2" r="0.85">
            <stop stopColor="#c2d9a8" stopOpacity=".7" />
            <stop offset="1" stopColor="#7a967b" stopOpacity=".1" />
          </radialGradient>
          <clipPath id="sphere-clip">
            <circle cx="250" cy="250" r="188" />
          </clipPath>
        </defs>
        <g className="globe-orbits" stroke="#788678" strokeWidth=".7">
          <ellipse
            cx="250"
            cy="250"
            rx="243"
            ry="94"
            transform="rotate(-32 250 250)"
            strokeDasharray="3 6"
          />
          <ellipse cx="250" cy="250" rx="226" ry="229" strokeOpacity=".23" />
          <path d="M250 5v18M250 477v18M5 250h18M477 250h18" />
        </g>
        <g transform="rotate(-24 250 250)">
          <circle cx="250" cy="250" r="188" fill="url(#sphere-fill)" />
          <g
            clipPath="url(#sphere-clip)"
            stroke="url(#sphere-glow)"
            strokeWidth=".85"
          >
            {contours.map((points, i) => (
              <polyline key={i} points={points} />
            ))}
            {meridians.map((points, i) => (
              <polyline key={i} points={points} strokeOpacity=".43" />
            ))}
          </g>
          <circle
            cx="250"
            cy="250"
            r="188"
            stroke="#8da580"
            strokeOpacity=".4"
          />
        </g>
        <g className="globe-node node-one">
          <circle cx="131" cy="129" r="14" fill="#d7e8b9" fillOpacity=".16" />
          <circle cx="131" cy="129" r="5" fill="#d7e8b9" />
          <path d="M131 129 65 83H16" stroke="#85927c" strokeWidth=".8" />
          <circle cx="16" cy="83" r="2" fill="#315541" />
        </g>
        <g className="globe-node node-two">
          <circle cx="366" cy="307" r="13" fill="#d7e8b9" fillOpacity=".14" />
          <circle cx="366" cy="307" r="4" fill="#d7e8b9" />
          <path d="m366 307 65 42h53" stroke="#85927c" strokeWidth=".8" />
          <circle cx="484" cy="349" r="2" fill="#315541" />
        </g>
        <circle className="orbit-dot" cx="438" cy="96" r="4" fill="#b49a6c" />
        <circle cx="60" cy="374" r="3" fill="#b49a6c" />
      </svg>
      <span className="globe-coordinate coordinate-top">
        38.5767° N / 92.1735° W
      </span>
      <span className="globe-coordinate coordinate-bottom">
        FINDING THE SIGNAL IN THE COMPLEXITY
      </span>
      <div className="globe-note">
        <span className="status-dot" />
        <div>
          <span className="eyebrow">THE INTERSECTION OF</span>
          <p>Data. People. Possibility.</p>
        </div>
      </div>
      <div className="globe-index">
        <span>FIG. 01</span>
        <span>CONNECTED THINKING</span>
      </div>
    </div>
  );
}
