// Owner: Harshpreet - overview page, date range

import { useContext, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import KpiCard from "../components/KpiCard.jsx";
import Icon from "../components/Icons.jsx";
import { LineChart, BarChart, DonutChart, StackedAreaChart, ProgressRing } from "../components/Charts.jsx";
import { signupsLast7Days, cancellationsLast7Days, dayLabels } from "../data/mockUsers.js";
import { AppContext } from "../context/AppContext.jsx";
import { useStore } from "../store/useStore.js";
import { useAuth } from "../context/AuthContext.jsx";
import timeAgo from "../utils/timeAgo.js";

export default function Overview({ setPageName }) {
  useEffect(() => {
    setPageName("Overview");
  }, [setPageName]);

  const { role } = useContext(AppContext);
  const { user } = useAuth();
  const users = useStore((s) => s.users);
  const events = useStore((s) => s.events);
  const approvals = useStore((s) => s.approvals);
  const activity = useStore((s) => s.activity);

  const [days, setDays] = useState(7);
  const signups = signupsLast7Days.slice(-days);
  const cancels = cancellationsLast7Days.slice(-days);
  const labels = dayLabels.slice(-days);

  const stats = useMemo(() => {
    const totalUsers = users.length;
    const maleCount = users.filter((u) => u.gender === "male").length;
    const femaleCount = users.filter((u) => u.gender === "female").length;
    const avgAge = totalUsers ? Math.round(users.reduce((sum, u) => sum + u.age, 0) / totalUsers) : 0;
    const pending = approvals.filter((a) => a.status === "pending").length;
    const cleared = approvals.length ? Math.round(((approvals.length - pending) / approvals.length) * 100) : 0;
    const upcoming = events.filter((e) => e.status !== "completed");
    return { totalUsers, maleCount, femaleCount, avgAge, pending, cleared, upcoming };
  }, [users, events, approvals]);

  return (
    <div>
      <section className="hero-banner spot">
        <div className="hero-banner__text">
          <p className="eyebrow">Campus pulse</p>
          <h2>Welcome back, {user ? user.name.split(" ")[0] : role}</h2>
          <p>
            {stats.pending} approvals are waiting for a decision and {stats.upcoming.length} events are live or coming up.
          </p>
          <div className="hero-banner__actions">
            <Link className="btn btn--primary" to="/approvals">Review approvals</Link>
            <Link className="btn btn--ghost" to="/events">Plan an event</Link>
          </div>
        </div>
        <ProgressRing value={stats.cleared} label="requests cleared" />
      </section>

      <div className="range">
        {[3, 5, 7].map((d) => (
          <button key={d} className={`chip ${days === d ? "chip--active" : ""}`} onClick={() => setDays(d)}>
            Last {d} days
          </button>
        ))}
      </div>

      <section className="kpi-grid">
        <KpiCard label="Total users" value={stats.totalUsers} trend={4.2} icon="users" tone="accent" spark={signupsLast7Days} />
        <KpiCard label="Male users" value={stats.maleCount} trend={1.1} icon="trend" tone="cyan" spark={[4, 6, 5, 8, 7, 9, 10]} />
        <KpiCard label="Female users" value={stats.femaleCount} trend={-2.3} icon="trend" tone="violet" spark={[9, 8, 9, 7, 8, 6, 7]} />
        <KpiCard label="Average age" value={stats.avgAge} trend={0.5} icon="clock" tone="amber" spark={[22, 23, 22, 24, 23, 24, 25]} />
        <KpiCard label="Pending approvals" value={stats.pending} trend={-8.4} icon="approvals" tone="red" spark={[18, 16, 15, 15, 14, 13, 12]} />
        <KpiCard label="Live and upcoming events" value={stats.upcoming.length} trend={12} icon="events" tone="green" spark={[2, 3, 3, 4, 4, 5, 4]} />
      </section>

      <section className="chart-grid">
        <div className="chart-card spot">
          <h3 className="chart-card__title">Signups (line)</h3>
          <LineChart data={signups} labels={labels} color="var(--cyan)" />
        </div>

        <div className="chart-card spot">
          <h3 className="chart-card__title">Signups (bar)</h3>
          <BarChart data={signups} labels={labels} color="var(--amber)" />
        </div>

        <div className="chart-card spot">
          <h3 className="chart-card__title">Users by gender (donut)</h3>
          <DonutChart
            segments={[
              { label: "Male", value: stats.maleCount, color: "var(--cyan)" },
              { label: "Female", value: stats.femaleCount, color: "var(--accent)" },
            ]}
          />
        </div>

        <div className="chart-card spot">
          <h3 className="chart-card__title">Signups vs cancellations (stacked area)</h3>
          <StackedAreaChart seriesA={signups} seriesB={cancels} labels={labels} />
        </div>
      </section>

      <section className="trio">
        <div className="chart-card recent spot">
          <h3 className="chart-card__title">Newest users</h3>
          <ul className="recent__list">
            {users.slice(-5).reverse().map((u) => (
              <li key={u.id}>
                <span className="recent__avatar">{u.firstName[0]}</span>
                <span>
                  <b>{u.firstName} {u.lastName}</b>
                  <small>{u.email}</small>
                </span>
                <span className={`recent__role recent__role--${u.role}`}>{u.role}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="chart-card recent spot">
          <h3 className="chart-card__title">Live activity</h3>
          <ul className="feed">
            {activity.slice(0, 5).map((a) => (
              <li key={a.id}>
                <i className={`dot dot--${a.tone}`} />
                <span>{a.text}</span>
                <small>{timeAgo(a.time)}</small>
              </li>
            ))}
          </ul>
        </div>

        <div className="chart-card recent spot">
          <h3 className="chart-card__title">Up next on campus</h3>
          <ul className="feed feed--events">
            {stats.upcoming.slice(0, 4).map((e) => (
              <li key={e.id}>
                <span className={`feed__tag feed__tag--${e.category.toLowerCase()}`}>
                  <Icon name="events" size={15} />
                </span>
                <span>
                  <b>{e.title}</b>
                  <small>{e.venue} · {e.date}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
