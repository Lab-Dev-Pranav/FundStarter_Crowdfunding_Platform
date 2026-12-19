import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

export default function AllUpdates() {
  const { id } = useParams();
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("/api/projects/" + id + "/updates")
      .then((res) => setUpdates(res.data))
      .catch(() => setError("Failed to load project updates."))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <section className="all-updates-page page-shell">
      <div className="all-updates-header">
        <div>
          <p className="eyebrow">Campaign journal</p>
          <h1 className="section-heading">All Project Updates</h1>
        </div>
        <Link to={"/project/" + id} className="button button-secondary">
          Back to Project
        </Link>
      </div>
      {loading ? (
        <div className="loading-state">Loading updates…</div>
      ) : error ? (
        <div className="notice notice-error">{error}</div>
      ) : updates.length === 0 ? (
        <div className="empty-state">No updates yet.</div>
      ) : (
        <div className="all-updates-list">
          {updates.map((update) => (
            <article key={update._id} className="update-card card">
              <div className="update-dot" />
              <h2>{update.title}</h2>
              <p>{update.content}</p>
              <time>Posted {new Date(update.createdAt).toLocaleString()}</time>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
