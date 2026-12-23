import { useEffect } from "react";
import ClassCard from "../components/ClassCard";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { useDirectoryData } from "../hooks/useDirectoryData";
import { useClassStore } from "../store/classStore";

export default function ClassesPage() {
  const classes = useClassStore((state) => state.classes);
  const loadingClasses = useClassStore((state) => state.loading);
  const classError = useClassStore((state) => state.error);
  const fetchClasses = useClassStore((state) => state.fetchClasses);

  const {
    gyms,
    trainers,
    loading: loadingDirectory,
    error: directoryError,
    retry: retryDirectory,
  } = useDirectoryData();

  useEffect(() => {
    void fetchClasses();
  }, [fetchClasses]);

  if (classError || directoryError) {
    return (
      <div className="container">
        <ErrorMessage
          message={classError || directoryError}
          onRetry={() => {
            void fetchClasses();
            retryDirectory();
          }}
        />
      </div>
    );
  }

  if (loadingClasses || loadingDirectory) {
    return (
      <div className="container">
        <LoadingSpinner />
      </div>
    );
  }

  if (classes.length === 0) {
    return (
      <div className="container">
        <EmptyState
          title="No classes available"
          message="Please check back later."
        />
      </div>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">Fitness Classes</h1>
          <p className="page-subtitle">
            Explore {classes.length} scheduled sessions across partner studios.
          </p>
        </header>

        <div className="class-grid">
          {classes.map((fitnessClass) => {
            const gym = gyms.find((item) => item.id === fitnessClass.gymId);
            const trainer = trainers.find(
              (item) => item.id === fitnessClass.trainerId,
            );
            return (
              <ClassCard
                key={fitnessClass.id}
                fitnessClass={fitnessClass}
                gymName={gym?.name ?? "Gym details unavailable"}
                trainerName={trainer?.name}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
