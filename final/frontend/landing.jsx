import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useReducedMotion } from "framer-motion";
import {
  Banknote as MoneyIcon,
  ArrowUpRight,
  ArrowRight,
  Play,
  Pause,
  Activity,
  Wallet,
  ReceiptText,
  Landmark,
  TrendingUp,
  Layers,
  Check,
  Sun,
  Moon,
} from "lucide-react";
import MoneyScene from "./MoneyScene";

const signup = "/pages/signup.html";
function Brand() {
  return (
    <a className="brand" href="#top">
      <span className="logo">
        <MoneyIcon size={24} />
      </span>
      Freelance<span>Ledger</span>
    </a>
  );
}
function Header() {
  const [light, setLight] = useState(
    () => localStorage.getItem("freelanceledger_theme") === "light",
  );
  React.useLayoutEffect(() => {
    document.documentElement.dataset.mode = light ? "light" : "dark";
  }, [light]);
  return (
    <header>
      <div className="wrap nav">
        <Brand />
        <nav aria-label="Main navigation">
          <a href="#preview">Overview</a>
          <a href="#features">Features</a>
        </nav>
        <div className="actions">
          <button
            aria-label={light ? "Use dark theme" : "Use light theme"}
            onClick={() => {
              localStorage.setItem(
                "freelanceledger_theme",
                light ? "dark" : "light",
              );
              setLight(!light);
            }}
          >
            {light ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <a href="/pages/login.html">Log in</a>
          <a className="btn primary small" href={signup}>
            Get started <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className="hero">
      <div className="wrap split">
        <div className="intro">
          <div className="badge">
            <i />
            FIELD NOTES <b>/</b> INDIA EDITION Nº 01
          </div>
          <h1>
            Follow the
            <br />
            <em>money.</em>
          </h1>
          <p>
            One financial workspace for Indian freelancers. Track income, send
            invoices, and stay ahead of tax season.
          </p>
          <div className="ctas">
            <a className="btn primary" href={signup}>
              Launch workspace <ArrowUpRight size={17} />
            </a>
            <a className="btn secondary" href="#preview">
              <Play size={14} /> Explore demo
            </a>
          </div>
          <a className="story-link" href="#receivables">
            ↓ &nbsp; SCROLL THE STORY
          </a>
        </div>
      </div>
    </section>
  );
}
function Chapters({ still }) {
  const chapters = [
    [
      "01",
      "RECEIVABLES",
      "Work delivered.",
      "Payment pending?",
      "See which invoices are paid and which clients need a follow-up.",
      "Invoice #042",
      "₹24,500 outstanding",
    ],
    [
      "02",
      "TAX RESERVE",
      "Paid today.",
      "Ready for March.",
      "Set aside a share of each payment so tax season doesn’t catch you short.",
      "Reserve entry",
      "₹4,900 reserve · ₹19,600 take-home",
    ],
  ];
  return (
    <section className="chapters wrap" aria-label="Follow the money">
      {chapters.map(([n, label, title, em, copy, key, value]) => (
        <div
          className="chapter"
          key={n}
          id={n === "01" ? "receivables" : "settlement"}
        >
          <motion.article
            className="chapter-panel"
            initial={false}
            whileInView={still ? {} : { opacity: [0.72, 1], y: [38, 0] }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: still ? 0 : 0.64, ease: "easeOut" }}
          >
            <div className="kicker">
              <i />
              {n} / {label}
            </div>
            <h2>
              {title}
              <br />
              <em>{em}</em>
            </h2>
            <p>{copy}</p>
            <div className="chapter-slip">
              <span>{key}</span>
              <strong>{value}</strong>
            </div>
          </motion.article>
        </div>
      ))}
    </section>
  );
}
const datasets = {
  "6M": {
    months: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    values: [42, 67, 51, 88, 98, 136.5],
    pending: "68,000",
    tax: "48,250",
  },
  "3M": {
    months: ["Oct", "Nov", "Dec"],
    values: [88, 98, 136.5],
    pending: "42,000",
    tax: "32,250",
  },
};
const money = (n) => "₹" + n.toLocaleString("en-IN");
function Chart({ data }) {
  const [active, select] = useState(data.values.length - 1);
  const points = data.values.map((v, i) => [
    4 + (i * 592) / (data.values.length - 1),
    110 - v * 0.68,
  ]);
  const line = points.reduce((s, [x, y], i) => {
    if (!i) return `M${x} ${y}`;
    const [px, py] = points[i - 1],
      mid = (px + x) / 2;
    return `${s} C${mid} ${py},${mid} ${y},${x} ${y}`;
  }, "");
  return (
    <div className="chart">
      <div className="chart-heading">
        <span>Income trajectory</span>
        <b aria-live="polite">
          {data.months[active]} · {money(data.values[active] * 1000)}
        </b>
      </div>
      <svg viewBox="0 0 600 118" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="area" x2="0" y2="1">
            <stop stopColor="var(--accent)" stopOpacity=".32" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[20, 60, 100].map((y) => (
          <path
            key={y}
            d={`M0 ${y}h600`}
            stroke="var(--line)"
            strokeDasharray="3 5"
          />
        ))}
        <path d={`${line}V118H4Z`} fill="url(#area)" />
        <path
          className="trace"
          d={line}
          pathLength="1"
          stroke="var(--accent)"
          strokeWidth="3"
          fill="none"
        />
        <circle
          cx={points[active][0]}
          cy={points[active][1]}
          r="4"
          fill="var(--accent)"
        />
      </svg>
      <div className="months">
        {data.months.map((m, i) => (
          <button
            key={m}
            aria-pressed={i === active}
            onMouseEnter={() => select(i)}
            onClick={() => select(i)}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}
function Preview({ still }) {
  const [range, setRange] = useState("6M");
  const d = datasets[range];
  return (
    <section id="preview" className="statement-section wrap">
      <div className="kicker">
        <i />
        FIELD NOTES / PLATE 03
      </div>
      <div className="folio-heading">
        <h2>
          The cash <em>statement.</em>
        </h2>
        <p>
          A working ledger in miniature. Select a period, then explore its
          monthly income.
        </p>
      </div>
      <motion.div
        className="statement-book"
        initial={false}
        whileInView={still ? {} : { y: [26, 0], rotateX: [4, 0] }}
        viewport={{ once: true, amount: 0.22 }}
        transition={{ duration: 0.65 }}
      >
        <aside className="statement-cover">
          <div className="folio-code">FL / STATEMENT &nbsp; Nº 003</div>
          <div className="cover-seal" aria-hidden="true">
            ₹
          </div>
          <div className="cover-total">
            <small>GROSS INCOME · {range}</small>
            <strong>{money(d.values.reduce((a, b) => a + b, 0) * 1000)}</strong>
          </div>
          <dl>
            {[
              ["Outstanding", d.pending],
              ["Tax reserve", d.tax],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>₹{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
        <div className="statement-leaf">
          <div className="consolebar">
            <span>
              <Activity size={15} /> Income register
            </span>
            <div className="ranges">
              {Object.keys(datasets)
                .reverse()
                .map((r) => (
                  <button
                    aria-pressed={r === range}
                    key={r}
                    onClick={() => setRange(r)}
                  >
                    {r}
                  </button>
                ))}
            </div>
          </div>
          <Chart key={range} data={d} />
          <div className="register-foot">
            <span>FIG. 03 / SAMPLE LEDGER</span>
            <span>INR</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
function Features() {
  const [open, setOpen] = useState(0);
  return (
    <section id="features" className="index-section wrap">
      <div className="index-intro">
        <div className="kicker">
          <i />
          FIELD NOTES / PLATE 04
        </div>
        <h2>
          The working
          <br />
          <em>toolkit.</em>
        </h2>
        <p>Three tools for the work that happens after the work.</p>
      </div>
      <div className="tool-index">
        {[
          [
            ReceiptText,
            "Smart invoices",
            "Create invoices and see which clients still owe you.",
            "Invoice #042",
            "₹24,500 · Outstanding",
          ],
          [
            Layers,
            "Client workspaces",
            "Keep projects, contacts, and billing together for each client.",
            "Client file / Studio North",
            "Brand identity project",
          ],
          [
            TrendingUp,
            "Tax estimates",
            "Set aside money as income arrives and track your tax reserve.",
            "Reserve entry",
            "₹4,900 earmarked",
          ],
        ].map(([Icon, title, desc, sample, value], i) => (
          <article
            key={title}
            className={open === i ? "index-row opened" : "index-row"}
          >
            <h3>
              <button
                id={`tool-${i}`}
                aria-expanded={open === i}
                aria-controls={`tool-detail-${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <small>0{i + 1}</small>
                {title}
                <span aria-hidden="true">{open === i ? "−" : "+"}</span>
              </button>
            </h3>
            <div
              id={`tool-detail-${i}`}
              role="region"
              aria-labelledby={`tool-${i}`}
              hidden={open !== i}
            >
              <p>{desc}</p>
              <div className="example-slip">
                <Icon size={18} />
                <span>{sample}</span>
                <b>{value}</b>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function App() {
  const story = React.useRef(null);
  const reduced = useReducedMotion(),
    [paused, setPaused] = useState(false),
    still = Boolean(reduced || paused);
  return (
    <div id="top">
      <MoneyScene still={still} story={story} />
      <Header />
      <main>
        <div ref={story} className="film-story">
          <Hero />
          <div className="signal">
            <div className="wrap">
              <span>
                <i />
                SYSTEM ONLINE
              </span>
              <span>
                <Check size={13} /> INR NATIVE
              </span>
              <span>
                <Check size={13} /> GST READY
              </span>
              <span>
                <MoneyIcon size={14} /> BUILT FOR INDEPENDENTS
              </span>
            </div>
          </div>
          <Chapters still={still} />
        </div>
        <Preview still={still} />
        <Features />
      </main>
      <footer className="wrap">
        <Brand />
        <a href={signup}>
          Create your workspace <ArrowRight size={15} />
        </a>
      </footer>
      {!reduced && (
        <button
          className="motion-toggle"
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}{" "}
          {paused ? "Resume motion" : "Pause motion"}
        </button>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
