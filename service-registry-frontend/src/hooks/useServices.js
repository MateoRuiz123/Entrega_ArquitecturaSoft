import { useState, useEffect, useCallback } from 'react';
import { serviceApi } from '../services/api';

export function useServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchServices = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await serviceApi.getAll();
      setServices(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchServices = useCallback(async (term) => {
    if (!term.trim()) {
      return fetchServices();
    }
    setLoading(true);
    setError(null);
    try {
      const result = await serviceApi.search(term);
      setServices(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [fetchServices]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  return { services, loading, error, fetchServices, searchServices };
}
