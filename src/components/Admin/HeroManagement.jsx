import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload, Trash2, CheckCircle, AlertCircle, Monitor, Smartphone,
  Save, Globe, Image as ImageIcon, Video, Settings2,
  ToggleLeft, ToggleRight, Loader2, X, Type, MousePointer2, Layers
} from 'lucide-react';
import api from '../../api/axios';

const DEFAULT_CFG = {
  visible: true,
  mediaType: 'video',
  desktopImage: '',
  mobileImage: '',
  desktopVideo: '',
  videoPoster: '',
  videoAutoplay: true,
  videoLoop: true,
  eyebrow: 'VISTAVOYAGE TRAVEL GROUP',
  headingLine1: 'Navigating Dreams,',
  headingLine2: 'Endless Vistas.',
  headingLine3: '',
  headingAccentLine: 2,
  description: 'Discover extraordinary destinations through thoughtfully curated journeys, bespoke safaris and exceptional global travel experiences.',
  ctaPrimary:   { label: 'EXPLORE OUR EXPERIENCES', url: '/tours',         enabled: true },
  ctaSecondary: { label: 'PLAN YOUR JOURNEY',        url: '/appointments',  enabled: true },
  overlayEnabled: true,
  overlayOpacity: 0.55,
  heroHeight: '100svh',
  textAlign: 'center',
  textPosition: 'center',
  bgPosition: 'center',
};

// ── Primitives ────────────────────────────────────────────────────────────────
const Label = ({ children }) => (
  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary/40 mb-1.5">{children}</p>
);

const FieldRow = ({ label, children }) => (
  <div>
    <Label>{label}</Label>
    {children}
  </div>
);

const StyledInput = ({ value, onChange, placeholder }) => (
  <input
    value={value ?? ''}
    onChange={e => onChange(e.target.value)}
    placeholder={placeholder}
    className="w-full bg-primary/[0.03] border border-primary/10 rounded-xl px-4 py-2.5 text-sm text-primary placeholder:text-primary/25 focus:outline-none focus:border-accent/50 transition-all"
  />
);

const StyledTextarea = ({ value, onChange, placeholder, rows = 3 }) => (
  <textarea
    value={value ?? ''}
    onChange={e => onChange(e.target.value)}
    placeholder={placeholder}
    rows={rows}
    className="w-full bg-primary/[0.03] border border-primary/10 rounded-xl px-4 py-2.5 text-sm text-primary placeholder:text-primary/25 focus:outline-none focus:border-accent/50 transition-all resize-none"
  />
);

