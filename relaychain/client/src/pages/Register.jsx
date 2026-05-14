import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Globe from '../components/Globe';

const ZONES = ['Zone-Alpha','Zone-Beta','Zone-Gamma','Zone-Delta','Zone-Epsilon'];
const ROLES = ['worker','volunteer','ngo','hospital','coordinator'];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', confirmPassword:'', role:'worker', zone:'' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name || form.name.length < 2) e.name = 'Name must be at least 2 characters';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.password || form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    if (!form.zone) e.zone = 'Please select a zone';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({}); setLoading(true); setServerError('');
    try {
      await register({ name: form.name, email: form.email, password: form.password, role: form.role, zone: form.zone });
      navigate('/dashboard');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Registration failed.');
    } finally { setLoading(false); }
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex">
      {/* Left Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white dark:bg-gray-900 z-10 relative">
        <div className="w-full max-w-md animate-fade-in">
          <div className="mb-10">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl shadow-lg shadow-brand-500/30 mb-4">
              <span className="text-white font-black text-xl">RC</span>
            </div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2">Join RelayChain</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Create your relief worker account</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-none dark:border dark:border-gray-700 p-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Create Account</h2>

            {serverError && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 rounded-lg px-4 py-3 text-sm mb-4">{serverError}</div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input id="name" type="text" placeholder="Jane Doe" value={form.name} onChange={set('name')} />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="reg-email">Email Address</label>
                <input id="reg-email" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="form-group">
                  <label htmlFor="role">Role</label>
                  <select id="role" value={form.role} onChange={set('role')}>
                    {ROLES.map(r => <option key={r} value={r}>{r.charAt(0).toUpperCase()+r.slice(1)}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="zone">Zone</label>
                  <select id="zone" value={form.zone} onChange={set('zone')}>
                    <option value="">Select zone</option>
                    {ZONES.map(z => <option key={z} value={z}>{z}</option>)}
                  </select>
                  {errors.zone && <p className="form-error">{errors.zone}</p>}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="reg-password">Password</label>
                <input id="reg-password" type="password" placeholder="Min 6 characters" value={form.password} onChange={set('password')} />
                {errors.password && <p className="form-error">{errors.password}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input id="confirmPassword" type="password" placeholder="Repeat password" value={form.confirmPassword} onChange={set('confirmPassword')} />
                {errors.confirmPassword && <p className="form-error">{errors.confirmPassword}</p>}
              </div>
              <button id="register-submit" type="submit" disabled={loading} className="btn-primary w-full mt-2 py-3">
                {loading ? <><span className="spinner border-white" /> Creating account...</> : 'Create Account'}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
              Already have an account?{' '}
              <Link to="/login" className="text-brand-500 hover:text-brand-600 font-semibold">Sign in</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Globe */}
      <div className="hidden lg:flex w-1/2 items-center justify-center bg-gray-950 overflow-hidden relative">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-brand-900/20 via-gray-950 to-gray-950"></div>
        <div className="absolute inset-0 flex items-center justify-center z-10 translate-x-20">
          <Globe />
        </div>
      </div>
    </div>
  );
}
