import { useEffect } from "react";
import { Link } from "react-router-dom";
import ClassCard from "../components/ClassCard";
import ErrorMessage from "../components/ErrorMessage";
import GymCard from "../components/GymCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { useDirectoryData } from "../hooks/useDirectoryData";
import { useClassStore } from "../store/classStore";

export default function HomePage() {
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

  const featuredGyms = gyms.slice(0, 3);
  const featuredClasses = classes.slice(0, 3);

  return (
    <>
      <section className="hero-band">
        <div className="container hero-grid">
          <div>
            <h1 className="hero-title">
              Train across Kathmandu and Lalitpur with one pass.
            </h1>
            <p className="hero-subtitle">
              Discover strength, HIIT, yoga, cycling, and Pilates studios in
              Kupondole, Gothatar, Jhamsikhel, and Patan. Transparent NPR
              pricing and instant class discovery.
            </p>
            <div className="hero-actions">
              <Link to="/gyms" className="btn btn-primary">
                <span>Explore gyms</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/classes" className="btn btn-secondary">
                Browse classes
              </Link>
            </div>
          </div>

          <div
            className="hero-media"
            role="img"
            aria-label="FitBook Kathmandu and Lalitpur studio pass preview"
          />
        </div>
      </section>

      {directoryError || classError ? (
        <div className="container">
          <ErrorMessage
            message={directoryError || classError}
            onRetry={() => {
              retryDirectory();
              void fetchClasses();
            }}
          />
        </div>
      ) : loadingDirectory || loadingClasses ? (
        <div className="container">
          <LoadingSpinner />
        </div>
      ) : (
        <>
          <section className="page-section">
            <div className="container">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Featured gyms</h2>
                  <p className="section-subtitle">
                    Top-rated studios across Lalitpur and Kathmandu.
                  </p>
                </div>
                <Link to="/gyms" className="section-link">
                  View all {gyms.length} gyms
                </Link>
              </div>

              <div className="gym-grid">
                {featuredGyms.map((gym) => (
                  <GymCard key={gym.id} gym={gym} />
                ))}
              </div>
            </div>
          </section>

          <section className="page-section">
            <div className="container">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Featured classes</h2>
                  <p className="section-subtitle">
                    Upcoming sessions with live spot availability.
                  </p>
                </div>
                <Link to="/classes" className="section-link">
                  View full schedule
                </Link>
              </div>

              <div className="class-grid">
                {featuredClasses.map((fitnessClass) => {
                  const gym = gyms.find((item) => item.id === fitnessClass.gymId);
                  const trainer = trainers.find(
                    (item) => item.id === fitnessClass.trainerId,
                  );

                  return (
                    <ClassCard
                      key={fitnessClass.id}
                      fitnessClass={fitnessClass}
                      gymName={gym?.name ?? "Studio"}
                      trainerName={trainer?.name}
                    />
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
