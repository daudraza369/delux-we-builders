import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { adminFetch } from '../../api/client';

export function AdminSettings() {
  const { token } = useAuth();
  const [settings, setSettings] = useState({});
  const [saving, setSaving] = useState(false);
  const [logoUploading, setLogoUploading] = useState(false);
  const logoInputRef = useRef(null);

  useEffect(() => {
    adminFetch('/settings', token)
      .then((r) => r.json())
      .then(setSettings)
      .catch(() => {});
  }, [token]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await adminFetch('/settings', token, {
        method: 'PUT',
        body: JSON.stringify(settings),
      });
      if (res.ok) alert('Settings saved');
    } catch (e) {
      alert('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = async (e) => {
    const file = e.target?.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpeg|jpg|gif|svg\+xml)$/.test(file.type)) {
      alert('Please choose an image (PNG, JPG, GIF, or SVG).');
      return;
    }
    setLogoUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await adminFetch('/upload', token, { method: 'POST', body: fd });
      if (!res.ok) throw new Error('Upload failed');
      const data = await res.json();
      if (data.url) {
        update('logo_url', data.url);
      }
    } catch {
      alert('Logo upload failed. Try again.');
    } finally {
      setLogoUploading(false);
      e.target.value = '';
    }
  };

  const update = (key, value) => setSettings((s) => ({ ...s, [key]: value }));

  return (
    <div className="space-y-6 max-w-2xl">
      <h2 className="text-2xl font-bold text-white">Settings</h2>
      <div className="bg-surface-dark border border-white/5 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-sm text-slate-300 mb-1">Logo</label>
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <div className="flex-shrink-0 w-24 h-24 bg-background-dark/50 border border-slate-700 rounded-lg flex items-center justify-center overflow-hidden">
              {settings.logo_url ? (
                <img src={settings.logo_url} alt="Logo preview" className="max-w-full max-h-full object-contain" />
              ) : (
                <span className="material-icons-outlined text-slate-500 text-4xl">image</span>
              )}
            </div>
            <div className="flex-1 space-y-2">
              <input
                ref={logoInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/gif,image/svg+xml"
                onChange={handleLogoUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={logoUploading}
                onClick={() => logoInputRef.current?.click()}
                className="px-4 py-2 bg-primary hover:bg-blue-600 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition-colors"
              >
                {logoUploading ? 'Uploading...' : 'Upload New Logo'}
              </button>
              <p className="text-xs text-slate-500">PNG, JPG, GIF, or SVG. Max 10MB.</p>
            </div>
          </div>
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Site Name</label>
          <input
            value={settings.site_name || ''}
            onChange={(e) => update('site_name', e.target.value)}
            placeholder="D-Lux We Builders"
            className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-2 text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Contact Phone</label>
          <input
            value={settings.contact_phone || ''}
            onChange={(e) => update('contact_phone', e.target.value)}
            placeholder="516-790-2544"
            className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-2 text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Contact Email</label>
          <input
            type="email"
            value={settings.contact_email || ''}
            onChange={(e) => update('contact_email', e.target.value)}
            placeholder="dluxwebuilder786@gmail.com"
            className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-2 text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Address</label>
          <input
            value={settings.address || ''}
            onChange={(e) => update('address', e.target.value)}
            placeholder="1503 Bellmore Ave, North Bellmore, NY 11710"
            className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-2 text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Footer Text</label>
          <textarea
            value={settings.footer_text || ''}
            onChange={(e) => update('footer_text', e.target.value)}
            rows={3}
            className="w-full bg-background-dark/50 border border-slate-700 rounded-lg px-4 py-2 text-white resize-none"
          />
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-2 bg-primary text-white rounded-lg font-semibold disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </div>
  );
}
