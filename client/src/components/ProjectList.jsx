import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function ProjectList() {
  const [projects, setProjects] = useState([]);
  useEffect(() => {
    axios
      .get("/api/projects")
      .then((res) => {
        setProjects(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => setProjects([]));
  }, []);
  return (
    <section className="projects-section page-shell" id="explore-projects">
      <div className="projects-heading">
        <p className="eyebrow">Discover opportunity</p>
        <h2 className="section-heading">Explore Projects</h2>
        <p className="section-copy">
          Discover ideas worth supporting and the people working to make them
          real.
        </p>
      </div>
      {projects.length === 0 ? (
        <div className="empty-state project-empty">
          No projects are available yet. Check back soon.
        </div>
      ) : (
        <div className="project-grid">
          {projects.map((p) => {
            const percent = p.goalAmount
              ? Math.min(
                  100,
                  Math.round((p.currentAmount / p.goalAmount) * 100),
                )
              : 0;
            return (
              <article key={p._id} className="project-list-card card">
                <div className="project-card-visual">
                  <span>{p.category || "Project"}</span>
                </div>
                <div className="project-list-card-body">
                  <div className="project-card-topline">
                    <span className="category-pill">
                      {p.category || "General"}
                    </span>
                    <span className="status-pill">{p.status || "active"}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p className="project-description">{p.description}</p>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: percent + "%" }}
                    />
                  </div>
                  <div className="project-funding">
                    <strong>Raised: {p.currentAmount || 0}</strong>
                    <span>Goal: {p.goalAmount || 0}</span>
                    <b>{percent}%</b>
                  </div>
                  {window.user ? (
                    <Link
                      to={"/project/" + p._id}
                      className="button button-primary project-action"
                    >
                      View Details
                    </Link>
                  ) : (
                    <Link
                      to="/auth"
                      className="button button-secondary project-action"
                    >
                      Login to View Details
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
