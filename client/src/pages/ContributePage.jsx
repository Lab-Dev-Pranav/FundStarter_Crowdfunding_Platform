import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ContributePage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("/api/projects/" + id).then((res) => setProject(res.data));
  }, [id]);

  if (!project)
    return (
      <div className="loading-state contribution-loading">
        Loading campaign…
      </div>
    );

  const maxContribution = Math.max(
    0,
    project.goalAmount - project.currentAmount,
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!amount || amount.trim() === "") {
      setError("Amount is required.");
      return;
    }
    if (!/^[0-9]+$/.test(amount)) {
      setError("Amount must be a positive integer.");
      return;
    }
    const value = Number(amount);
    if (value <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }
    if (value > maxContribution) {
      setError("You can contribute up to " + maxContribution);
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      console.log("Token used for contribution:", token);
      const res = await fetch("/api/projects/" + project._id + "/contribute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ amount: value }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Contribution failed");
      }
      setSuccess("Thank you for your contribution!");
      setAmount("");

      const updated = await res.json();
      setProject(updated);
      setTimeout(() => navigate("/project/" + project._id), 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contribution-page page-shell">
      <div className="contribution-grid">
        <section className="contribution-intro">
          <p className="eyebrow">Support a campaign</p>
          <h1 className="section-heading">Back an idea you believe in.</h1>
          <p className="section-copy">
            Your contribution is recorded securely on FundStarter. There is no
            payment gateway on this page.
          </p>
          <button
            className="button button-ghost contribution-back"
            onClick={() => navigate("/project/" + project._id)}
          >
            ← Back to Project
          </button>
        </section>
        <section className="contribution-card card">
          <div className="contribution-project">
            <span className="category-pill">
              {project.category || "Campaign"}
            </span>
            <h2>{project.title}</h2>
          </div>
          <div className="contribution-stats">
            <div>
              <span>Funding goal</span>
              <strong>{project.goalAmount}</strong>
            </div>
            <div>
              <span>Amount raised</span>
              <strong>{project.currentAmount}</strong>
            </div>
            <div>
              <span>Still needed</span>
              <strong>{maxContribution}</strong>
            </div>
          </div>
          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label>Contribution amount</label>
              <input
                type="number"
                min="1"
                max={maxContribution}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={maxContribution === 0 || loading}
                placeholder={maxContribution + " or less " }
                required
              />
            </div>
            <p className="contribution-help">
              You can contribute {maxContribution} or less toward this campaign
              goal.
            </p>
            {error && <div className="notice notice-error">{error}</div>}
            {success && <div className="notice notice-success">{success}</div>}
            <button
              type="submit"
              disabled={loading || maxContribution === 0}
              className="button button-primary contribution-submit"
            >
              {loading ? "Processing…" : "Contribute"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
