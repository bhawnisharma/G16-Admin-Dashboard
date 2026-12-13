import { useEffect, useMemo, useState } from "react";
import Icon from "../components/Icons.jsx";
import Modal from "../components/Modal.jsx";
import Tabs from "../components/Tabs.jsx";
import useDebounce from "../hooks/useDebounce.js";
import { useStore } from "../store/useStore.js";
import { useToast } from "../context/ToastContext.jsx";
import { eventCategories } from "../data/campusData.js";
import { validateEvent } from "../utils/validate.js";

const emptyEvent = { title: "", category: "Tech", date: "", venue: "", seats: "", status: "upcoming" };

function EventForm({ initialEvent, onCancel, onSave }) {
  const [form, setForm] = useState(initialEvent || emptyEvent);
  const [errors, setErrors] = useState({});

  function change(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function submit(e) {
    e.preventDefault();
    const found = validateEvent(form);
    setErrors(found);
    if (Object.keys(found).length === 0) onSave({ ...form, seats: Number(form.seats) });
  }

  return (
    <Modal title={initialEvent ? "Edit event" : "New event"} onClose={onCancel}>
      <form className="form-grid" onSubmit={submit} noValidate>
        <label className="form-grid__wide">
          Title
          <input value={form.title} onChange={(e) => change("title", e.target.value)} />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </label>
        <label>
          Category
          <select value={form.category} onChange={(e) => change("category", e.target.value)}>
            {eventCategories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={form.status} onChange={(e) => change("status", e.target.value)}>
            <option value="upcoming">upcoming</option>
            <option value="ongoing">ongoing</option>
            <option value="completed">completed</option>
          </select>
        </label>
        <label>
          Date
          <input type="date" value={form.date} onChange={(e) => change("date", e.target.value)} />
          {errors.date && <span className="field-error">{errors.date}</span>}
        </label>
        <label>
          Seats
          <input type="number" value={form.seats} onChange={(e) => change("seats", e.target.value)} />
          {errors.seats && <span className="field-error">{errors.seats}</span>}
        </label>
        <label className="form-grid__wide">
          Venue
          <input value={form.venue} onChange={(e) => change("venue", e.target.value)} />
          {errors.venue && <span className="field-error">{errors.venue}</span>}
        </label>
        <div className="modal__actions form-grid__wide">
          <button type="button" className="btn" onClick={onCancel}>Cancel</button>
          <button type="submit" className="btn btn--primary">Save event</button>
        </div>
      </form>
    </Modal>
  );
}

export default function Events({ setPageName, role }) {
  useEffect(() => {
    setPageName("Events");
  }, [setPageName]);

  const events = useStore((s) => s.events);
  const addEvent = useStore((s) => s.addEvent);
  const updateEvent = useStore((s) => s.updateEvent);
  const deleteEvent = useStore((s) => s.deleteEvent);
  const registerForEvent = useStore((s) => s.registerForEvent);
  const toast = useToast();

  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const tabs = useMemo(
    () => [
      { id: "all", label: "All", count: events.length },
      { id: "upcoming", label: "Upcoming", count: events.filter((e) => e.status === "upcoming").length },
      { id: "ongoing", label: "Ongoing", count: events.filter((e) => e.status === "ongoing").length },
      { id: "completed", label: "Completed", count: events.filter((e) => e.status === "completed").length },
    ],
    [events]
  );

  const visible = events.filter((e) => {
    const matchesTab = tab === "all" || e.status === tab;
    const q = debouncedSearch.trim().toLowerCase();
    const matchesSearch = !q || `${e.title} ${e.venue} ${e.category}`.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  function handleSave(form) {
    if (editing) {
      updateEvent(form);
      toast("Event updated");
    } else {
      addEvent(form);
      toast("Event created");
    }
    setEditing(null);
    setShowForm(false);
  }

  function handleDelete(event) {
    deleteEvent(event.id);
    toast(`${event.title} deleted`, "error");
  }

  function handleRegister(event) {
    if (event.registered >= event.seats) {
      toast("This event is full", "error");
      return;
    }
    registerForEvent(event.id);
    toast(`Registered for ${event.title}`);
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Events</h2>
          <p className="page-sub">Everything happening on campus, with live seat counts.</p>
        </div>
        {role === "admin" && (
          <button className="btn btn--primary" onClick={() => setShowForm(true)}>
            + New event
          </button>
        )}
      </div>

      <div className="toolbar">
        <Tabs tabs={tabs} active={tab} onChange={setTab} />
        <div className="search-box">
          <Icon name="search" size={16} />
          <input placeholder="Search events..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="state-message">No events match this view.</p>
      ) : (
        <div className="event-grid">
          {visible.map((e) => {
            const date = new Date(`${e.date}T00:00:00`);
            const percent = Math.round((e.registered / e.seats) * 100);
            return (
              <article key={e.id} className={`event-card event-card--${e.category.toLowerCase()} spot`}>
                <div className="event-card__cover">
                  <span className="event-card__date">
                    <b>{date.getDate()}</b>
                    {date.toLocaleString("en", { month: "short" })}
                  </span>
                  <span className={`status status--${e.status}`}>{e.status}</span>
                </div>
                <div className="event-card__body">
                  <span className="event-card__cat">{e.category}</span>
                  <h3>{e.title}</h3>
                  <p className="event-card__venue">
                    <Icon name="pin" size={15} /> {e.venue}
                  </p>
                  <div className="meter">
                    <i style={{ width: `${percent}%` }} />
                  </div>
                  <small className="event-card__seats">
                    {e.registered} of {e.seats} seats · {percent}%
                  </small>
                  <div className="event-card__actions">
                    <button
                      className="btn btn--small btn--primary"
                      disabled={e.status === "completed" || e.registered >= e.seats}
                      onClick={() => handleRegister(e)}
                    >
                      {e.registered >= e.seats ? "Full" : "Register"}
                    </button>
                    {role === "admin" && (
                      <>
                        <button className="btn btn--small" onClick={() => setEditing(e)}>
                          Edit
                        </button>
                        <button className="btn btn--small btn--danger" onClick={() => handleDelete(e)}>
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {(showForm || editing) && (
        <EventForm
          initialEvent={editing}
          onCancel={() => {
            setEditing(null);
            setShowForm(false);
          }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
