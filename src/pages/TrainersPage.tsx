import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import TrainerCard from "../components/TrainerCard";
import { useDirectoryData } from "../hooks/useDirectoryData";

export default function TrainersPage() {
  const { gyms, trainers, loading, error, retry } = useDirectoryData();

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

  if (trainers.length === 0) {
    return (
      <div className="container">
        <EmptyState
          title="No trainers available"
          message="Please check back later."
        />
      </div>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">Trainers</h1>
          <p className="page-subtitle">
            Meet {trainers.length} certified coaches across our partner gyms.
          </p>
        </header>

        <div className="trainer-grid">
          {trainers.map((trainer) => {
            const gym = gyms.find((item) => item.id === trainer.gymId);
            return <TrainerCard key={trainer.id} trainer={trainer} gym={gym} />;
          })}
        </div>
      </div>
    </section>
  );
}