const StyledSelect = ({ value, onChange, options }) => (
  <select
    value={value ?? ''}
    onChange={e => onChange(e.target.value)}
    className="w-full bg-primary/[0.03] border border-primary/10 rounded-xl px-4 py-2.5 text-sm text-primary focus:outline-none focus:border-accent/50 transition-all"
  >
    {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
  </select>
);

const Toggle = ({ value, onChange, label }) => (
  <button
    type="button"
    onClick={() => onChange(!value)}
    className="flex items-center gap-2 text-sm text-primary/70 hover:text-primary transition-colors select-none"
  >
    {value
      ? <ToggleRight size={22} className="text-accent flex-shrink-0" />
      : <ToggleLeft  size={22} className="text-primary/25 flex-shrink-0" />}
    <span>{label}</span>
  </button>
);

const Panel = ({ icon: Icon, title, children }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
    <div className="px-6 py-4 border-b border-gray-50 flex items-center gap-2.5">
      {Icon && <Icon size={14} className="text-primary/40" />}
      <p className="text-[11px] font-black uppercase tracking-[0.28em] text-primary/50">{title}</p>
    </div>
    <div className="p-6 space-y-4">{children}</div>
  </div>
);

const Toast = ({ toast }) => (
  <AnimatePresence>
    {toast && (
      <motion.div
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
        className={`fixed top-6 right-6 z-[300] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-sm font-semibold pointer-events-none ${
          toast.type === 'error' ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'
        }`}
      >
        {toast.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
        {toast.msg}
      </motion.div>
    )}
  </AnimatePresence>
);

// ── Media Uploader ────────────────────────────────────────────────────────────
const MediaUploader = ({ label, value, accept, onUploaded, onRemove }) => {
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef();
  const isVideo = accept?.includes('video');

  const handleUpload = async (file) => {
    setUploading(true);
    setProgress(0);
    const fd = new FormData();
    fd.append('file', file);
    try {
      const res = await api.post('/admin/homepage/hero/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: e => setProgress(Math.round((e.loaded * 100) / e.total)),
      });
      onUploaded(res.data.url);
    } catch (e) {
      alert(e.response?.data?.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
      setProgress(0);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div>
      <Label>{label}</Label>
      {value ? (
        <div className="relative rounded-xl overflow-hidden border border-primary/10 bg-black group">
          {isVideo
            ? <video src={value} className="w-full h-36 object-cover" muted playsInline />
            : <img src={value} alt={label} className="w-full h-36 object-cover" />}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2">
            <button
              onClick={() => inputRef.current?.click()}
              className="px-3 py-1.5 bg-white text-primary text-xs font-bold rounded-lg hover:bg-accent hover:text-white transition-all"
            >
              Replace
            </button>
            <button
              onClick={onRemove}
              className="p-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      ) : (
        <div
          onClick={() => !uploading && inputRef.current?.click()}
          className="border-2 border-dashed border-primary/15 rounded-xl p-6 text-center cursor-pointer hover:border-accent/40 hover:bg-accent/[0.02] transition-all"
        >
          {uploading ? (
            <div className="space-y-2">
              <Loader2 size={22} className="mx-auto text-primary/30 animate-spin" />
              <div className="w-full bg-primary/10 rounded-full h-1.5 overflow-hidden">
                <div className="bg-accent h-1.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-xs text-primary/40 font-semibold">{progress}%</p>
            </div>
          ) : (
            <>
              {isVideo
                ? <Video size={22} className="mx-auto mb-2 text-primary/20" />
                : <ImageIcon size={22} className="mx-auto mb-2 text-primary/20" />}
              <p className="text-xs font-semibold text-primary/40">Click to upload</p>
              <p className="text-[10px] text-primary/25 mt-0.5">{isVideo ? 'MP4, MOV, WEBM' : 'JPG, PNG, WEBP — max 20MB'}</p>
            </>
          )}
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={e => e.target.files[0] && handleUpload(e.target.files[0])}
      />
    </div>
  );
};

// ── Live Preview ──────────────────────────────────────────────────────────────
const LivePreview = ({ cfg, mode }) => {
  const isDesktop = mode === 'desktop';

  const overlayStyle = cfg.overlayEnabled
    ? { background: `rgba(0,0,0,${cfg.overlayOpacity})` }
    : {};

  const alignMap = { left: 'text-left items-start', center: 'text-center items-center', right: 'text-right items-end' };
  const posMap   = { top: 'justify-start pt-10', center: 'justify-center', bottom: 'justify-end pb-6' };

  const alignClass = alignMap[cfg.textAlign]   || alignMap.center;
  const posClass   = posMap[cfg.textPosition]  || posMap.center;

  const mediaSrc = isDesktop
    ? (cfg.mediaType === 'video' ? cfg.desktopVideo : cfg.desktopImage)
    : (cfg.mobileImage || cfg.desktopImage || cfg.desktopVideo);

  const headingLines = [cfg.headingLine1, cfg.headingLine2, cfg.headingLine3].filter(Boolean);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-black ${isDesktop ? 'w-full' : 'w-[180px] mx-auto'}`}
      style={{ aspectRatio: isDesktop ? '16/7' : '9/16' }}
    >
      {/* Background */}
      {mediaSrc && cfg.mediaType === 'video' && isDesktop ? (
        <video
          key={mediaSrc}
          src={mediaSrc}
          poster={cfg.videoPoster || undefined}
          autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: cfg.bgPosition || 'center', opacity: 0.7 }}
        />
      ) : mediaSrc ? (
        <img
          src={mediaSrc}
          alt="preview"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: cfg.bgPosition || 'center', opacity: 0.7 }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-black" />
      )}

      {/* Overlay */}
      <div className="absolute inset-0" style={overlayStyle} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60" />

      {/* Content */}
      <div className={`absolute inset-0 flex flex-col px-3 py-3 ${alignClass} ${posClass}`}>
        {cfg.eyebrow && (
          <p className="text-[5px] font-black uppercase tracking-[0.3em] text-white/50 mb-1">{cfg.eyebrow}</p>
        )}
        <div className="font-serif leading-tight mb-1.5">
          {headingLines.map((line, i) => (
            <p
              key={i}
              className={`block text-[9px] font-bold ${i + 1 === Number(cfg.headingAccentLine) ? 'italic' : ''}`}
              style={{ color: i + 1 === Number(cfg.headingAccentLine) ? '#C8A24A' : '#fff' }}
            >
              {line}
            </p>
          ))}
        </div>
        {cfg.description && (
          <p className="text-[5px] text-white/55 max-w-[85%] mb-2 leading-relaxed">{cfg.description}</p>
        )}
        <div className={`flex flex-wrap gap-1 ${cfg.textAlign === 'center' ? 'justify-center' : ''}`}>
          {cfg.ctaPrimary?.enabled && (
            <span className="text-[4.5px] font-black uppercase tracking-wider border border-white/40 text-white px-1.5 py-0.5 rounded-full">
              {cfg.ctaPrimary.label}
            </span>
          )}
          {cfg.ctaSecondary?.enabled && (
            <span className="text-[4.5px] font-black uppercase tracking-wider border border-white/40 text-white px-1.5 py-0.5 rounded-full">
              {cfg.ctaSecondary.label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// ── Main Component ────────────────────────────────────────────────────────────
export default function HeroManagement() {
  const [cfg, setCfg]               = useState(DEFAULT_CFG);
  const [savedCfg, setSavedCfg]     = useState(DEFAULT_CFG);
  const [pubStatus, setPubStatus]   = useState({ published: false, publishedAt: null });
  const [loading, setLoading]       = useState(true);
  const [saving, setSaving]         = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [toast, setToast]           = useState(null);
  const [previewMode, setPreviewMode] = useState('desktop');
  const [dirty, setDirty]           = useState(false);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    setDirty(JSON.stringify(cfg) !== JSON.stringify(savedCfg));
  }, [cfg, savedCfg]);

  useEffect(() => {
    const guard = e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', guard);
    return () => window.removeEventListener('beforeunload', guard);
  }, [dirty]);

  // Load config from backend
  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/admin/homepage/hero');
        const merged = { ...DEFAULT_CFG, ...(res.data?.config || {}) };
        setCfg(merged);
        setSavedCfg(merged);
        setPubStatus({
          published:   res.data?.published   ?? false,
          publishedAt: res.data?.publishedAt ?? null,
        });
      } catch {
        // backend not yet seeded — defaults are fine
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const set = useCallback((key, val) => setCfg(p => ({ ...p, [key]: val })), []);

  const setCta = useCallback((which, key, val) =>
    setCfg(p => ({ ...p, [which]: { ...p[which], [key]: val } })), []);

  const saveDraft = async () => {
    setSaving(true);
    try {
      await api.put('/admin/homepage/hero', { config: cfg });
      setSavedCfg({ ...cfg });
      showToast('Draft saved — not yet live.');
    } catch (e) {
      showToast(e.response?.data?.message || 'Save failed.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const publishChanges = async () => {
    setPublishing(true);
    try {
      await api.put('/admin/homepage/hero', { config: cfg });
      const res = await api.post('/admin/homepage/hero/publish');
      setSavedCfg({ ...cfg });
      setPubStatus({ published: true, publishedAt: res.data?.publishedAt || new Date().toISOString() });
      showToast('Hero published to live site!');
    } catch (e) {
      showToast(e.response?.data?.message || 'Publish failed.', 'error');
    } finally {
      setPublishing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <Loader2 size={30} className="animate-spin text-primary/25" />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-16 relative">
      <Toast toast={toast} />

      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/35 mb-0.5">
            Homepage Management
          </p>
          <h1 className="font-serif text-2xl text-primary leading-tight">Hero Section</h1>
          <p className="text-xs text-primary/40 mt-1">
            Control every element of the homepage hero without editing code.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          {dirty && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200 whitespace-nowrap">
              Unsaved changes
            </span>
          )}
          {pubStatus.published && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 whitespace-nowrap">
              ● Live
            </span>
          )}
          <button
            onClick={saveDraft}
            disabled={saving || !dirty}
            className="flex items-center gap-2 px-4 py-2.5 border border-primary/20 text-primary text-xs font-bold rounded-xl hover:bg-primary/5 transition-all disabled:opacity-35 whitespace-nowrap"
          >
            {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
            Save Draft
          </button>
          <button
            onClick={publishChanges}
            disabled={publishing}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-xl hover:bg-accent hover:text-primary transition-all disabled:opacity-50 whitespace-nowrap"
          >
            {publishing ? <Loader2 size={13} className="animate-spin" /> : <Globe size={13} />}
            Publish Changes
          </button>
        </div>
      </div>

      {pubStatus.publishedAt && (
        <p className="text-[11px] text-primary/30 -mt-2">
          Last published: {new Date(pubStatus.publishedAt).toLocaleString()}
        </p>
      )}

      {/* ── Two-column layout ── */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-6 items-start">

        {/* LEFT — Editor */}
        <div className="space-y-5">

          {/* Visibility */}
          <Panel icon={Settings2} title="Visibility">
            <Toggle
              value={cfg.visible}
              onChange={v => set('visible', v)}
              label="Hero section visible on homepage"
            />
          </Panel>

          {/* A. Media */}
          <Panel icon={ImageIcon} title="A — Media Management">
            <FieldRow label="Background Type">
              <div className="flex bg-primary/5 p-1 rounded-xl gap-1">
                {[
                  { val: 'image', Icon: ImageIcon, text: 'Image' },
                  { val: 'video', Icon: Video,      text: 'Video' },
                ].map(({ val, Icon, text }) => (
                  <button
                    key={val}
                    onClick={() => set('mediaType', val)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all ${
                      cfg.mediaType === val
                        ? 'bg-white text-primary shadow-sm'
                        : 'text-primary/40 hover:text-primary'
                    }`}
                  >
                    <Icon size={12} />{text}
                  </button>
                ))}
              </div>
            </FieldRow>

            {cfg.mediaType === 'image' ? (
              <>
                <MediaUploader
                  label="Desktop Background Image"
                  value={cfg.desktopImage}
                  accept="image/*"
                  onUploaded={url => set('desktopImage', url)}
                  onRemove={() => set('desktopImage', '')}
                />
                <MediaUploader
                  label="Mobile Background Image"
                  value={cfg.mobileImage}
                  accept="image/*"
                  onUploaded={url => set('mobileImage', url)}
                  onRemove={() => set('mobileImage', '')}
                />
              </>
            ) : (
              <>
                <MediaUploader
                  label="Desktop Background Video"
                  value={cfg.desktopVideo}
                  accept="video/*"
                  onUploaded={url => set('desktopVideo', url)}
                  onRemove={() => set('desktopVideo', '')}
                />
                <MediaUploader
                  label="Video Poster / Thumbnail"
                  value={cfg.videoPoster}
                  accept="image/*"
                  onUploaded={url => set('videoPoster', url)}
                  onRemove={() => set('videoPoster', '')}
                />
                <MediaUploader
                  label="Mobile Background Image (video fallback)"
                  value={cfg.mobileImage}
                  accept="image/*"
                  onUploaded={url => set('mobileImage', url)}
                  onRemove={() => set('mobileImage', '')}
                />
                <div className="flex gap-6 pt-1">
                  <Toggle value={cfg.videoAutoplay} onChange={v => set('videoAutoplay', v)} label="Autoplay" />
                  <Toggle value={cfg.videoLoop}     onChange={v => set('videoLoop', v)}     label="Loop"     />
                </div>
              </>
            )}
          </Panel>

          {/* B. Text */}
          <Panel icon={Type} title="B — Text Management">
            <FieldRow label="Eyebrow Text">
              <StyledInput
                value={cfg.eyebrow}
                onChange={v => set('eyebrow', v)}
                placeholder="VISTAVOYAGE TRAVEL GROUP"
              />
            </FieldRow>
            <FieldRow label="Heading Line 1">
              <StyledInput
                value={cfg.headingLine1}
                onChange={v => set('headingLine1', v)}
                placeholder="Navigating Dreams,"
              />
            </FieldRow>
            <FieldRow label="Heading Line 2">
              <StyledInput
                value={cfg.headingLine2}
                onChange={v => set('headingLine2', v)}
                placeholder="Endless Vistas."
              />
            </FieldRow>
            <FieldRow label="Heading Line 3 (optional)">
              <StyledInput
                value={cfg.headingLine3}
                onChange={v => set('headingLine3', v)}
                placeholder="Leave blank to hide"
              />
            </FieldRow>
            <FieldRow label="Accent Line — italic gold styling">
              <StyledSelect
                value={cfg.headingAccentLine}
                onChange={v => set('headingAccentLine', Number(v))}
                options={[
                  { value: 1, label: 'Line 1' },
                  { value: 2, label: 'Line 2' },
                  { value: 3, label: 'Line 3' },
                ]}
              />
            </FieldRow>
            <FieldRow label="Description">
              <StyledTextarea
                value={cfg.description}
                onChange={v => set('description', v)}
                placeholder="Discover extraordinary destinations..."
                rows={3}
              />
            </FieldRow>
          </Panel>

          {/* C. CTAs */}
          <Panel icon={MousePointer2} title="C — CTA Buttons">
            {[
              { key: 'ctaPrimary',   label: 'Primary Button'   },
              { key: 'ctaSecondary', label: 'Secondary Button' },
            ].map(({ key, label }) => (
              <div key={key} className="p-4 bg-primary/[0.025] rounded-xl border border-primary/8 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-primary/60">{label}</p>
                  <Toggle
                    value={cfg[key]?.enabled ?? true}
                    onChange={v => setCta(key, 'enabled', v)}
                    label="Enabled"
                  />
                </div>
                <FieldRow label="Button Label">
                  <StyledInput
                    value={cfg[key]?.label ?? ''}
                    onChange={v => setCta(key, 'label', v)}
                    placeholder="Button text"
                  />
                </FieldRow>
                <FieldRow label="Destination URL">
                  <StyledInput
                    value={cfg[key]?.url ?? ''}
                    onChange={v => setCta(key, 'url', v)}
                    placeholder="/tours"
                  />
                </FieldRow>
              </div>
            ))}
          </Panel>

          {/* D. Display Settings */}
          <Panel icon={Settings2} title="D — Display Settings">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FieldRow label="Hero Height">
                <StyledSelect
                  value={cfg.heroHeight}
                  onChange={v => set('heroHeight', v)}
                  options={[
                    { value: '100svh', label: 'Full viewport (100svh)' },
                    { value: '90vh',   label: '90vh' },
                    { value: '80vh',   label: '80vh' },
                    { value: '70vh',   label: '70vh' },
                    { value: '600px',  label: '600px fixed' },
                  ]}
                />
              </FieldRow>
              <FieldRow label="Text Alignment">
                <StyledSelect
                  value={cfg.textAlign}
                  onChange={v => set('textAlign', v)}
                  options={[
                    { value: 'left',   label: 'Left'   },
                    { value: 'center', label: 'Center' },
                    { value: 'right',  label: 'Right'  },
                  ]}
                />
              </FieldRow>
              <FieldRow label="Text Position">
                <StyledSelect
                  value={cfg.textPosition}
                  onChange={v => set('textPosition', v)}
                  options={[
                    { value: 'top',    label: 'Top'    },
                    { value: 'center', label: 'Center' },
                    { value: 'bottom', label: 'Bottom' },
                  ]}
                />
              </FieldRow>
              <FieldRow label="Background Position">
                <StyledSelect
                  value={cfg.bgPosition}
                  onChange={v => set('bgPosition', v)}
                  options={[
                    { value: 'center', label: 'Center' },
                    { value: 'top',    label: 'Top'    },
                    { value: 'bottom', label: 'Bottom' },
                    { value: 'left',   label: 'Left'   },
                    { value: 'right',  label: 'Right'  },
                  ]}
                />
              </FieldRow>
            </div>

            <div className="space-y-3 pt-1">
              <Toggle
                value={cfg.overlayEnabled}
                onChange={v => set('overlayEnabled', v)}
                label="Dark overlay"
              />
              {cfg.overlayEnabled && (
                <div>
                  <Label>Overlay Opacity — {Math.round((cfg.overlayOpacity ?? 0.55) * 100)}%</Label>
                  <input
                    type="range" min="0" max="1" step="0.05"
                    value={cfg.overlayOpacity ?? 0.55}
                    onChange={e => set('overlayOpacity', parseFloat(e.target.value))}
                    className="w-full accent-accent cursor-pointer"
                  />
                </div>
              )}
            </div>
          </Panel>
        </div>

        {/* RIGHT — Live Preview (sticky) */}
        <div className="xl:sticky xl:top-[84px] space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
              <p className="text-[11px] font-black uppercase tracking-[0.28em] text-primary/50">Live Preview</p>
              <div className="flex bg-primary/5 p-0.5 rounded-lg">
                {[
                  { id: 'desktop', Icon: Monitor,    label: 'Desktop' },
                  { id: 'mobile',  Icon: Smartphone, label: 'Mobile'  },
                ].map(({ id, Icon, label }) => (
                  <button
                    key={id}
                    onClick={() => setPreviewMode(id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-bold transition-all ${
                      previewMode === id ? 'bg-white text-primary shadow-sm' : 'text-primary/35 hover:text-primary'
                    }`}
                  >
                    <Icon size={11} />{label}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-5">
              <LivePreview cfg={cfg} mode={previewMode} />
              <p className="text-[10px] text-primary/25 text-center mt-3 uppercase tracking-widest font-semibold">
                {previewMode === 'desktop' ? 'Desktop' : 'Mobile'} — real-time preview
              </p>
            </div>
          </div>

          {/* Status card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
            <p className="text-[10px] font-black uppercase tracking-[0.28em] text-primary/40">Status</p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-primary/50 font-medium">Published</span>
              <span className={`font-bold ${pubStatus.published ? 'text-emerald-600' : 'text-primary/30'}`}>
                {pubStatus.published ? 'Yes' : 'No'}
              </span>
            </div>
            {pubStatus.publishedAt && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-primary/50 font-medium">Last published</span>
                <span className="text-primary/60 text-xs">{new Date(pubStatus.publishedAt).toLocaleString()}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-sm">
              <span className="text-primary/50 font-medium">Unsaved changes</span>
              <span className={`font-bold text-xs ${dirty ? 'text-amber-600' : 'text-primary/30'}`}>
                {dirty ? 'Yes' : 'None'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
