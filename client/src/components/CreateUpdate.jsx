import React, { useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function CreateUpdate({ onUpdateCreated }) {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');
  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true); setError('');
    try {
      if (!token) { setError('You must be logged in to post an update.'); setLoading(false); return; }
      const config = { headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token } };
      await axios.post('/api/projects/' + id + '/updates', { title, content }, config);
      setTitle(''); setContent(''); if (onUpdateCreated) onUpdateCreated();
    } catch (err) { setError(err.response?.data?.message || 'Failed to create update'); }
    setLoading(false);
  };
  return <form onSubmit={handleSubmit} className="update-composer card"><p className="eyebrow">Creator tools</p><h2>Post a Project Update</h2><div className="field"><label>Update title</label><input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Share your latest milestone" required /></div><div className="field"><label>Message</label><textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Tell your supporters what is happening…" required /></div>{error && <div className="notice notice-error">{error}</div>}<button type="submit" disabled={loading} className="button button-primary">{loading ? 'Posting…' : 'Post Update'}</button></form>;
}
