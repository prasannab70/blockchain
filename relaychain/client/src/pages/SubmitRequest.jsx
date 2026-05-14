import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, API } from '../context/AuthContext';
import { useOffline } from '../context/OfflineContext';
import { useGeolocation } from '../hooks/useGeolocation';
import { saveRecord } from '../utils/indexedDB';

const REQUEST_TYPES = [
  { id: 'food',          label: 'Food Request',          icon: '🍲', desc: 'Food supplies and rations' },
  { id: 'medical',       label: 'Medical Need',          icon: '🏥', desc: 'Medical emergencies and care' },
  { id: 'shelter',       label: 'Shelter Update',        icon: '🏠', desc: 'Shelter capacity and status' },
  { id: 'missing_person',label: 'Missing Person Report', icon: '👤', desc: 'Report a missing person' },
  { id: 'supply',        label: 'Supply Delivery',       icon: '📦', desc: 'Supply delivery status' },
];

const URGENCY_LEVELS = [
  { id: 'critical', label: 'Critical', color: 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300' },
  { id: 'high',     label: 'High',     color: 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300' },
  { id: 'medium',   label: 'Medium',   color: 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300' },
  { id: 'low',      label: 'Low',      color: 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300' },
];

const typeFields = {
  food:          [{ key: 'quantity', label: 'Quantity (kg/units)', type: 'number' }, { key: 'description', label: 'Food Type', type: 'text' }],
  medical:       [{ key: 'emergency_type', label: 'Emergency Type', type: 'text' }, { key: 'patient_count', label: 'Patient Count', type: 'number' }],
  shelter:       [{ key: 'capacity', label: 'Total Capacity', type: 'number' }, { key: 'current_occupancy', label: 'Current Occupancy', type: 'number' }, { key: 'address', label: 'Address', type: 'text' }],
  missing_person:[{ key: 'name', label: 'Person Name', type: 'text' }, { key: 'age', label: 'Age', type: 'number' }, { key: 'last_seen', label: 'Last Seen Location', type: 'text' }],
  supply:        [{ key: 'item_name', label: 'Item Name', type: 'text' }, { key: 'quantity', label: 'Quantity', type: 'number' }, { key: 'delivered_by', label: 'Delivered By', type: 'text' }],
};

export default function SubmitRequest() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isOnline } = useOffline();
  const { lat, lng, error: gpsError } = useGeolocation();

  const [step, setStep] = useState(1);
  const [type, setType] = useState('');
  const [urgency, setUrgency] = useState('medium');
  const [details, setDetails] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [savedOffline, setSavedOffline] = useState(false);
  const [errors, setErrors] = useState({});

  const handleDetailChange = (key, value) => setDetails(d => ({ ...d, [key]: value }));

  const validateDetails = () => {
    const fields = typeFields[type] || [];
    const e = {};
    fields.forEach(f => { if (!details[f.key]) e[f.key] = `${f.label} is required`; });
    return e;
  };

  const handleSubmit = async () => {
    const errs = validateDetails();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);

    const payload = {
      type, details, urgency,
      gpsLat: lat || 20.5937,
      gpsLng: lng || 78.9629,
      zone: user?.zone,
      timestamp: new Date().toISOString(),
      offlineId: `offline_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    };

    try {
      if (isOnline) {
        await API.post('/requests', payload);
        setSuccess(true);
      } else {
        await saveRecord(payload);
        setSavedOffline(true);
      }
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch {
      await saveRecord(payload);
      setSavedOffline(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } finally {
      setLoading(false);
    }
  };

  if (success || savedOffline) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center animate-fade-in card max-w-sm mx-auto">
          <div className="text-6xl mb-4">{savedOffline ? '💾' : '✅'}</div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {savedOffline ? 'Saved Offline' : 'Request Submitted!'}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {savedOffline ? 'Will sync automatically when connected to internet.' : 'Your request has been sent to coordinators.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="page-header">Submit Relief Request</h1>
        <p className="page-subheader">Step {step} of 3 — {step === 1 ? 'Select type' : step === 2 ? 'Fill details' : 'Confirm & submit'}</p>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div className="bg-brand-500 h-2 rounded-full transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }} />
      </div>

      {/* Step 1: Select type */}
      {step === 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {REQUEST_TYPES.map(t => (
            <button key={t.id} id={`type-${t.id}`}
              onClick={() => { setType(t.id); setStep(2); }}
              className={`card text-left flex flex-col h-full hover:border-brand-300 dark:hover:border-brand-600 transition-all cursor-pointer ${type === t.id ? 'border-brand-500 ring-2 ring-brand-500/30 shadow-md' : ''}`}
            >
              <div className="text-4xl mb-3">{t.icon}</div>
              <div className="font-bold text-gray-900 dark:text-white mb-1">{t.label}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{t.desc}</div>
            </button>
          ))}
        </div>
      )}

      {/* Step 2: Details */}
      {step === 2 && (
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{REQUEST_TYPES.find(t => t.id === type)?.icon}</span>
            <h2 className="font-bold text-gray-900 dark:text-white">{REQUEST_TYPES.find(t => t.id === type)?.label}</h2>
          </div>

          {(typeFields[type] || []).map(field => (
            <div key={field.key} className="form-group">
              <label htmlFor={field.key}>{field.label}</label>
              <input id={field.key} type={field.type} value={details[field.key] || ''}
                onChange={e => handleDetailChange(field.key, e.target.value)} />
              {errors[field.key] && <p className="form-error">{errors[field.key]}</p>}
            </div>
          ))}

          <div className="form-group">
            <label>Urgency Level</label>
            <div className="grid grid-cols-2 gap-2 mt-1">
              {URGENCY_LEVELS.map(u => (
                <button key={u.id} id={`urgency-${u.id}`}
                  onClick={() => setUrgency(u.id)}
                  className={`px-3 py-2 rounded-lg border-2 text-sm font-semibold transition-all ${urgency === u.id ? u.color : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:border-gray-300'}`}
                >
                  {u.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="btn-secondary flex-1">← Back</button>
            <button id="next-step" onClick={() => { const e = validateDetails(); if (Object.keys(e).length) setErrors(e); else { setErrors({}); setStep(3); } }} className="btn-primary flex-1">Next →</button>
          </div>
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 3 && (
        <div className="card space-y-4">
          <h2 className="font-bold text-gray-900 dark:text-white">Confirm Submission</h2>

          <div className="bg-gray-50 dark:bg-gray-900/40 rounded-xl p-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Type</span><span className="font-medium capitalize">{type?.replace(/_/g,' ')}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Urgency</span><span className={`font-medium capitalize badge badge-${urgency}`}>{urgency}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Zone</span><span className="font-medium">{user?.zone}</span></div>
            {Object.entries(details).map(([k, v]) => (
              <div key={k} className="flex justify-between"><span className="text-gray-500 capitalize">{k.replace(/_/g,' ')}</span><span className="font-medium truncate ml-2">{v}</span></div>
            ))}
            <div className="flex justify-between border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
              <span className="text-gray-500">GPS Location</span>
              <span className="font-mono text-xs">{lat ? `${lat.toFixed(4)}, ${lng.toFixed(4)}` : 'Locating...'}</span>
            </div>
          </div>

          {!isOnline && (
            <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg px-4 py-3 text-sm text-orange-700 dark:text-orange-300">
              📴 You're offline. This will be saved locally and synced when connected.
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={() => setStep(2)} className="btn-secondary flex-1">← Back</button>
            <button id="submit-request" onClick={handleSubmit} disabled={loading} className="btn-primary flex-1">
              {loading ? <><span className="spinner border-white" /> Submitting...</> : isOnline ? '📤 Submit Request' : '💾 Save Offline'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
