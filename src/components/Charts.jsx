// Owner: Harshpreet - SVG charts

import { useId, useState } from "react";

const WIDTH = 260;
const HEIGHT = 140;
const PADDING = 20;

function toPoints(data, lowest, highest) {
  const max = highest ?? Math.max(...data);
  const min = lowest ?? Math.min(...data);
  const range = max - min || 1;
  const step = (WIDTH - PADDING * 2) / (data.length - 1);

  return data.map((value, i) => {
    const x = PADDING + i * step;
    const y = HEIGHT - PADDING - ((value - min) / range) * (HEIGHT - PADDING * 2);
    return [x, y];
  });
}

function smoothPath(points) {
  return points.reduce((path, [x, y], i) => {
    if (i === 0) return `M ${x},${y}`;
    const [prevX, prevY] = points[i - 1];
    const midX = (prevX + x) / 2;
    return `${path} C ${midX},${prevY} ${midX},${y} ${x},${y}`;
  }, "");
}

function areaPath(points) {
  const first = points[0];
  const last = points[points.length - 1];
  return `${smoothPath(points)} L ${last[0]},${HEIGHT - PADDING} L ${first[0]},${HEIGHT - PADDING} Z`;
}

function cleanId(id) {
  return id.replace(/:/g, "");
}

function Gradient({ id, color, from = 0.45, to = 0 }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style={{ stopColor: color, stopOpacity: from }} />
      <stop offset="100%" style={{ stopColor: color, stopOpacity: to }} />
    </linearGradient>
  );
}

function GridLines() {
  return [0, 1, 2].map((i) => {
    const y = PADDING + ((HEIGHT - PADDING * 2) / 2) * i;
    return <line key={i} x1={PADDING} x2={WIDTH - PADDING} y1={y} y2={y} className="mini-chart__grid" />;
  });
}

function Tooltip({ x, y, text }) {
  const boxWidth = text.length * 4.6 + 12;
  const left = Math.min(Math.max(x - boxWidth / 2, 2), WIDTH - boxWidth - 2);
  const top = Math.max(y - 26, 2);
  return (
    <g pointerEvents="none">
      <rect x={left} y={top} width={boxWidth} height="16" rx="5" className="mini-chart__tip" />
      <text x={left + boxWidth / 2} y={top + 11} textAnchor="middle" className="mini-chart__tip-text">
        {text}
      </text>
    </g>
  );
}

export function LineChart({ data, labels, color = "var(--cyan)" }) {
  const gradientId = cleanId(useId());
  const [hover, setHover] = useState(null);
  const points = toPoints(data);
  const step = (WIDTH - PADDING * 2) / (data.length - 1);

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="mini-chart" onMouseLeave={() => setHover(null)}>
      <defs>
        <Gradient id={gradientId} color={color} />
      </defs>
      <GridLines />
      <path d={areaPath(points)} fill={`url(#${gradientId})`} />
      <path d={smoothPath(points)} pathLength="1" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" className="mini-chart__draw" />
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={hover === i ? 5 : 2.8} fill={color} className="mini-chart__dot" />
      ))}
      {labels.map((label, i) => (
        <text key={label} x={points[i][0]} y={HEIGHT - 4} className="mini-chart__label" textAnchor="middle">
          {label}
        </text>
      ))}
      {points.map(([x], i) => (
        <rect key={i} x={x - step / 2} y="0" width={step} height={HEIGHT} fill="transparent" onMouseEnter={() => setHover(i)} />
      ))}
      {hover !== null && <Tooltip x={points[hover][0]} y={points[hover][1]} text={`${labels[hover]}: ${data[hover]}`} />}
    </svg>
  );
}

export function BarChart({ data, labels, color = "var(--amber)" }) {
  const gradientId = cleanId(useId());
  const [hover, setHover] = useState(null);
  const max = Math.max(...data);
  const slot = (WIDTH - PADDING * 2) / data.length;
  const barWidth = slot - 8;

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="mini-chart" onMouseLeave={() => setHover(null)}>
      <defs>
        <Gradient id={gradientId} color={color} from={1} to={0.35} />
      </defs>
      <GridLines />
      {data.map((value, i) => {
        const barHeight = (value / max) * (HEIGHT - PADDING * 2);
        const x = PADDING + i * slot + 4;
        const y = HEIGHT - PADDING - barHeight;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={barWidth}
            height={barHeight}
            rx="4"
            fill={`url(#${gradientId})`}
            opacity={hover === null || hover === i ? 1 : 0.45}
            onMouseEnter={() => setHover(i)}
            className="mini-chart__bar"
          />
        );
      })}
      {labels.map((label, i) => (
        <text key={label} x={PADDING + i * slot + 4 + barWidth / 2} y={HEIGHT - 4} className="mini-chart__label" textAnchor="middle">
          {label}
        </text>
      ))}
      {hover !== null && (
        <Tooltip
          x={PADDING + hover * slot + 4 + barWidth / 2}
          y={HEIGHT - PADDING - (data[hover] / max) * (HEIGHT - PADDING * 2)}
          text={`${labels[hover]}: ${data[hover]}`}
        />
      )}
    </svg>
  );
}

