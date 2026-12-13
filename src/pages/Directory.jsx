import { useEffect, useState } from "react";
import Icon from "../components/Icons.jsx";
import useDebounce from "../hooks/useDebounce.js";
import useFetch from "../hooks/useFetch.js";
import { getDirectory } from "../services/api.js";

const PAGE_SIZE = 6;

export default function Directory({ setPageName }) {
  useEffect(() => {
    setPageName("Directory");
  }, [setPageName]);

  const { data, status, error, retry } = useFetch(getDirectory);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);
  const [shown, setShown] = useState(PAGE_SIZE);

  const q = debouncedSearch.trim().toLowerCase();
  const matches = data.filter((p) => `${p.name} ${p.email} ${p.company.name} ${p.address.city}`.toLowerCase().includes(q));

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Directory</h2>
          <p className="page-sub">Live people list loaded with the Fetch API from a public sample service.</p>
        </div>
        <div className="search-box">
          <Icon name="search" size={16} />
          <input
            placeholder="Search name, email, city..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setShown(PAGE_SIZE);
            }}
          />
        </div>
      </div>

      {status === "loading" && (
        <div className="people-grid">
          {Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <div className="person person--skeleton" key={i}>
              <div className="skeleton-cell" />
              <div className="skeleton-cell" />
              <div className="skeleton-cell" />
            </div>
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="state-message state-message--error state-message--block">
          <p>⚠️ {error}. Check your internet connection and try again.</p>
          <button className="btn btn--primary" onClick={retry}>
            <Icon name="refresh" size={15} /> Retry
          </button>
        </div>
      )}

      {status === "success" && matches.length === 0 && <p className="state-message">No one matches "{debouncedSearch}".</p>}

      {status === "success" && matches.length > 0 && (
        <>
          <div className="people-grid">
            {matches.slice(0, shown).map((p) => (
              <article className="person spot" key={p.id}>
                <span className="person__avatar">{p.name[0]}</span>
                <h3>{p.name}</h3>
                <p>
                  <Icon name="mail" size={14} /> {p.email}
                </p>
                <p>
                  <Icon name="building" size={14} /> {p.company.name}
                </p>
                <p>
                  <Icon name="pin" size={14} /> {p.address.city}
                </p>
              </article>
            ))}
          </div>
          {shown < matches.length && (
            <div className="load-more">
              <button className="btn" onClick={() => setShown((n) => n + PAGE_SIZE)}>
                Load more ({matches.length - shown} left)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
