import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import CreateUpdate from "./CreateUpdate";

export default function ProjectUpdates() {
  const { id } = useParams();
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    axios
      .get("/api/projects/" + id + "/updates")
      .then((res) => {
        setUpdates(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id, refresh]);
  if (loading)
    return (
      <div className="loading-state updates-loading">Loading updates…</div>
    );
  return (
    <section className="updates-list">
      <div className="updates-title">
        <p className="eyebrow">Campaign journal</p>
        <h2>Project Updates</h2>
      </div>
      {updates.length === 0 ? (
        <div className="empty-state">No updates yet.</div>
      ) : (
        updates.map((update) => (
          <article key={update._id} className="update-card card">
            <div className="update-dot" />
            <h3>{update.title}</h3>
            <p>{update.content}</p>
            <time>Posted {new Date(update.createdAt).toLocaleString()}</time>
          </article>
        ))
      )}
    </section>
  );
}
