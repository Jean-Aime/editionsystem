import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Upload, X, Plus, Trash2 } from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import ImageUploadField from '../../components/admin/ImageUploadField';
import { uploadService } from '../../services/api';

interface Resort { id: string; name: string; slug: string }

interface Section {
  galleryImage1: string;
  galleryImage2: string;
  galleryImage3: string;
  title: string;
  content: string;
}

const emptySection = (): Section => ({
  galleryImage1: '', galleryImage2: '', galleryImage3: '',
  title: 'INCLUSIONS', content: '',
});

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function AdminExperienceForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [resorts, setResorts] = useState<Resort[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState<Record<string, boolean>>({});

  const [form, setForm] = useState({
    resortId: '',
    name: '',
    category: '',
    shortDescription: '',
    description: '',
    image: '',
    sortOrder: 0,
    isActive: true,
  });

  const [sections, setSections] = useState<Section[]>([emptySection()]);

  const authHeaders = () => ({
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json',
  });

  useEffect(() => {
    fetchResorts();
    if (isEditing) fetchExperience();
  }, [id]);

  const fetchResorts = async () => {
    try {
      const res = await fetch(`${API}/api/resorts?isActive=true`, { headers: authHeaders() });
      const data = await res.json();
      setResorts(data.data?.resorts || []);
    } catch {}
  };

  const fetchExperience = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API}/api/experiences/${id}`, { headers: authHeaders() });
      const data = await res.json();
      const exp = data.data?.experience;
      if (exp) {
        setForm({
          resortId: exp.resortId || '',
          name: exp.name || '',
          category: exp.category || '',
          shortDescription: exp.shortDescription || '',
          description: exp.description || '',
          image: exp.image || '',
          sortOrder: exp.sortOrder ?? 0,
          isActive: exp.isActive ?? true,
        });
        setSections(
          Array.isArray(exp.sections) && exp.sections.length > 0
            ? exp.sections
            : [emptySection()]
        );
      }
    } catch {
      setError('Failed to load experience');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.resortId) { setError('Please select a resort'); return; }
    if (!form.image) { setError('Please upload a card image'); return; }

    setSaving(true);
    setError('');
    try {
      const url = isEditing ? `${API}/api/experiences/${id}` : `${API}/api/experiences`;
      const res = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ ...form, sections, sortOrder: Number(form.sortOrder) }),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.message || 'Failed to save');
      }
      navigate('/admin/experiences');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ── Section helpers ──
  const updateSection = (idx: number, key: keyof Section, value: string) => {
    setSections(prev => prev.map((s, i) => i === idx ? { ...s, [key]: value } : s));
  };

  const uploadSectionImage = async (idx: number, key: keyof Section, file: File) => {
    const k = `${idx}-${key}`;
    setUploading(prev => ({ ...prev, [k]: true }));
    try {
      const res = await uploadService.uploadImage(file);
      const url = res.data?.url || res.data?.data?.url;
      if (url) updateSection(idx, key, url);
    } catch { setError('Image upload failed'); }
    finally { setUploading(prev => ({ ...prev, [k]: false })); }
  };

  const addSection = () => setSections(prev => [...prev, emptySection()]);
  const removeSection = (idx: number) => setSections(prev => prev.filter((_, i) => i !== idx));

  if (loading) {
    return (
      <DashboardLayout title="Loading...">
        <div className="flex items-center justify-center h-64">
          <p className="text-sm font-montserrat text-stone-400">Loading...</p>
        </div>
      </DashboardLayout>
    );
  }

  // ── Image slot helper ──
  const ImageSlot = ({ idx, imgKey }: { idx: number; imgKey: keyof Section }) => {
    const val = sections[idx][imgKey];
    const k = `${idx}-${imgKey}`;
    return val ? (
      <div className="relative aspect-[4/3] overflow-hidden border border-stone-200">
        <img src={val} alt="" className="w-full h-full object-cover" />
        <button type="button" onClick={() => updateSection(idx, imgKey, '')}
          className="absolute top-1.5 right-1.5 bg-white/90 hover:bg-white rounded-full p-1 shadow">
          <X size={11} />
        </button>
      </div>
    ) : (
      <label className={`flex flex-col items-center justify-center aspect-[4/3] border-2 border-dashed border-stone-200 cursor-pointer hover:border-stone-400 bg-stone-50 transition-colors ${uploading[k] ? 'opacity-60 cursor-wait' : ''}`}>
        <Upload size={18} className="text-stone-300 mb-1" />
        <span className="font-montserrat text-[9px] text-stone-400 tracking-widest">
          {uploading[k] ? 'UPLOADING...' : 'UPLOAD'}
        </span>
        <input type="file" accept="image/*" className="hidden" disabled={!!uploading[k]}
          onChange={e => { const f = e.target.files?.[0]; if (f) uploadSectionImage(idx, imgKey, f); }} />
      </label>
    );
  };

  return (
    <DashboardLayout title={isEditing ? 'Edit Experience' : 'New Experience'}>
      <form onSubmit={handleSubmit}>

        {/* ── Top bar ── */}
        <div className="flex items-center justify-between mb-8">
          <button type="button" onClick={() => navigate('/admin/experiences')}
            className="inline-flex items-center gap-2 text-stone-500 hover:text-stone-900 font-montserrat text-xs tracking-widest uppercase transition-colors">
            <ArrowLeft size={16} /> Back to Experiences
          </button>
          <div className="flex items-center gap-3">
            {error && <p className="text-xs font-montserrat text-red-500">{error}</p>}
            <button type="submit" disabled={saving}
              className="bg-stone-900 text-white px-8 py-3 text-[10px] font-montserrat tracking-widest uppercase flex items-center gap-2 hover:bg-stone-800 disabled:opacity-50 transition-colors">
              <Save size={14} />
              {saving ? 'Saving...' : isEditing ? 'Update' : 'Publish'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-start">

          {/* ══ LEFT ══ */}
          <div className="space-y-6">

            {/* Title + Category */}
            <div className="bg-white border border-stone-200 p-8">
              <input type="text" required value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Experience Title (e.g. GORILLA TREKKING)"
                className="w-full font-cormorant text-3xl text-stone-900 placeholder-stone-300 border-none outline-none bg-transparent uppercase tracking-wide" />
              <div className="mt-4 pt-4 border-t border-stone-100">
                <input type="text" required value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })}
                  placeholder="Category (e.g. Adventure, Wellness, Culture)"
                  className="w-full font-montserrat text-xs text-stone-500 placeholder-stone-300 border-none outline-none bg-transparent tracking-widest uppercase" />
              </div>
            </div>

            {/* Card Image */}
            <div className="bg-white border border-stone-200 p-8">
              <h3 className="font-montserrat text-[10px] tracking-widest text-stone-400 uppercase mb-1">Card Image</h3>
              <p className="font-montserrat text-[9px] text-stone-400 mb-4">
                Shown on the homepage card and as the hero banner on the detail page.
              </p>
              <ImageUploadField label="" value={form.image}
                onChange={url => setForm({ ...form, image: url })}
                hint="Recommended: 16:9 or 4:3 ratio" />
            </div>

            {/* Short description */}
            <div className="bg-white border border-stone-200 p-8">
              <label className="block font-montserrat text-[10px] tracking-widest text-stone-400 uppercase mb-1">Short Description</label>
              <p className="font-montserrat text-[9px] text-stone-400 mb-4">One sentence shown on the homepage card.</p>
              <input type="text" value={form.shortDescription}
                onChange={e => setForm({ ...form, shortDescription: e.target.value })}
                placeholder="A short sentence that describes this experience..."
                className="w-full border border-stone-200 px-4 py-3 font-montserrat text-sm outline-none focus:border-stone-900" />
            </div>

            {/* ── SECTIONS ── */}
            {sections.map((sec, idx) => (
              <div key={idx} className="bg-white border border-stone-200">

                {/* Section header */}
                <div className="flex items-center justify-between px-8 py-5 border-b border-stone-100">
                  <div>
                    <h3 className="font-montserrat text-[10px] tracking-widest text-stone-700 uppercase font-semibold">
                      Section {idx + 1}
                    </h3>
                    <p className="font-montserrat text-[9px] text-stone-400 mt-0.5">
                      Gallery strip (3 images) + inclusions content
                    </p>
                  </div>
                  {sections.length > 1 && (
                    <button type="button" onClick={() => removeSection(idx)}
                      className="text-red-400 hover:text-red-600 transition-colors p-1">
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                <div className="p-8 space-y-6">

                  {/* 3-image gallery row */}
                  <div>
                    <p className="font-montserrat text-[9px] tracking-widest text-stone-400 uppercase mb-3">
                      Gallery — 3 images strip
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                      <div><p className="font-montserrat text-[9px] text-stone-400 mb-1.5">Image 1</p><ImageSlot idx={idx} imgKey="galleryImage1" /></div>
                      <div><p className="font-montserrat text-[9px] text-stone-400 mb-1.5">Image 2</p><ImageSlot idx={idx} imgKey="galleryImage2" /></div>
                      <div><p className="font-montserrat text-[9px] text-stone-400 mb-1.5">Image 3</p><ImageSlot idx={idx} imgKey="galleryImage3" /></div>
                    </div>
                  </div>

                  {/* Inclusions heading */}
                  <div>
                    <label className="block font-montserrat text-[10px] tracking-widest text-stone-500 uppercase mb-2">
                      Section Heading
                    </label>
                    <input type="text" value={sec.title}
                      onChange={e => updateSection(idx, 'title', e.target.value)}
                      placeholder="e.g. INCLUSIONS or WHAT'S INCLUDED"
                      className="w-full border border-stone-200 px-4 py-3 font-montserrat text-sm outline-none focus:border-stone-900" />
                  </div>

                  {/* Bullet content */}
                  <div>
                    <label className="block font-montserrat text-[10px] tracking-widest text-stone-500 uppercase mb-2">
                      Content — one item per line
                    </label>
                    <textarea rows={7} value={sec.content}
                      onChange={e => updateSection(idx, 'content', e.target.value)}
                      placeholder={'Daily breakfast, lunch and dinner\nHouse wine, beers and soft drinks\nTwo daily resort activities per person\nComplimentary trekking equipment'}
                      className="w-full border border-stone-200 px-4 py-3 font-montserrat text-sm outline-none focus:border-stone-900 resize-none leading-relaxed" />
                    <p className="font-montserrat text-[9px] text-stone-400 mt-1.5">
                      Each line becomes a bullet point (•) on the experience page.
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Add Section button */}
            <button type="button" onClick={addSection}
              className="w-full border-2 border-dashed border-stone-300 hover:border-stone-500 py-5 flex items-center justify-center gap-2 font-montserrat text-[10px] tracking-widest text-stone-500 hover:text-stone-700 uppercase transition-colors">
              <Plus size={16} />
              Add Another Section
            </button>

          </div>

          {/* ══ RIGHT sidebar ══ */}
          <div className="space-y-4 lg:sticky lg:top-6">

            <div className="bg-white border border-stone-200 p-6 space-y-4">
              <h3 className="font-montserrat text-[10px] tracking-widest text-stone-400 uppercase border-b border-stone-100 pb-3">Publish Settings</h3>
              <div className="flex items-center justify-between">
                <span className="font-montserrat text-xs text-stone-600">Status</span>
                <button type="button" onClick={() => setForm({ ...form, isActive: !form.isActive })}
                  className={`relative w-11 h-6 rounded-full transition-colors ${form.isActive ? 'bg-stone-900' : 'bg-stone-200'}`}>
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.isActive ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
              <p className="font-montserrat text-[9px] text-stone-400">
                {form.isActive ? '✓ Visible on site' : '✗ Hidden from site'}
              </p>
              <div>
                <label className="block font-montserrat text-[10px] tracking-widest text-stone-400 uppercase mb-2">Display Order</label>
                <input type="number" min={0} value={form.sortOrder}
                  onChange={e => setForm({ ...form, sortOrder: parseInt(e.target.value) || 0 })}
                  className="w-full border border-stone-200 px-3 py-2 font-montserrat text-sm outline-none focus:border-stone-900 text-center" />
                <p className="font-montserrat text-[9px] text-stone-400 mt-1">First 3 appear as homepage cards.</p>
              </div>
            </div>

            <div className="bg-white border border-stone-200 p-6">
              <h3 className="font-montserrat text-[10px] tracking-widest text-stone-400 uppercase border-b border-stone-100 pb-3 mb-4">Resort</h3>
              <select value={form.resortId} onChange={e => setForm({ ...form, resortId: e.target.value })} required
                className="w-full border border-stone-200 px-3 py-2.5 font-montserrat text-sm outline-none focus:border-stone-900 bg-white">
                <option value="">— Select resort —</option>
                {resorts.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
              <p className="font-montserrat text-[9px] text-stone-400 mt-2">Appears on the selected resort's page.</p>
            </div>

          </div>
        </div>
      </form>
    </DashboardLayout>
  );
}
