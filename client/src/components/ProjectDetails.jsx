import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import ProjectUpdates from "./ProjectUpdates";
import CreateUpdate from "./CreateUpdate";

export default function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [contributions, setContributions] = useState([]);
  const [updatesVersion, setUpdatesVersion] = useState(0);
  useEffect(() => {
    axios.get("/api/projects/" + id).then((res) => {
      setProject(res.data);
    });
    axios.get("/api/projects/" + id + "/contributions").then((res) => {
      setContributions(res.data);
    });
  }, [id]);
  if (!project)
    return (
      <div className="loading-state details-loading">Loading project…</div>
    );
  const creator = project.creatorId;
  const creatorName = creator?.name || creator?.username || "Unknown Creator";
  const creatorEmail = creator?.email;
  const percent = project.goalAmount
    ? Math.min(
        100,
        Math.round((project.currentAmount / project.goalAmount) * 100),
      )
    : 0;
  const deadline = project.deadline
    ? new Date(project.deadline).toLocaleDateString()
    : null;
  const createdAt = project.createdAt
    ? new Date(project.createdAt).toLocaleDateString()
    : null;
  const getInvestmentPercent = (amount) => {
    if (!project.goalAmount) return 0;
    return ((amount / project.goalAmount) * 100).toFixed(2);
  };
  return (
    <section className="details-page page-shell">
      <div className="details-layout">
        <div className="details-main">
          <div className="creator-card card">
            <div className="creator-avatar">
              {creatorName[0]?.toUpperCase() || "U"}
            </div>
            <div>
              <p className="eyebrow">Campaign creator</p>
              <h3>{creatorName}</h3>
              {creatorEmail && <p>{creatorEmail}</p>}
            </div>
          </div>
          <article className="project-information card">
            <span className="category-pill">
              {project.category || "General"}
            </span>
            <h1>{project.title}</h1>
            <p className="details-description">{project.description}</p>
            <div className="funding-card">
              <div className="funding-card-head">
                <h2>Funding Progress</h2>
                <strong>{percent}%</strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: percent + "%" }}
                />
              </div>
              <div className="funding-amounts">
                <span>
                  <strong>{project.currentAmount}</strong> raised
                </span>
                <span>{project.goalAmount} goal</span>
              </div>
            </div>
            <div className="metadata-grid">
              <div>
                <span>Status</span>
                <strong>{project.status}</strong>
              </div>
              {deadline && (
                <div>
                  <span>Deadline</span>
                  <strong>{deadline}</strong>
                </div>
              )}
              {createdAt && (
                <div>
                  <span>Created</span>
                  <strong>{createdAt}</strong>
                </div>
              )}
              <div>
                <span>Promised Return</span>
                <strong>{project.returnPercentage}%</strong>
              </div>
            </div>
            {window.user?.role === "user" && (
              <div className="details-action">
                <Link
                  to={"/project/" + project._id + "/contribute"}
                  className="button button-primary"
                >
                  Contribute to this project
                </Link>
              </div>
            )}
            {window.user?.role === "creator" && (
              <div className="details-action">
                <Link
                  to={"/project/" + project._id + "/edit"}
                  className="button button-primary"
                >
                  Edit Project
                </Link>
              </div>
            )}
          </article>
          {contributions.length > 0 && (
            <section className="investor-card card">
              <h2>Investors</h2>
              <ul>
                {contributions.map((c) => (
                  <li key={c._id}>
                    <span>
                      {c.userId?.name || c.userId?.username || "User"}
                    </span>
                    <b>{getInvestmentPercent(c.amount)}% of goal</b>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <aside className="details-updates">
          {window.user?.role === "creator" && (
            <CreateUpdate onUpdateCreated={() => setUpdatesVersion((version) => version + 1)} />
          )}
          <ProjectUpdates refreshKey={updatesVersion} />
        </aside>
      </div>
    </section>
  );
}
