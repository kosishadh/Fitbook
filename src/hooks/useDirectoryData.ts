import { useCallback, useEffect, useState } from "react";
import { getGyms, getTrainers } from "../services/dataService";
import type { Gym, Trainer } from "../types";

interface DirectoryState {
  gyms: Gym[];
  trainers: Trainer[];
  loading: boolean;
  error: string;
  retry: () => void;
}

export function useDirectoryData(): DirectoryState {
  const [gyms, setGyms] = useState<Gym[]>([]);
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const retry = useCallback(() => {
    setLoading(true);
    setError("");
    setReloadKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    Promise.all([getGyms(), getTrainers()])
      .then(([allGyms, allTrainers]) => {
        if (cancelled) return;
        setGyms(allGyms);
        setTrainers(allTrainers);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setError("Could not load gym and trainer data.");
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  return { gyms, trainers, loading, error, retry };
}
