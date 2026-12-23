import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import GymCard from "../components/GymCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { useDirectoryData } from "../hooks/useDirectoryData";

export default function GymsPage() {
  const { gyms, loading, error, retry } = useDirectoryData();

  if (error) {
    return (
      <div className="container">
        <ErrorMessage message={error} onRetry={retry} />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container">
        <LoadingSpinner />
      </div>
    );
  }

  if (gyms.length === 0) {
    return (
      <div className="container">
        <EmptyState
          title="No gyms available"
          message="Please check back later."
        />
      </div>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">Gym Directory</h1>
          <p className="page-subtitle">
            Browse {gyms.length} fitness studios across Kathmandu and Lalitpur.
          </p>
        </header>

        <div className="gym-grid">
          {gyms.map((gym) => (
            <GymCard key={gym.id} gym={gym} />
          ))}
        </div>
      </div>
    </section>
  );
}
