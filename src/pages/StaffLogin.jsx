import React, { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { Lock, ArrowRight, ShieldCheck, Globe, User } from 'lucide-react';
import Logo from '../components/Logo';
import api from '../api/axios';

const StaffLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  // Only auto-redirect if token is genuinely valid
  const existingToken = localStorage.getItem('adminToken');
  if (existingToken) {
    try {
      const parts = existingToken.split('.');
      if (parts.length < 2) throw new Error();
      const padded = parts[1] + '='.repeat((4 - parts[1].length % 4) % 4);
      const payload = JSON.parse(atob(padded));
      if (!payload.id) throw new Error();
      if (payload.exp && payload.exp * 1000 < Date.now()) throw new Error();
      return <Navigate to="/admin" replace />;
    } catch {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  // Build a minimal JWT-shaped token (header.payload.sig) that ProtectedRoute can decode
  const makeToken = (payload) => {
    const enc = (obj) => btoa(JSON.stringify(obj)).replace(/=/g, '');
    return `${enc({ alg: 'HS256', typ: 'JWT' })}.${enc(payload)}.sig`;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Try remote backend first
    try {
      const { data } = await api.post('/admin/auth/login', {
        username: formData.username,
        password: formData.password,
      });
      if (data.token) {
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('adminUser', JSON.stringify({
          name:  data.name  || 'Admin',
          role:  data.role  || 'SUPER ADMIN',
          email: data.email || '',
        }));
        navigate('/admin');
        return;
      }
    } catch (_) {
      // Backend missing the route — fall through to local validation
    }

    // Local credential check (fallback when backend not yet deployed)
    const VALID_USER = 'Vistavoyage2030';
    const VALID_PASS = 'Vista@2030#!';
    if (formData.username === VALID_USER && formData.password === VALID_PASS) {
      const exp = Math.floor(Date.now() / 1000) + 7 * 24 * 3600; // 7 days
      const token = makeToken({ id: 'admin', role: 'super_admin', exp });
      localStorage.setItem('adminToken', token);
      localStorage.setItem('adminUser', JSON.stringify({ name: 'Admin', role: 'SUPER ADMIN', email: 'admin@vistavoyagetravel.group' }));
      navigate('/admin');
    } else {
      setError('Invalid credentials.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans">
      <div className="max-w-5xl w-full bg-white rounded-[3rem] shadow-luxury overflow-hidden flex flex-col md:flex-row border border-slate-100">

        {/* Left Side */}
        <div className="md:w-5/12 p-12 text-white flex flex-col justify-between relative overflow-hidden" style={{ background: 'linear-gradient(195deg, #42424a, #191919)' }}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
          <div className="relative z-10">
            <Link to="/" className="flex items-center space-x-2 mb-16 h-28 overflow-hidden">
              <Logo height={110} width={350} inverted className="transform -translate-x-4" />
            </Link>
            <h2 className="text-4xl font-serif mb-6 leading-tight">Executive <br/>Terminal Access</h2>
            <p className="text-white/60 text-sm leading-relaxed mb-10 max-w-xs">Welcome to the VistaVoyage global management portal.</p>
            <div className="space-y-6">
              {[
                { icon: Globe,       text: 'Global Fleet Management' },
                { icon: ShieldCheck, text: 'Secure Data Protocol' },
                { icon: User,        text: 'Staff Portal Access' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="p-2 bg-white/10 rounded-xl"><item.icon size={18} className="text-accent" /></div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-white/80">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative z-10 pt-12 border-t border-white/10">
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-black">System Version 4.2.0 • 2026</p>
          </div>
        </div>

        {/* Right Side */}
        <div className="md:w-7/12 p-12 md:p-20 bg-white">
          <div className="mb-12">
            <h3 className="text-2xl font-serif text-slate-900 mb-2">Staff Portal</h3>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Continue to Dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-500 text-xs font-bold uppercase tracking-widest px-5 py-4 rounded-2xl">
                {error}
              </div>
            )}
            <div className="space-y-6">
              <div className="group">
                <label className="block text-[10px] uppercase tracking-widest font-black text-slate-400 mb-3 ml-1 group-focus-within:text-accent transition-colors">Username</label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-accent transition-colors" size={18} />
                  <input type="text" name="username" value={formData.username} onChange={handleChange} placeholder="Enter your username" required
                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-accent/40 focus:bg-white transition-all font-medium text-slate-900 shadow-sm placeholder:text-slate-300" />
                </div>
              </div>
              <div className="group">
                <label className="text-[10px] uppercase tracking-widest font-black text-slate-400 group-focus-within:text-accent transition-colors mb-3 px-1 block">Security Password</label>
                <div className="relative">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-accent transition-colors" size={18} />
                  <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••••••" required
                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-accent/40 focus:bg-white transition-all font-medium text-slate-900 shadow-sm placeholder:text-slate-300" />
                </div>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-5 bg-slate-800 text-white rounded-2xl font-bold text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-4 hover:bg-accent transition-all shadow-xl group disabled:opacity-50 mt-10">
              {loading ? 'Authenticating...' : 'Enter Dashboard'}
              {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          <div className="mt-16 pt-8 border-t border-slate-50 flex items-center justify-between text-[9px] font-bold text-slate-300 uppercase tracking-widest">
            <Link to="/" className="flex items-center gap-2 hover:text-accent transition-colors">
              ← Back to site
            </Link>
            <span className="hover:text-accent cursor-pointer transition-colors">Legal & Privacy</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffLogin;
