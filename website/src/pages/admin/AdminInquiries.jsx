import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { adminFetch } from '../../api/client';

export function AdminInquiries() {
  const { token } = useAuth();
  const [inquiries, setInquiries] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const load = () => {
    const q = filter !== 'all' ? `?status=${filter}` : '';
    adminFetch(`/inquiries${q}`, token)
      .then((r) => r.json())
      .then(setInquiries)
      .catch(() => setInquiries([]));
  };
  useEffect(load, [token, filter]);

  const markStatus = async (id, status) => {
    const res = await adminFetch(`/inquiries/${id}`, token, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      load();
      if (selected?.id === id) setSelected((s) => ({ ...s, status }));
    }
  };

  const unreadCount = inquiries.filter((i) => i.status === 'new' || !i.status).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-white">Inquiries Inbox</h2>
        <div className="flex flex-wrap gap-2">
          {['all', 'new', 'pending', 'responded'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium capitalize ${
                filter === f ? 'bg-primary text-white' : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface-dark border border-white/5 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-white/5 flex items-center gap-2">
            <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">{unreadCount}</span>
            <span className="text-slate-400 text-sm">unread</span>
          </div>
          <div className="divide-y divide-white/5 max-h-[500px] overflow-y-auto">
            {inquiries.map((i) => (
              <div
                key={i.id}
                onClick={() => setSelected(i)}
                className={`p-4 cursor-pointer hover:bg-white/5 transition-colors ${
                  selected?.id === i.id ? 'bg-primary/10' : ''
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-white">{i.name}</p>
                    <p className="text-slate-400 text-sm truncate">
                      {i.service || 'General'} • {new Date(i.created_at).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-xs ${
                      i.status === 'responded' ? 'bg-green-500/20 text-green-400' :
                      i.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-blue-500/20 text-blue-400'
                    }`}
                  >
                    {i.status || 'new'}
                  </span>
                </div>
              </div>
            ))}
            {inquiries.length === 0 && (
              <div className="p-8 text-center text-slate-500">No inquiries</div>
            )}
          </div>
        </div>

        <div className="bg-surface-dark border border-white/5 rounded-xl p-6">
          {selected ? (
            <>
              <h3 className="text-xl font-bold text-white mb-2">{selected.service || 'General'} – {selected.name}</h3>
              <p className="text-slate-400 text-sm mb-4">
                {selected.email} • {new Date(selected.created_at).toLocaleString()}
              </p>
              <p className="text-slate-300 whitespace-pre-wrap mb-6">{selected.message}</p>
              <div className="flex gap-2 flex-wrap">
                <a
                  href={`mailto:${selected.email}?subject=Re: Your inquiry to D-Lux We Builders`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium"
                >
                  <span className="material-icons-outlined text-sm">reply</span>
                  Reply
                </a>
                <button
                  onClick={() => markStatus(selected.id, 'responded')}
                  className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm font-medium"
                >
                  Mark Responded
                </button>
                <button
                  onClick={() => markStatus(selected.id, 'pending')}
                  className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-lg text-sm font-medium"
                >
                  Pending
                </button>
              </div>
            </>
          ) : (
            <p className="text-slate-500 text-center py-12">Select an inquiry to view</p>
          )}
        </div>
      </div>
    </div>
  );
}
