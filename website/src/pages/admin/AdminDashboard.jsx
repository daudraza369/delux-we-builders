import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminFetch } from '../../api/client';

export function AdminDashboard() {
  const { token } = useAuth();
  const [inquiries, setInquiries] = useState([]);
  const [galleryCount, setGalleryCount] = useState(0);

  useEffect(() => {
    if (!token) return;
    adminFetch('/inquiries', token).then((r) => r.json()).then(setInquiries).catch(() => {});
    adminFetch('/gallery', token).then((r) => r.json()).then((d) => setGalleryCount(d?.length || 0)).catch(() => {});
  }, [token]);

  const newToday = inquiries.filter((i) => {
    const d = new Date(i.created_at);
    const today = new Date();
    return d.toDateString() === today.toDateString();
  }).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Welcome back, Admin</h2>
          <p className="text-slate-400 text-sm">Here&apos;s what&apos;s happening with your website today.</p>
        </div>
        <Link
          to="/admin/gallery"
          className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors shadow-lg shadow-primary/20"
        >
          <span className="material-icons-outlined text-sm">add</span>
          New Project
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-dark border border-white/5 rounded-xl p-6 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 p-6 opacity-5">
            <span className="material-icons-outlined text-8xl text-primary">apartment</span>
          </div>
          <div className="relative z-10">
            <div className="text-slate-400 text-sm font-medium mb-1">Total Projects</div>
            <div className="text-3xl font-bold text-white mb-2">{galleryCount}</div>
            <div className="text-xs text-slate-500">In gallery</div>
          </div>
        </div>
        <div className="bg-surface-dark border border-white/5 rounded-xl p-6 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 p-6 opacity-5">
            <span className="material-icons-outlined text-8xl text-amber-500">inbox</span>
          </div>
          <div className="relative z-10">
            <div className="text-slate-400 text-sm font-medium mb-1">New Inquiries (Today)</div>
            <div className="text-3xl font-bold text-white mb-2">{newToday}</div>
            <div className="text-xs text-slate-500">Contact form submissions</div>
          </div>
        </div>
        <div className="bg-surface-dark border border-white/5 rounded-xl p-6 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 p-6 opacity-5">
            <span className="material-icons-outlined text-8xl text-purple-500">public</span>
          </div>
          <div className="relative z-10">
            <div className="text-slate-400 text-sm font-medium mb-1">Total Inquiries</div>
            <div className="text-3xl font-bold text-white mb-2">{inquiries.length}</div>
            <div className="text-xs text-slate-500">All time</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface-dark border border-white/5 rounded-xl shadow-lg flex flex-col">
          <div className="p-6 border-b border-white/5 flex justify-between items-center">
            <h3 className="font-bold text-white text-lg">Recent Inquiries</h3>
            <Link to="/admin/inquiries" className="text-primary text-sm hover:underline font-medium">
              View All
            </Link>
          </div>
          <div className="overflow-x-auto flex-1 min-w-0 -mx-4 sm:mx-0 px-4 sm:px-0">
            <table className="w-full min-w-[400px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/5 text-xs text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">Client Name</th>
                  <th className="px-6 py-4 font-semibold">Service</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {inquiries.slice(0, 5).map((i) => (
                  <tr key={i.id} className="hover:bg-white/5">
                    <td className="px-6 py-4 text-white font-medium">{i.name}</td>
                    <td className="px-6 py-4 text-slate-300">{i.service || '-'}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          i.status === 'responded'
                            ? 'bg-green-500/10 text-green-500 border border-green-500/20'
                            : i.status === 'pending'
                            ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                            : 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                        }`}
                      >
                        {i.status || 'new'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400">{new Date(i.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
                {inquiries.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                      No inquiries yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface-dark border border-white/5 rounded-xl shadow-lg p-6">
            <h3 className="font-bold text-white text-lg mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                to="/admin/gallery"
                className="w-full flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-left border border-white/5"
              >
                <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary">
                  <span className="material-icons-outlined text-sm">add_photo_alternate</span>
                </div>
                <span className="text-slate-300 text-sm font-medium">Upload to Gallery</span>
              </Link>
              <Link
                to="/admin/services"
                className="w-full flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-left border border-white/5"
              >
                <div className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center text-purple-500">
                  <span className="material-icons-outlined text-sm">edit_note</span>
                </div>
                <span className="text-slate-300 text-sm font-medium">Edit Service Page</span>
              </Link>
              <a
                href="mailto:dluxwebuilder786@gmail.com"
                className="w-full flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-left border border-white/5"
              >
                <div className="w-8 h-8 rounded bg-green-500/20 flex items-center justify-center text-green-500">
                  <span className="material-icons-outlined text-sm">mail</span>
                </div>
                <span className="text-slate-300 text-sm font-medium">Compose Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
