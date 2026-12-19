import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

export default function ProjectUpdates({ refreshKey }) {
  const { id } = useParams();
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("/api/projects/" + id + "/updates")
      .then((res) => {
        setUpdates(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id, refreshKey]);
  if (loading)
    return (
      <div className="loading-state updates-loading">Loading updates…</div>
    );
  return (
    <section className="updates-list">
      <div className="updates-title">
        <p className="eyebrow">Campaign journal</p>
        <h2>Latest Update</h2>
      </div>
      {updates.length === 0 ? (
        <div className="empty-state">No updates yet.</div>
      ) : (
        (() => {
          const update = updates[0];
          return (
          <article key={update._id} className="update-card card">
            <div className="update-dot" />
            <h3>{update.title}</h3>
            <p>{update.content}</p>
            <time><b>Posted {new Date(update.createdAt).toLocaleString()}</b></time>
          </article>
          );
        })()
      )}
      <Link to={"/project/" + id + "/updates"} className="button button-secondary all-updates-button">
        All Updates
      </Link>
    </section>
  );
}
