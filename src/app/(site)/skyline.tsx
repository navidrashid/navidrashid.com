// The hero's skyline. A soft, generated row of buildings runs along the back
// (deterministic, so server and client agree). In front, Toronto and Dubai are
// separate drawings, so each can be pinned to its side, clear of the portrait.

const W = 1600;
const H = 520;

function random(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Block = { x: number; w: number; h: number };

function blocks(seed: number, min: number, max: number) {
  const rand = random(seed);
  const out: Block[] = [];
  let x = -10;
  while (x < W + 10) {
    const w = 26 + rand() * 46;
    const tall = rand() > 0.86;
    out.push({ x, w, h: min + rand() * (max - min) * (tall ? 1.55 : 1) });
    x += w + rand() * 6;
  }
  return out;
}

export function Skyline({
  layer,
  className,
}: {
  layer: "far" | "near";
  className?: string;
}) {
  const seed = layer === "far" ? 147 : 47;
  const list = layer === "far" ? blocks(seed, 70, 170) : blocks(seed, 90, 250);

  const rand = random(seed + 7);
  const lights =
    layer === "near"
      ? list.flatMap((block) =>
          block.h < 130
            ? []
            : Array.from({ length: 5 }, () => ({
                x: block.x + 4 + rand() * (block.w - 10),
                y: H - block.h + 10 + rand() * (block.h - 24),
              })),
        )
      : [];

  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
      focusable="false"
    >
      <g className={layer}>
        {list.map((block, index) => (
          <rect key={index} x={block.x} y={H - block.h} width={block.w} height={block.h} />
        ))}
      </g>
      {lights.map((light, index) => (
        <rect key={index} className="light" x={light.x} y={light.y} width={2.4} height={3.2} />
      ))}
    </svg>
  );
}

/** Toronto, where it started. Drawn by hand and pinned to the left, clear of the portrait. */
export function Toronto({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 620 520" preserveAspectRatio="xMinYMax meet" aria-hidden focusable="false">
      <g className="back">
        <path d="M0 520V392h44v-26h38v154ZM236 520V330h52v190ZM296 520V300l20-16h24v236ZM398 520V352h58v168ZM512 520V376h66v144Z" />
      </g>
      <g className="front">
        {/* The bank towers */}
        <path d="M300 520V268h8v-34h3v34h31v252ZM352 520V318h46v202ZM408 520V290l10-12v-16h26v16l10 12v230ZM466 520V344h40v176ZM8 520V430h54v90ZM514 520V404h50v116ZM572 520V440h48v80Z" />
        {/* The dome */}
        <path d="M188 520v-32c0-26 26-44 58-44s58 18 58 44v32Z" />
        {/* CN Tower: shaft, main pod, upper pod, mast */}
        <path d="M120 520l9-166h-9l-11-9v-9l9-7h13l3-64h-4l-3-5v-7l4-4h4l2-96h2l2 96h4l4 4v7l-3 5h-4l3 64h13l9 7v9l-11 9h-9l9 166Z" />
      </g>
      <g className="lights">
        {[
          [312, 300], [326, 330], [314, 372], [330, 410], [364, 342], [382, 380], [366, 430], [420, 312], [436, 352], [422, 404], [478, 372], [492, 420], [22, 452], [42, 476], [528, 430], [546, 462], [586, 470],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={3} height={4} />
        ))}
      </g>
    </svg>
  );
}

/** Towers that aren't built yet, in the red they have on the Keybox map. The first three are up when the page opens; the rest rise on scroll. */
const FUTURE = [
  "M430 520V250l17-28l17 28v270Z",
  "M262 520V330l10-12h20l10 12v190Z",
  "M344 520V296c0-22 8-36 17-42c9 6 17 20 17 42v224Z",
  "M206 520V282h13v-20h20v20h13v238Z",
  "M150 520V344l38-22v198Z",
  "M388 520V372l9-9h20l9 9v148Z",
  "M100 520V300l14-16h16l12 16v220Z",
  "M562 520V306l14-14h22l14 14v214Z",
  "M44 520V384c16-10 30-10 46 0v136Z",
];

/** Dubai, as it stands and as it's about to. Pinned to the right, clear of the portrait. */
export function Dubai({ className }: { className?: string }) {
  const cx = 512;
  const tiers: [number, number][] = [
    [30, 520],
    [30, 330],
    [23, 330],
    [23, 230],
    [17, 230],
    [17, 150],
    [12, 150],
    [12, 90],
    [7, 90],
    [7, 50],
    [3, 50],
    [1.4, 8],
  ];
  const left = tiers.map(([half, y]) => `${cx - half},${y}`);
  const right = [...tiers].reverse().map(([half, y]) => `${cx + half},${y}`);

  return (
    <svg className={className} viewBox="0 0 620 520" preserveAspectRatio="xMaxYMax meet" aria-hidden focusable="false">
      <defs>
        {/* Lit from one side with faint floor lines, so the red towers read as models, like on the Keybox map. */}
        <linearGradient id="hero-red" x1="0" x2="1">
          <stop offset="0" stopColor="#f0383a" />
          <stop offset="0.46" stopColor="#d4181d" />
          <stop offset="0.47" stopColor="#b31217" />
          <stop offset="1" stopColor="#a30f14" />
        </linearGradient>
        <pattern id="hero-floors" width="8" height="6" patternUnits="userSpaceOnUse">
          <rect width="8" height="0.9" fill="#5c0508" opacity="0.38" />
        </pattern>
      </defs>
      <g className="back">
        <path d="M0 520V414h50v106ZM112 520V366h44v154ZM224 520V346h46v174ZM372 520V330h48v190ZM560 520V360h60v160Z" />
      </g>
      {FUTURE.map((shape, order) => (
        <g key={shape} className="future" style={{ "--n": order } as React.CSSProperties}>
          <path d={shape} fill="url(#hero-red)" />
          <path d={shape} fill="url(#hero-floors)" />
        </g>
      ))}
      <g className="front">
        {/* Burj Al Arab: the sail and its mast */}
        <path d="M188 520V372h2V340h2.5v32c36 30 52 84 54 148Z" />
        {/* Museum of the Future: a leaning ring on its mound */}
        <path
          fillRule="evenodd"
          d="M262 520c8-14 20-22 34-26c-18-10-30-27-30-46c0-33 30-58 66-58s62 22 62 53c0 21-12 39-30 50c14 4 26 13 34 27ZM330 484c24 0 42-15 42-36s-20-36-44-36s-40 14-40 33s18 39 42 39Z"
        />
        {/* Emirates Towers */}
        <path d="M398 520V352l26-40v208ZM440 520V384l24-34v170Z" />
        <path d={`M${left.join(" L")} L${right.join(" L")} Z`} />
        <path d="M552 520V430h36v90ZM594 520V462h26v58Z" />
      </g>
      <g className="lights">
        {[
          [500, 360], [518, 396], [506, 440], [522, 300], [508, 262], [516, 190], [410, 384], [414, 430], [452, 410], [448, 452], [202, 430], [214, 470], [566, 458], [576, 484],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={3} height={4} />
        ))}
      </g>
    </svg>
  );
}
