import { useEffect, useState } from "react";
import GymCard from "../components/GymCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import { getGyms } from "../services/dataService";
import type { Gym } from "../types";

export default function GymsPage() {
  const [gyms, setGyms] = useState<Gym[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadGyms() {
    setLoading(true);
    setError("");

    try {
      const result = await getGyms();
      setGyms(result);
    } catch {
      setError("Could not load gyms.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadGyms();
  }, []);

  if (error) {
    return <ErrorMessage message={error} onRetry={() => void loadGyms()} />;
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  if (gyms.length === 0) {
    return (
      <EmptyState
        title="No gyms available"
        message="Please check back later."
      />
    );
  }

  return (
    <section>
      <h1>Gym Directory</h1>
      <div className="gym-grid">
        {gyms.map((gym) => (
          <GymCard key={gym.id} gym={gym} />
        ))}
      </div>
    </section>
  );
}