import { useEffect, useMemo, useState } from "react";
import Icon from "../components/Icons.jsx";
import { BarChart, BarList, DonutChart, Heatmap, StackedAreaChart } from "../components/Charts.jsx";
import { signupsLast7Days, cancellationsLast7Days, dayLabels } from "../data/mockUsers.js";
import { eventCategories, approvalTypes, weeklyActivity, heatDays, heatSlots } from "../data/campusData.js";
import { useStore } from "../store/useStore.js";
import { useToast } from "../context/ToastContext.jsx";
import { exportCsv } from "../utils/exportCsv.js";

const categoryColors = {
  Tech: "var(--cyan)",
  Cultural: "var(--violet)",
  Sports: "var(--green)",
  Career: "var(--amber)",
  Workshop: "var(--red)",
};

export default function Reports({ setPageName }) {
  useEffect(() => {
    setPageName("Reports");
  }, [setPageName]);

  const users = useStore((s) => s.users);
  const events = useStore((s) => s.events);
  const approvals = useStore((s) => s.approvals);
  const toast = useToast();
  const [days, setDays] = useState(7);

  const data = useMemo(() => {
    const ageBuckets = [
      { label: "18-20", min: 0, max: 20 },
      { label: "21-23", min: 21, max: 23 },
      { label: "24-26", min: 24, max: 26 },
      { label: "27-29", min: 27, max: 29 },
      { label: "30+", min: 30, max: 200 },
    ].map((b) => ({ ...b, count: users.filter((u) => u.age >= b.min && u.age <= b.max).length }));

    const byCategory = eventCategories.map((c) => ({
      label: c,
      value: events.filter((e) => e.category === c).length,
      color: categoryColors[c],
    }));

    const byType = approvalTypes.map((t, i) => ({
      label: t,
      value: approvals.filter((a) => a.type === t).length,
      color: ["var(--accent)", "var(--cyan)", "var(--violet)", "var(--amber)", "var(--green)", "var(--red)"][i],
    }));

    const seats = events.reduce((sum, e) => sum + e.seats, 0);
    const registered = events.reduce((sum, e) => sum + e.registered, 0);

    return { ageBuckets, byCategory, byType, fill: seats ? Math.round((registered / seats) * 100) : 0 };
  }, [users, events, approvals]);

  const status = ["pending", "approved", "rejected"].map((s) => approvals.filter((a) => a.status === s).length);

  function exportApprovals() {
    exportCsv(
      approvals,
      [
        { key: "id", label: "ID" },
        { key: "title", label: "Request" },
        { key: "requester", label: "Requester" },
        { key: "type", label: "Type" },
        { key: "submitted", label: "Submitted" },
        { key: "status", label: "Status" },
      ],
      "approvals-report.csv"
    );
    toast("Approvals report downloaded");
  }

  function exportEvents() {
    exportCsv(
      events,
      [
        { key: "id", label: "ID" },
        { key: "title", label: "Event" },
        { key: "category", label: "Category" },
        { key: "date", label: "Date" },
        { key: "venue", label: "Venue" },
        { key: "seats", label: "Seats" },
        { key: "registered", label: "Registered" },
        { key: "status", label: "Status" },
      ],
      "events-report.csv"
    );
    toast("Events report downloaded");
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Reports</h2>
          <p className="page-sub">Charts built from live store data. Seat fill rate: {data.fill}%.</p>
        </div>
        <div className="page-header__actions">
          <button className="btn" onClick={exportEvents}>
            <Icon name="download" size={15} /> Events CSV
          </button>
          <button className="btn btn--primary" onClick={exportApprovals}>
            <Icon name="download" size={15} /> Approvals CSV
          </button>
        </div>
      </div>

      <div className="range">
        {[3, 5, 7].map((d) => (
          <button key={d} className={`chip ${days === d ? "chip--active" : ""}`} onClick={() => setDays(d)}>
            Last {d} days
          </button>
        ))}
      </div>

      <section className="report-grid">
        <div className="chart-card spot">
          <h3 className="chart-card__title">Signups vs cancellations</h3>
          <StackedAreaChart
            seriesA={signupsLast7Days.slice(-days)}
            seriesB={cancellationsLast7Days.slice(-days)}
            labels={dayLabels.slice(-days)}
          />
        </div>

        <div className="chart-card spot">
          <h3 className="chart-card__title">Approvals by status</h3>
          <DonutChart
            segments={[
              { label: "Pending", value: status[0], color: "var(--amber)" },
              { label: "Approved", value: status[1], color: "var(--green)" },
              { label: "Rejected", value: status[2], color: "var(--red)" },
            ]}
          />
        </div>

        <div className="chart-card spot">
          <h3 className="chart-card__title">Events by category</h3>
          <BarList items={data.byCategory} />
        </div>

        <div className="chart-card spot">
          <h3 className="chart-card__title">Requests by type</h3>
          <BarList items={data.byType} />
        </div>

        <div className="chart-card spot">
          <h3 className="chart-card__title">Users by age group</h3>
          <BarChart data={data.ageBuckets.map((b) => b.count)} labels={data.ageBuckets.map((b) => b.label)} color="var(--violet)" />
        </div>

        <div className="chart-card spot report-grid__full">
          <h3 className="chart-card__title">Campus activity by hour (darker means busier)</h3>
          <Heatmap data={weeklyActivity} rowLabels={heatDays} colLabels={heatSlots} />
        </div>
      </section>
    </div>
  );
}
