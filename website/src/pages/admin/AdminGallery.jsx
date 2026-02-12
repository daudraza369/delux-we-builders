import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { adminFetch } from '../../api/client';

const CATEGORIES = ['Kitchens', 'Bathrooms', 'Exteriors', 'Carpentry'];

export function AdminGallery() {
  const { token } = useAuth();
  const [projects, setProjects] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', category: 'Kitchens', location: '', description: '', image: null });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const load = () => {
    setLoading(true);
    setError(null);
    fetch('/api/gallery')
      .then((r) => r.json())
      .then((data) => {
        setProjects(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setError('Could not load gallery. Is the backend running on port 5174?');
        setProjects([]);
      })
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const openAdd = () => {
    setEditing(null);
    setForm({ title: '', category: 'Kitchens', location: '', description: '', image: null });
    setSubmitError('');
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({
      title: p.title || '',
      category: p.category || 'Kitchens',
      location: p.location || '',
      description: p.description || '',
      image: null,
    });
    setSubmitError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editing && !form.image) {
      setSubmitError('Please select an image for the project.');
      return;
    }
    setSubmitting(true);
    setSubmitError('');
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('category', form.category);
      fd.append('location', form.location);
      fd.append('description', form.description);
      if (form.image) fd.append('image', form.image);

      const path = editing ? `/gallery/${editing.id}` : '/gallery';
      const method = editing ? 'PUT' : 'POST';
      const res = await adminFetch(path, token, { method, body: fd });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Request failed');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setSubmitError(err.message || 'Failed to save. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return;
    const res = await adminFetch(`/gallery/${id}`, token, { method: 'DELETE' });
    if (res.ok) load();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Gallery Manager</h2>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg"
        >
          <span className="material-icons-outlined text-sm">add</span>
          Add New Project
        </button>
      </div>

      {error && <p className="text-amber-400 text-sm">{error}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={`skeleton-${i}`} className="bg-surface-dark border border-white/5 rounded-xl overflow-hidden animate-pulse">
              <div className="w-full h-40 bg-slate-700/50" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-slate-700/50 rounded w-3/4" />
                <div className="h-3 bg-slate-700/50 rounded w-1/2" />
              </div>
            </div>
          ))
        ) : (Array.isArray(projects) ? projects : []).map((p) => (
          <div key={p.id} className="bg-surface-dark border border-white/5 rounded-xl overflow-hidden">
            <img src={p.image || '/images/gallery-1.jpg'} alt={p.title || ''} loading="lazy" className="w-full h-40 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-white">{p.title}</h3>
              <p className="text-slate-400 text-sm">{p.category} • {p.location}</p>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => openEdit(p)}
                  className="text-primary hover:text-blue-400 text-sm font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="text-red-400 hover:text-red-300 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {!loading && !error && projects.length === 0 && (
        <p className="text-slate-500">No projects yet. Click &quot;Add New Project&quot; to add your first one.</p>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
          <div className="bg-surface-dark border border-white/10 rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-white mb-6">{editing ? 'Edit Project' : 'Add New Project'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">
                  Project Image {editing ? '(leave empty to keep current)' : '(required)'}
                </label>
                {editing && form.image === null && (
                  <div className="mb-2">
                    <img src={editing.image} alt="" className="w-20 h-20 object-cover rounded border border-slate-600" />
                  </div>
                )}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/gif"
                  onChange={(e) => setForm((f) => ({ ...f, image: e.target.files?.[0] ?? null }))}
                  className="w-full text-slate-400 text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-primary file:text-white"
                />
                <p className="text-xs text-slate-500 mt-1">PNG, JPG, GIF up to 10MB</p>
              </div>
              {submitError && <p className="text-red-400 text-sm">{submitError}</p>}
              <div>
                <label className="block text-sm text-slate-300 mb-1">Project Title (required)</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="e.g. Modern Villa Renovation"
                  className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-2 text-white"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Location</label>
                <input
                  value={form.location}
                  onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                  placeholder="e.g. Beverly Hills, CA"
                  className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Short Description (Optional)</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Brief details..."
                  rows={3}
                  className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-2 text-white resize-none"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-2 rounded-lg border border-slate-600 text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-2 rounded-lg bg-primary text-white font-semibold disabled:opacity-50"
                >
                  {submitting ? 'Saving...' : 'Save Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
