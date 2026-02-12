import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { adminFetch } from '../../api/client';

export function AdminServices() {
  const { token } = useAuth();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch('/api/services')
      .then((r) => r.json())
      .then((data) => {
        setServices(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        setError('Could not load services. Is the backend running on port 5174?');
        setServices([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const list = Array.isArray(services) ? services : [];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Service Manager</h2>
      {loading && <p className="text-slate-400">Loading services...</p>}
      {error && <p className="text-amber-400 text-sm">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((s) => (
          <div key={s.id} className="bg-surface-dark border border-white/5 rounded-xl overflow-hidden">
            <img src={s.image || '/images/service-remodeling.jpg'} alt={s.alt || s.title || ''} className="w-full h-32 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-white">{s.title}</h3>
              <p className="text-primary text-sm font-semibold">{s.price}</p>
              <p className="text-slate-400 text-sm mt-2 line-clamp-2">{s.description}</p>
            </div>
          </div>
        ))}
      </div>
      {!loading && !error && list.length === 0 && (
        <p className="text-slate-500">No services yet. Start the backend server and it will seed default services.</p>
      )}
      <p className="text-slate-500 text-sm">Full service CRUD can be added. Currently displays existing services from database.</p>
    </div>
  );
}
