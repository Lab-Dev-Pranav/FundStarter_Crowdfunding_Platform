import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function EditProject() {
  const [form, setForm] = useState({
    title: 'Organic Herbal Shampoo',
    description: 'A natural shampoo made from organic herbs for healthy hair.',
    category: 'Health & Beauty',
    goalAmount: '100000',
    deadline: '2026-03-31',
    returnPercentage: '10',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const [projectLoaded, setProjectLoaded] = useState(false);

  useEffect(() => {
    axios.get('/api/projects/' + id)
      .then(res => {
        const p = res.data;
        setForm({
          title: p.title || '',
          description: p.description || '',
          category: p.category || '',
          goalAmount: p.goalAmount ? String(p.goalAmount) : '',
          deadline: p.deadline ? p.deadline.slice(0, 10) : '',
          returnPercentage: p.returnPercentage ? String(p.returnPercentage) : '',
        });
        setProjectLoaded(true);
      })
      .catch(() => setError('Failed to load project data'));
  }, [id]);

  const handleChange = e => { setForm({ ...form, [e.target.name]: e.target.value }); };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.put('/api/projects/' + id, {
        title: form.title,
        description: form.description,
        category: form.category,
        goalAmount: Number(form.goalAmount),
        deadline: form.deadline,
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token,
        },
      });
      navigate('/project/' + id);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update project');
    }
    setLoading(false);
  };

  if (!projectLoaded) return <div className="loading-state campaign-loading">Loading project details…</div>;

  return (
    <main className="campaign-page page-shell">
      <div className="campaign-heading"><p className="eyebrow">Campaign management</p><h1 className="section-heading">Manage Your Campaign</h1><p className="section-copy">Keep your campaign information current and clear for supporters.</p></div>
      <form onSubmit={handleSubmit} className="campaign-form card">
        <div className="campaign-form-header"><h2>Project details</h2><p>Promised return is set when the project is created.</p></div>
        <div className="campaign-form-grid">
          <div className="field field-wide"><label>Project Title</label><input name="title" value={form.title} onChange={handleChange} required /></div>
          <div className="field field-wide"><label>Description</label><textarea name="description" value={form.description} onChange={handleChange} required rows={5} /></div>
          <div className="field"><label>Category</label><input name="category" value={form.category} onChange={handleChange} required /></div>
          <div className="field"><label>Goal Amount</label><input name="goalAmount" type="number" min="1" value={form.goalAmount} onChange={handleChange} required /></div>
          <div className="field"><label>Deadline</label><input name="deadline" type="date" value={form.deadline} onChange={handleChange} required /></div>
          <div className="field"><label>Status</label><select name="status" value={form.status || ''} onChange={handleChange} required><option value="active">Active</option><option value="funded">Funded</option><option value="expired">Expired</option></select></div>
          <div className="field"><label>Promised Return</label><input name="returnPercentage" value={form.returnPercentage} disabled /></div>
        </div>
        {error && <div className="notice notice-error">{error}</div>}
        <div className="campaign-actions"><button className="button button-primary" type="submit" disabled={loading}>{loading ? 'Saving Changes…' : 'Save Changes'}</button><button className="button button-ghost" type="button" onClick={() => navigate('/project/' + id)}>Cancel</button></div>
      </form>
    </main>
  );
}
