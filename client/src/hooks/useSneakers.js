import { useState, useEffect, useCallback, useRef } from 'react';
import {
  getSneakers,
  getSneakerById,
  uploadSneaker,
  deleteSneaker,
  refreshPrices,
} from '../api/sneakerApi';

export function useSneakers() {
  const [sneakers, setSneakers] = useState([]);
  const [loading, setLoading] = useState(true);
  const pollTimers = useRef({});

  useEffect(() => {
    getSneakers()
      .then(data => {
        setSneakers(data);
        setLoading(false);
        // Resume polling for any sneakers still pending from a previous session
        data.filter(s => s.status === 'pending').forEach(s => startPolling(s.id));
      })
      .catch(() => setLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const startPolling = useCallback((id) => {
    if (pollTimers.current[id]) return;
    pollTimers.current[id] = setInterval(async () => {
      try {
        const updated = await getSneakerById(id);
        if (updated.status !== 'pending') {
          clearInterval(pollTimers.current[id]);
          delete pollTimers.current[id];
          setSneakers(prev => prev.map(s => s.id === id ? updated : s));
        }
      } catch {
        // silently retry
      }
    }, 2000);
  }, []);

  useEffect(() => {
    const timers = pollTimers.current;
    return () => Object.values(timers).forEach(clearInterval);
  }, []);

  const upload = useCallback(async (file) => {
    const pending = await uploadSneaker(file);
    setSneakers(prev => [pending, ...prev]);
    if (pending.status === 'pending') startPolling(pending.id);
    return pending;
  }, [startPolling]);

  const remove = useCallback(async (id) => {
    if (pollTimers.current[id]) {
      clearInterval(pollTimers.current[id]);
      delete pollTimers.current[id];
    }
    await deleteSneaker(id);
    setSneakers(prev => prev.filter(s => s.id !== id));
  }, []);

  const refreshPrice = useCallback(async (id) => {
    setSneakers(prev => prev.map(s => s.id === id ? { ...s, _refreshing: true } : s));
    try {
      const updated = await refreshPrices(id);
      setSneakers(prev => prev.map(s => s.id === id ? { ...updated, _refreshing: false } : s));
    } catch {
      setSneakers(prev => prev.map(s => s.id === id ? { ...s, _refreshing: false } : s));
    }
  }, []);

  return { sneakers, loading, upload, remove, refreshPrice };
}
