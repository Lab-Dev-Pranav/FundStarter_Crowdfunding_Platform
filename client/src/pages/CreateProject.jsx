import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CreateProject() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    goalAmount: '',
    category: '',
    deadline: '',
    returnPercentage: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr) throw new Error('User not logged in');
      const user = JSON.parse(userStr);
      const token = localStorage.getItem('token');
      if (!token) throw new Error('No auth token');

      const payload = {
        ...form,
        goalAmount: Number(form.goalAmount),
        returnPercentage: Number(form.returnPercentage),
        creatorId: user._id || user.id,
      };

      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token,
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to create project');
      }
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="campaign-page page-shell">
      <div className="campaign-heading"><p className="eyebrow">Start a campaign</p><h1 className="section-heading">Bring Your Project to Life</h1><p className="section-copy">Share your vision and give people a reason to believe in it.</p></div>
      <form onSubmit={handleSubmit} className="campaign-form card">
        <div className="campaign-form-header"><h2>Campaign details</h2><p>Fields marked with an asterisk are required.</p></div>
        <div className="campaign-form-grid">
          <div className="field field-wide"><label>Project Title <span className="required">*</span></label><input name="title" value={form.title} onChange={handleChange} placeholder="Give your project a clear, memorable name" required /></div>
          <div className="field field-wide"><label>Description <span className="required">*</span></label><textarea name="description" value={form.description} onChange={handleChange} placeholder="Explain the idea, its impact, and how support will help." required rows={5} /></div>
          <div className="field"><label>Goal Amount (USD) <span className="required">*</span></label><input name="goalAmount" type="number" min="1" value={form.goalAmount} onChange={handleChange} placeholder="e.g. 5000" required /></div>
          <div className="field"><label>Category</label><input name="category" value={form.category} onChange={handleChange} placeholder="e.g. Education" /></div>
          <div className="field"><label>Deadline</label><input name="deadline" type="date" value={form.deadline} onChange={handleChange} /></div>
          <div className="field"><label>Promised Return (%) <span className="required">*</span></label><input name="returnPercentage" type="number" min="0" step="0.01" value={form.returnPercentage} onChange={handleChange} placeholder="e.g. 5" required /></div>
        </div>
        {error && <div className="notice notice-error">{error}</div>}
        <div className="campaign-actions"><button className="button button-primary" type="submit" disabled={loading}>{loading ? 'Creating Campaign…' : 'Create Project'}</button><button className="button button-ghost" type="button" onClick={() => navigate('/')}>Cancel</button></div>
      </form>
    </main>
  );
}
