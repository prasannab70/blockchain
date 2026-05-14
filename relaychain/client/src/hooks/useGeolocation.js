import { useState, useEffect, useRef } from 'react';

export function useGeolocation() {
  const [position, setPosition] = useState({ lat: null, lng: null, accuracy: null, error: null });
  const watchIdRef = useRef(null);

  const fetchPosition = () => {
    if (!navigator.geolocation) {
      setPosition(p => ({ ...p, error: 'Geolocation not supported' }));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: pos.coords.accuracy, error: null }),
      (err) => {
        // Fallback to a default location if GPS denied
        setPosition({ lat: 20.5937, lng: 78.9629, accuracy: null, error: err.message });
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  useEffect(() => {
    fetchPosition();
    // Watch position and refresh every 30 seconds
    const interval = setInterval(fetchPosition, 30000);
    return () => clearInterval(interval);
  }, []);

  const refresh = () => fetchPosition();

  return { ...position, refresh };
}
