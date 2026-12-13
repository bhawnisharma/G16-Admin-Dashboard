// Owner: Harshpreet - home page

import { useContext, useEffect, useRef, useState } from "react";
import { AppContext } from "../context/AppContext.jsx";
import { Link } from "react-router-dom";
import { signupsLast7Days } from "../data/mockUsers.js";
import { useStore } from "../store/useStore.js";
import Icon from "../components/Icons.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function Card(props) {
  return (
    <div className="home-card spot">
      <span className="home-card__icon">
        <Icon name={props.icon} size={22} />
      </span>
      <h3>{props.title}</h3>
      <p>{props.text}</p>
    </div>
  );
}

function Counter(props) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const step = Math.ceil(props.end / 50) || 1;
    const timer = setInterval(() => {
      setValue((old) => {
        if (old + step >= props.end) {
          clearInterval(timer);
          return props.end;
        }
        return old + step;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [props.end]);

  return (
    <div className="home-counter">
      <h3>{value}</h3>
      <p>{props.label}</p>
    </div>
  );
}

const features = [
  { icon: "overview", title: "KPI cards and charts", text: "Counting numbers, sparklines and four hand-drawn SVG charts with hover tooltips." },
  { icon: "users", title: "A real data grid", text: "Debounced search, column filters, sorting, pagination, selection and CSV export." },
  { icon: "edit", title: "CRUD with undo", text: "Validated forms, toast feedback and a five second Undo after every delete." },
  { icon: "events", title: "Campus events", text: "Tabs, seat meters and a modal form to create, edit and register for events." },
  { icon: "approvals", title: "Approval desk", text: "Approve or reject requests and watch the counts and charts update instantly." },
  { icon: "directory", title: "Fetch API directory", text: "Loading, success, error and retry states using async / await and a custom hook." },
  { icon: "search", title: "Command palette", text: "Press Ctrl K to jump to any page or switch theme, role and colours." },
  { icon: "spark", title: "Four palettes, two themes", text: "Aurora, Ember, Ocean and Violet, each in dark and light, saved in the browser." },
];

const journey = [
  { step: "Evaluation 1", title: "Generic admin dashboard", text: "Vanilla JS, one page, mock array that reset on refresh." },
  { step: "Evaluation 2", title: "Campus admin dashboard", text: "React Home plus vanilla pages, data kept in localStorage." },
  { step: "Final", title: "Orbit Analytics", text: "Whole app in React with hooks, Zustand, Context, tests and Vercel." },
];

const folders = [
  { name: "components", text: "Forms, modal, tabs, toasts" },
  { name: "pages", text: "Overview, Users, Events..." },
  { name: "hooks", text: "useDebounce, useFetch, useLocalStorage" },
  { name: "store", text: "Zustand for shared data" },
  { name: "services", text: "API calls with Fetch" },
  { name: "tests", text: "Vitest + Testing Library" },
];

const demo = [
  { to: "/overview", title: "Start at Overview", text: "Cards, charts, theme switch." },
  { to: "/users", title: "Find a student", text: "Search, filter, sort, edit." },
  { to: "/events", title: "Manage events", text: "Create or update an event." },
  { to: "/approvals", title: "Review approvals", text: "Approve or reject a request." },
  { to: "/reports", title: "Show reports", text: "Charts, heatmap, CSV." },
  { to: "/settings", title: "Explain the boundary", text: "Browser data, demo roles only." },
];

const team = [
  { name: "Bhawni Sharma", part: "Team leader: setup, layout, loader", uid: "2510991361" },
  { name: "Harshpreet Kaur", part: "Overview, charts, home page", uid: "2510990307" },
  { name: "Manya Bansal", part: "Data grid, CSV export", uid: "2510990497" },
  { name: "Priyanshi Dabla", part: "Forms, settings", uid: "2510991470" },
];

const tech = ["HTML5", "CSS3", "JavaScript", "React", "React Router", "Zustand", "Context API", "Fetch API", "Vite", "Vercel"];

const words = ["students", "events", "approvals", "growth"];

export default function Home() {
  const { theme, toggleTheme, accent, setAccent } = useContext(AppContext);
  const { user, signOut } = useAuth();
  const users = useStore((s) => s.users);
  const events = useStore((s) => s.events);
  const approvals = useStore((s) => s.approvals);
  const [wordIndex, setWordIndex] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const word = words[wordIndex];
    if (count > word.length) {
      setCount(0);
      setWordIndex((wordIndex + 1) % words.length);
      return;
    }
    const delay = count === word.length ? 1400 : 110;
    const timer = setTimeout(() => setCount(count + 1), delay);
    return () => clearTimeout(timer);
  }, [count, wordIndex]);

  const featuresRef = useRef(null);
  function goToFeatures() {
    featuresRef.current.scrollIntoView({ behavior: "smooth" });
  }

  const pending = approvals.filter((a) => a.status === "pending").length;
  let totalSignups = 0;
  signupsLast7Days.forEach((n) => {
    totalSignups = totalSignups + n;
  });

  return (
    <div className="home">
      <nav className="home__nav">
        <b className="home__brand"><span className="orbit-dot"></span>Orbit Analytics</b>
        <div>
          <span className="home__dots">
            {["aurora", "ember", "ocean", "violet"].map((p) => (
              <button
                key={p}
                aria-label={`${p} palette`}
                className={`home__dot home__dot--${p} ${accent === p ? "home__dot--on" : ""}`}
                onClick={() => setAccent(p)}
              />
            ))}
          </span>
          <button className="btn btn--ghost" onClick={toggleTheme}>
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
          {user ? (
            <>
              <button className="btn btn--ghost" onClick={signOut}>Sign out</button>
              <Link className="btn btn--primary" to="/overview">Dashboard</Link>
            </>
          ) : (
            <>
              <Link className="btn btn--ghost" to="/login">Sign in</Link>
              <Link className="btn btn--primary" to="/login?mode=signup">Get started</Link>
            </>
          )}
        </div>
      </nav>

      <header className="home__hero">
        <div className="home__hero-text">
          <p className="eyebrow">Final evaluation · G16-PID-20</p>
          <h1>
            Run your campus. Watch your <span className="home__typed">{words[wordIndex].slice(0, count)}</span>
            <span className="home__cursor">|</span>
          </h1>
          <p>
            Orbit is a smart campus administration dashboard built fully in React: student records, events and
            pending approvals in one place, with charts that react to every change.
          </p>
          <div className="home__actions">
            <Link className="btn btn--primary btn--lg" to={user ? "/overview" : "/login"}>
              {user ? "Open dashboard" : "Sign in to start"} <Icon name="arrow" size={17} />
            </Link>
            <button className="btn btn--ghost btn--lg" onClick={goToFeatures}>See what it does</button>
          </div>
        </div>

        <div className="orbital" aria-hidden="true">
          <span className="orbital__ring orbital__ring--1"><i></i></span>
          <span className="orbital__ring orbital__ring--2"><i></i></span>
          <span className="orbital__ring orbital__ring--3"><i></i></span>
          <div className="orbital__core">
            <p>Campus overview</p>
            <div>
              <b>{users.length}</b><span>Students</span>
            </div>
            <div>
              <b>{pending}</b><span>Pending</span>
            </div>
            <div>
              <b>{events.length}</b><span>Events</span>
            </div>
          </div>
        </div>
      </header>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[...tech, ...tech].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      <section className="home__strip">
        <Counter end={users.length} label="Students tracked" />
        <Counter end={pending} label="Pending approvals" />
        <Counter end={events.length} label="Campus events" />
        <Counter end={totalSignups} label="Signups this week" />
      </section>

      <section className="home__features" ref={featuresRef} id="features">
        <p className="eyebrow">What is inside</p>
        <h2>Everything a campus admin needs</h2>
        <div className="home__grid">
          {features.map((f, i) => (
            <Card key={i} icon={f.icon} title={f.title} text={f.text} />
          ))}
        </div>
      </section>

      <section className="home__section">
        <p className="eyebrow">Our journey</p>
        <h2>Three evaluations, one idea</h2>
        <div className="journey">
          {journey.map((j, i) => (
            <div className="journey__item spot" key={j.step}>
              <span className="journey__num">0{i + 1}</span>
              <small>{j.step}</small>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home__section">
        <p className="eyebrow">Architecture</p>
        <h2>Small folders, one job each</h2>
        <div className="folders">
          {folders.map((f) => (
            <div className="folders__item" key={f.name}>
              <code>src/{f.name}</code>
              <span>{f.text}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="home__section">
        <p className="eyebrow">Live demo flow</p>
        <h2>Six steps through the product</h2>
        <div className="demo">
          {demo.map((d, i) => (
            <Link className="demo__step spot" to={d.to} key={d.to}>
              <span>{i + 1}</span>
              <b>{d.title}</b>
              <small>{d.text}</small>
            </Link>
          ))}
        </div>
        <p className="home__note">
          Project boundary: frontend only. Data stays in the browser and Admin / Viewer is a UI demo, not a security system.
        </p>
      </section>

      <footer className="home__team">
        <p className="eyebrow">Built by Group 16</p>
        <h2>The people behind Orbit</h2>
        <div className="home__people">
          {team.map((t) => (
            <div className="person-card spot" key={t.name}>
              <span className="person-card__avatar">{t.name[0]}</span>
              <b>{t.name}</b>
              <small>{t.part}</small>
              <code>UID {t.uid}</code>
            </div>
          ))}
        </div>
        <p className="home__credit">
          Guided by Mr. Shubham Kumar, Frontend Technical Trainer · Chitkara University Institute of Engineering and Technology, Punjab
        </p>
      </footer>
    </div>
  );
}
