import React, { useEffect, useRef } from 'react';

const urgencyColors = {
  critical: '#EF4444',
  high:     '#F97316',
  medium:   '#EAB308',
  low:      '#22C55E',
};

const typeIcons = {
  food: '🍲', medical: '🏥', shelter: '🏠', missing_person: '👤', supply: '📦',
};

export default function MapView({ requests = [] }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.L) return;
    const L = window.L;

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current, {
        center: [20.5937, 78.9629],
        zoom: 5,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
    }

    const map = mapInstanceRef.current;

    // Clear existing markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const validReqs = requests.filter((r) => r.gpsLat != null && r.gpsLng != null);

    validReqs.forEach((req) => {
      const color = urgencyColors[req.urgency] || '#6B7280';
      const icon = L.divIcon({
        className: '',
        html: `<div style="background:${color};width:32px;height:32px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
          <span style="transform:rotate(45deg);font-size:14px">${typeIcons[req.type] || '📍'}</span>
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -36],
      });

      const popupContent = `
        <div style="font-family:Inter,sans-serif;min-width:200px">
          <div style="font-weight:700;font-size:14px;margin-bottom:4px">${typeIcons[req.type]} ${req.type?.replace(/_/g,' ').toUpperCase()}</div>
          <div style="font-size:12px;color:#6B7280;margin-bottom:6px">Zone: ${req.zone || '—'}</div>
          <div style="display:flex;gap:6px;margin-bottom:6px">
            <span style="background:${color};color:white;border-radius:4px;padding:2px 8px;font-size:11px;font-weight:600">${req.urgency?.toUpperCase()}</span>
            <span style="background:#F3F4F6;color:#374151;border-radius:4px;padding:2px 8px;font-size:11px;font-weight:600">${req.status?.toUpperCase()}</span>
          </div>
          <div style="font-size:12px;color:#374151">By: ${req.submittedBy?.name || 'Unknown'}</div>
          <div style="font-size:11px;color:#9CA3AF;margin-top:4px">${req.timestamp ? new Date(req.timestamp).toLocaleString() : ''}</div>
        </div>
      `;

      const marker = L.marker([req.gpsLat, req.gpsLng], { icon })
        .addTo(map)
        .bindPopup(popupContent);
      markersRef.current.push(marker);
    });

    if (validReqs.length > 0) {
      const bounds = L.latLngBounds(validReqs.map((r) => [r.gpsLat, r.gpsLng]));
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
    }

    // Invalidate size in case container resized
    setTimeout(() => map.invalidateSize(), 100);
  }, [requests]);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700" style={{ height: '400px' }}>
      <div ref={mapRef} style={{ height: '100%', width: '100%' }} />
      {requests.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50/80 dark:bg-gray-800/80 pointer-events-none">
          <div className="text-center text-gray-400">
            <div className="text-4xl mb-2">🗺️</div>
            <p className="text-sm">No active requests to show on map</p>
          </div>
        </div>
      )}
    </div>
  );
}
