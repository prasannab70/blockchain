import React from 'react';

const typeIcons = {
  food: '🍲', medical: '🏥', shelter: '🏠', missing_person: '👤', supply: '📦',
};

const urgencyConfig = {
  critical: { label: 'Critical', cls: 'badge-critical', dot: 'bg-red-500' },
  high:     { label: 'High',     cls: 'badge-high',     dot: 'bg-orange-500' },
  medium:   { label: 'Medium',   cls: 'badge-medium',   dot: 'bg-yellow-500' },
  low:      { label: 'Low',      cls: 'badge-low',      dot: 'bg-green-500' },
};

const statusConfig = {
  pending:  { label: 'Pending',  cls: 'badge-pending'  },
  verified: { label: 'Verified', cls: 'badge-verified' },
  rejected: { label: 'Rejected', cls: 'badge-rejected' },
};

export default function RequestCard({ request, onVerify, onReject, showActions = false, loading = false }) {
  const urg = urgencyConfig[request.urgency] || urgencyConfig.medium;
  const sts = statusConfig[request.status] || statusConfig.pending;

  return (
    <div className={`card hover:shadow-md transition-shadow duration-200 border-l-4 ${
      request.urgency === 'critical' ? 'border-l-red-500'
      : request.urgency === 'high' ? 'border-l-orange-500'
      : request.urgency === 'medium' ? 'border-l-yellow-500'
      : 'border-l-green-500'
    }`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{typeIcons[request.type] || '📍'}</span>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white text-sm capitalize">
              {request.type?.replace(/_/g, ' ')}
            </h3>
            <p className="text-xs text-gray-400">{request.zone}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className={urg.cls}><span className={`w-1.5 h-1.5 rounded-full ${urg.dot} inline-block mr-1`} />{urg.label}</span>
          <span className={sts.cls}>{sts.label}</span>
        </div>
      </div>

      {/* Details preview */}
      <div className="text-xs text-gray-600 dark:text-gray-400 mb-3 bg-gray-50 dark:bg-gray-900/40 rounded-lg p-2">
        {Object.entries(request.details || {}).slice(0, 3).map(([k, v]) => (
          <div key={k} className="flex gap-1">
            <span className="font-medium capitalize">{k.replace(/_/g,' ')}:</span>
            <span className="truncate">{String(v)}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500 mb-3">
        <span>By {request.submittedBy?.name || 'Unknown'} · {request.submittedBy?.role}</span>
        <span>{request.timestamp ? new Date(request.timestamp).toLocaleString() : '—'}</span>
      </div>

      {/* GPS */}
      {request.gpsLat && (
        <div className="text-xs text-gray-400 mb-3">
          📍 {Number(request.gpsLat).toFixed(4)}, {Number(request.gpsLng).toFixed(4)}
        </div>
      )}

      {/* Blockchain hash */}
      {request.txHash && (
        <div className="text-xs font-mono text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 rounded p-1.5 mb-3 break-all">
          ⛓️ {request.txHash}
        </div>
      )}

      {/* Coordinator actions */}
      {showActions && request.status === 'pending' && (
        <div className="flex gap-2 mt-1">
          <button
            id={`verify-${request._id}`}
            onClick={() => onVerify && onVerify(request._id)}
            disabled={loading}
            className="btn-success btn-sm flex-1"
          >
            {loading ? <span className="spinner" /> : '✅'} Verify
          </button>
          <button
            id={`reject-${request._id}`}
            onClick={() => onReject && onReject(request._id)}
            disabled={loading}
            className="btn-danger btn-sm flex-1"
          >
            {loading ? <span className="spinner" /> : '❌'} Reject
          </button>
        </div>
      )}
    </div>
  );
}
