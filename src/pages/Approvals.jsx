import { useEffect, useMemo, useState } from "react";
import Icon from "../components/Icons.jsx";
import Tabs from "../components/Tabs.jsx";
import { ProgressRing } from "../components/Charts.jsx";
import { useStore } from "../store/useStore.js";
import { useToast } from "../context/ToastContext.jsx";

const typeIcons = {
  Leave: "clock",
  "Event permission": "events",
  "Lab access": "spark",
  Certificate: "mail",
  Hostel: "building",
  "Fee waiver": "trend",
};

export default function Approvals({ setPageName, role }) {
  useEffect(() => {
    setPageName("Approvals");
  }, [setPageName]);

  const approvals = useStore((s) => s.approvals);
  const decideApproval = useStore((s) => s.decideApproval);
  const toast = useToast();
  const [tab, setTab] = useState("pending");

  const counts = useMemo(
    () => ({
      pending: approvals.filter((a) => a.status === "pending").length,
      approved: approvals.filter((a) => a.status === "approved").length,
      rejected: approvals.filter((a) => a.status === "rejected").length,
    }),
    [approvals]
  );

  const tabs = [
    { id: "pending", label: "Pending", count: counts.pending },
    { id: "approved", label: "Approved", count: counts.approved },
    { id: "rejected", label: "Rejected", count: counts.rejected },
  ];

  const visible = approvals.filter((a) => a.status === tab);
  const cleared = approvals.length ? Math.round(((counts.approved + counts.rejected) / approvals.length) * 100) : 0;

  function decide(item, status) {
    decideApproval(item.id, status);
    toast(`${item.title} ${status}`, status === "approved" ? "success" : "error");
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Approvals</h2>
          <p className="page-sub">Review requests from students and clubs.</p>
        </div>
      </div>

      <section className="approval-top">
        <div className="stat-tile stat-tile--amber spot">
          <span>Waiting</span>
          <b>{counts.pending}</b>
        </div>
        <div className="stat-tile stat-tile--green spot">
          <span>Approved</span>
          <b>{counts.approved}</b>
        </div>
        <div className="stat-tile stat-tile--red spot">
          <span>Rejected</span>
          <b>{counts.rejected}</b>
        </div>
        <div className="stat-tile stat-tile--ring spot">
          <ProgressRing value={cleared} label="cleared" />
        </div>
      </section>

      <div className="toolbar">
        <Tabs tabs={tabs} active={tab} onChange={setTab} />
      </div>

      {visible.length === 0 ? (
        <p className="state-message">Nothing here. Great job, inbox zero!</p>
      ) : (
        <ul className="approval-list">
          {visible.map((a) => (
            <li key={a.id} className="approval spot">
              <span className="approval__icon">
                <Icon name={typeIcons[a.type]} />
              </span>
              <span className="approval__main">
                <b>{a.title}</b>
                <small>
                  {a.requester} · {a.type} · {a.submitted}
                </small>
              </span>
              {a.status === "pending" && role === "admin" ? (
                <span className="approval__actions">
                  <button className="btn btn--small btn--danger" onClick={() => decide(a, "rejected")}>
                    <Icon name="close" size={14} /> Reject
                  </button>
                  <button className="btn btn--small btn--primary" onClick={() => decide(a, "approved")}>
                    <Icon name="check" size={14} /> Approve
                  </button>
                </span>
              ) : (
                <span className={`status status--${a.status}`}>{a.status === "pending" ? "view only" : a.status}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
