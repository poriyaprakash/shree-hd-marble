// A decorative relief print, independent of private showroom media.
const ridges = [
  ["#d6c8ab", 335, 34, 0.08, 1],
  ["#b6b298", 420, 54, -0.14, 5],
  ["#989e87", 475, 50, 0.18, 9],
  ["#737f6b", 615, 79, -0.28, 12],
  ["#505f50", 705, 77, 0.32, 20],
  ["#32483f", 818, 50, -0.23, 24],
  ["#223730", 955, 72, 0.32, 28],
] as const;

function ridgePath(index: number, depth: number) {
  const [, height, amplitude, slope, seed] = ridges[index];
  const points = [];
  for (let x = -5; x <= 810; x += 5) {
    const t = x / 86 + seed + depth / 620;
    const contour =
      Math.sin(t) +
      Math.cos(2.2 * t) / 3 +
      Math.sin(5 * t) / 6 +
      Math.cos(13 * t) / 12 +
      Math.sin(t * 35) / 26;
    const y = height + depth + (x - 400) * slope + amplitude * contour;
    points.push(x + "," + y.toFixed(1));
  }
  return "M" + points.join(" ");
}

export function Landscape() {
  return (
    <div className="print" aria-hidden>
      <svg
        viewBox="0 0 800 1000"
        preserveAspectRatio="xMidYMid slice"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="paper" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".64"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <pattern
            id="hatch"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(18)"
          >
            <path d="M0 0V4" stroke="#fff7dd" strokeWidth="1.25" />
          </pattern>
        </defs>
        <path fill="#e9dfc9" d="M0 0H800V1000H0Z" />
        <circle cx="505" cy="287" r="119" fill="#b6774c" />
        <circle cx="505" cy="287" r="119" fill="url(#hatch)" opacity=".26" />
        {ridges.map(([color], i) => (
          <g key={color}>
            <path id={"ridge" + i} d={ridgePath(i, 0)} fill="none" />
            <path fill={color} d={ridgePath(i, 0) + " L810 1250H-5Z"} />
            {Array.from({ length: 33 }, (_, n) => (
              <use
                key={n}
                href={"#ridge" + i}
                transform={`translate(${-n * 0.15} ${2 + n * 3.8 + n * n * 0.12})`}
                fill="none"
                stroke="#f2ecd7"
                strokeWidth={n % 7 === 0 ? 1.3 : 0.65}
                opacity={0.58 - n * 0.012}
              />
            ))}
          </g>
        ))}
        <path d="M0 0H800V1000H0Z" filter="url(#paper)" opacity=".24" />
      </svg>
    </div>
  );
}