export function DonutChart({ segments }) {
  const [hover, setHover] = useState(null);
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const radius = 50;
  const cx = 65;
  const cy = 65;
  let startAngle = -90;

  const arcs = segments.map((segment) => {
    const angle = (segment.value / total) * 359.9;
    const endAngle = startAngle + angle;

    const start = polarToCartesian(cx, cy, radius, endAngle);
    const end = polarToCartesian(cx, cy, radius, startAngle);
    const largeArcFlag = angle > 180 ? 1 : 0;

    const path = `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
    startAngle = endAngle;

    return { path, color: segment.color };
  });

  const active = hover !== null ? segments[hover] : null;

  return (
    <div className="donut-wrapper">
      <svg viewBox="0 0 130 130" className="mini-chart mini-chart--donut" onMouseLeave={() => setHover(null)}>
        {arcs.map((arc, i) => (
          <path
            key={i}
            d={arc.path}
            stroke={arc.color}
            strokeWidth={hover === i ? 24 : 18}
            fill="none"
            className="mini-chart__arc"
            onMouseEnter={() => setHover(i)}
          />
        ))}
        <text x={cx} y={cy + 2} textAnchor="middle" className="mini-chart__center">
          {active ? active.value : total}
        </text>
        <text x={cx} y={cy + 15} textAnchor="middle" className="mini-chart__label">
          {active ? active.label : "total"}
        </text>
      </svg>
      <div className="donut-legend">
        {segments.map((s) => (
          <span key={s.label} className="donut-legend__item">
            <i style={{ background: s.color }} /> {s.label}
            <b>{Math.round((s.value / total) * 100)}%</b>
          </span>
        ))}
      </div>
    </div>
  );
}

function polarToCartesian(cx, cy, r, angleDeg) {
  const angleRad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}

export function StackedAreaChart({ seriesA, seriesB, labels, colorA = "var(--cyan)", colorB = "var(--accent)" }) {
  const idA = cleanId(useId());
  const idB = cleanId(useId());
  const [hover, setHover] = useState(null);
  const low = Math.min(...seriesA, ...seriesB);
  const high = Math.max(...seriesA, ...seriesB);
  const pointsA = toPoints(seriesA, low, high);
  const pointsB = toPoints(seriesB, low, high);
  const step = (WIDTH - PADDING * 2) / (seriesA.length - 1);

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="mini-chart" onMouseLeave={() => setHover(null)}>
      <defs>
        <Gradient id={idA} color={colorA} from={0.55} to={0.05} />
        <Gradient id={idB} color={colorB} from={0.55} to={0.05} />
      </defs>
      <GridLines />
      <path d={areaPath(pointsB)} fill={`url(#${idB})`} />
      <path d={smoothPath(pointsB)} fill="none" stroke={colorB} strokeWidth="2" strokeLinecap="round" />
      <path d={areaPath(pointsA)} fill={`url(#${idA})`} />
      <path d={smoothPath(pointsA)} fill="none" stroke={colorA} strokeWidth="2" strokeLinecap="round" />
      {labels.map((label, i) => (
        <text key={label} x={pointsA[i][0]} y={HEIGHT - 4} className="mini-chart__label" textAnchor="middle">
          {label}
        </text>
      ))}
      {pointsA.map(([x], i) => (
        <rect key={i} x={x - step / 2} y="0" width={step} height={HEIGHT} fill="transparent" onMouseEnter={() => setHover(i)} />
      ))}
      {hover !== null && (
        <>
          <line x1={pointsA[hover][0]} x2={pointsA[hover][0]} y1={PADDING} y2={HEIGHT - PADDING} className="mini-chart__guide" />
          <Tooltip x={pointsA[hover][0]} y={pointsA[hover][1]} text={`In ${seriesA[hover]} / Out ${seriesB[hover]}`} />
        </>
      )}
    </svg>
  );
}

export function Sparkline({ data, color = "var(--accent)" }) {
  const gradientId = cleanId(useId());
  const w = 100;
  const h = 32;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => [(i / (data.length - 1)) * w, h - 3 - ((v - min) / range) * (h - 8)]);
  const line = smoothPath(points);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="sparkline" preserveAspectRatio="none">
      <defs>
        <Gradient id={gradientId} color={color} from={0.35} to={0} />
      </defs>
      <path d={`${line} L ${w},${h} L 0,${h} Z`} fill={`url(#${gradientId})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function ProgressRing({ value, color = "var(--accent)", label }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(Math.max(value, 0), 100) / 100);

  return (
    <div className="ring">
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} className="ring__track" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          className="ring__bar"
          stroke={color}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 50 50)"
        />
      </svg>
      <div className="ring__text">
        <b>{value}%</b>
        <span>{label}</span>
      </div>
    </div>
  );
}

export function Heatmap({ data, rowLabels, colLabels }) {
  const max = Math.max(...data.flat());

  return (
    <div className="heatmap">
      <div className="heatmap__cols" style={{ gridTemplateColumns: `34px repeat(${colLabels.length}, 1fr)` }}>
        <span></span>
        {colLabels.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
      {data.map((row, r) => (
        <div className="heatmap__row" key={rowLabels[r]} style={{ gridTemplateColumns: `34px repeat(${colLabels.length}, 1fr)` }}>
          <span className="heatmap__label">{rowLabels[r]}</span>
          {row.map((value, c) => (
            <i
              key={c}
              className="heatmap__cell"
              style={{ opacity: 0.12 + (value / max) * 0.88 }}
              title={`${rowLabels[r]} ${colLabels[c]}:00 - ${value} actions`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export function BarList({ items }) {
  const max = Math.max(...items.map((i) => i.value), 1);

  return (
    <ul className="barlist">
      {items.map((item) => (
        <li key={item.label}>
          <span className="barlist__label">{item.label}</span>
          <span className="barlist__track">
            <i style={{ width: `${(item.value / max) * 100}%`, background: item.color }} />
          </span>
          <b>{item.value}</b>
        </li>
      ))}
    </ul>
  );
}
