import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Guilloché lines: two coupled oscillations around an engraved oval.
function engraving(i) {
  return (
    Array.from({ length: 481 }, (_, k) => {
      const t = (k * Math.PI) / 240,
        r =
          98 +
          i * 1.8 +
          9 * Math.cos(22 * t + i * 0.18) +
          4 * Math.sin(11 * t - i * 0.12);
      return `${k ? "L" : "M"}${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
    }).join(" ") + "Z"
  );
}
const rings = Array.from({ length: 22 }, (_, i) => (
  <path key={i} d={engraving(i)} />
));
function ReserveNote() {
  return (
    <svg className="reserve-print" viewBox="0 0 680 320" role="presentation">
      <defs>
        <linearGradient id="stock" x2="1" y2=".65">
          <stop stopColor="#183b31" />
          <stop offset=".42" stopColor="#44715c" />
          <stop offset=".66" stopColor="#203f32" />
          <stop offset="1" stopColor="#10291f" />
        </linearGradient>
        <linearGradient id="foil" x2=".8" y2="1">
          <stop stopColor="#e6d890" />
          <stop offset=".25" stopColor="#a58850" />
          <stop offset=".46" stopColor="#fff4ba" />
          <stop offset=".7" stopColor="#bfa469" />
          <stop offset="1" stopColor="#f5dda0" />
        </linearGradient>
        <pattern id="hatch" patternUnits="userSpaceOnUse" width="5" height="5">
          <path
            d="M-1 1l2-2M0 5l5-5m-1 6 2-2"
            stroke="#b8d9af"
            strokeOpacity=".16"
            strokeWidth=".6"
          />
        </pattern>
      </defs>
      <rect width="680" height="320" rx="8" fill="url(#stock)" />
      <rect width="680" height="320" rx="8" fill="url(#hatch)" />
      {[9, 14, 19].map((n, i) => (
        <rect
          key={n}
          x={n}
          y={n}
          width={680 - 2 * n}
          height={320 - 2 * n}
          rx="3"
          fill="none"
          stroke="url(#foil)"
          strokeWidth={i === 1 ? 1.4 : 0.6}
        />
      ))}
      <g
        fill="none"
        stroke="url(#foil)"
        strokeWidth=".67"
        transform="translate(495 159)"
      >
        {rings}
      </g>
      <g transform="translate(495 159)">
        <circle r="78" fill="#254837" stroke="url(#foil)" strokeWidth="2" />
        <circle
          r="72"
          fill="url(#hatch)"
          stroke="#baa36d"
          strokeDasharray="1 3"
        />
        <text
          y="38"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="112"
          fill="url(#foil)"
        >
          ₹
        </text>
      </g>
      <g fill="#eee9c9">
        <g fontFamily="monospace" fontSize="10" letterSpacing="2">
          <text x="39" y="49">
            FL / PRIVATE ISSUE
          </text>
          <text x="39" y="265">
            SERIES 01 • SPECIMEN
          </text>
          <text x="39" y="283">
            IN 024500 / FL
          </text>
        </g>
        <g fontFamily="Georgia,serif" fontSize="48">
          <text x="35" y="143">
            Independent
          </text>
          <text x="35" y="193" fontStyle="italic" fill="url(#foil)">
            Reserve Note
          </text>
        </g>
        <path d="M39 216h210" stroke="#d4bf84" strokeWidth=".7" />
      </g>
    </svg>
  );
}

function SettlementSlip({ progress, kind, value, still }) {
  const direction = kind === "Take-home" ? 1 : -1;
  const spread = useTransform(
    progress,
    [0.62, 0.87, 1],
    [0, direction * 52, direction * 61],
  );
  const x = useTransform(
    progress,
    [0.62, 0.9],
    [direction * -42, direction * 15],
  );
  const tilt = useTransform(progress, [0.62, 0.92], [0, direction * 5]);
  return (
    <motion.div
      className={"settlement-slip " + (direction === 1 ? "earned" : "reserve")}
      style={{
        y: still ? 0 : spread,
        x: still ? 0 : x,
        rotate: still ? 0 : tilt,
      }}
    >
      <small>{kind}</small>
      <b>{value}</b>
    </motion.div>
  );
}

export default function MoneyScene({ still, story }) {
  const { scrollYProgress: p } = useScroll({
    target: story,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: page } = useScroll();
  const beats = [0, 0.13, 0.45, 0.56, 0.88, 1];
  const x = useTransform(p, beats, [0, -3, -43, -43, -1, 0]);
  const scale = useTransform(p, beats, [1.17, 1.03, 0.8, 0.8, 0.73, 0.74]);
  const roll = useTransform(p, beats, [-17, -9, 7, 9, -5, -6]);
  const yaw = useTransform(p, beats, [-23, -12, 18, 15, -8, -9]);
  const lift = useTransform(p, beats, [0, -12, 10, 10, -15, -18]);
  const invoiceX = useTransform(
    p,
    [0.14, 0.38, 0.59, 0.76],
    ["75%", "0%", "0%", "-45%"],
  );
  const invoiceY = useTransform(
    p,
    [0.14, 0.39, 0.58, 0.78],
    ["85%", "0%", "0%", "-90%"],
  );
  const invoiceAlpha = useTransform(p, [0.14, 0.33, 0.58, 0.74], [0, 1, 1, 0]);
  const splitAlpha = useTransform(p, [0.61, 0.8], [0, 1]);
  const stageAlpha = useTransform(page, [0, 0.66, 0.85, 1], [1, 1, 0.44, 0.3]);
  // The CSS custom property sets a shorter horizontal camera track on phones.
  const track = useTransform(x, (v) => `calc(var(--track-unit) * ${v})`);
  return (
    <div className="flow-stage bank-film" aria-hidden="true">
      <div className="film-light" />
      <motion.div
        className="film-exposure"
        style={{ opacity: still ? 1 : stageAlpha }}
      >
        <motion.div
          className="camera-rig"
          style={{ x: still ? 0 : track, y: still ? 0 : lift }}
        >
          <motion.div
            className="hero-prop"
            style={{
              scale: still ? 0.9 : scale,
              rotate: still ? -12 : roll,
              rotateY: still ? 0 : yaw,
              transformPerspective: 1100,
            }}
          >
            <ReserveNote />
          </motion.div>
          <motion.div
            className="invoice-prop"
            style={{
              x: invoiceX,
              y: invoiceY,
              opacity: still ? 0 : invoiceAlpha,
            }}
          >
            <small>FREELANCELEDGER / INVOICE</small>
            <strong>№ 042</strong>
            <hr />
            <span>Design services</span>
            <b>₹24,500</b>
            <em>ISSUED IN INR</em>
          </motion.div>
          <motion.div
            className="settlement"
            style={{ opacity: still ? 0 : splitAlpha }}
          >
            <SettlementSlip
              progress={p}
              still={still}
              kind="Tax reserve"
              value="₹4,900"
            />
            <SettlementSlip
              progress={p}
              still={still}
              kind="Take-home"
              value="₹19,600"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
