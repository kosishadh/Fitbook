import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import ClassCard from "../components/ClassCard";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import MediaBox from "../components/MediaBox";
import TrainerCard from "../components/TrainerCard";
import { useDirectoryData } from "../hooks/useDirectoryData";
import { useClassStore } from "../store/classStore";

export default function GymDetailPage() {
  const { id } = useParams<{ id: string }>();
  const gymId = Number(id);

  const {
    gyms,
    trainers: allTrainers,
    loading: loadingDirectory,
    error: directoryError,
    retry: retryDirectory,
  } = useDirectoryData();

  const classes = useClassStore((state) => state.classes);
  const classLoading = useClassStore((state) => state.loading);
  const classError = useClassStore((state) => state.error);
  const fetchClasses = useClassStore((state) => state.fetchClasses);

  useEffect(() => {
    void fetchClasses();
  }, [fetchClasses]);

  if (directoryError || classError) {
    return (
      <div className="container">
        <ErrorMessage
          message={directoryError || classError}
          onRetry={() => {
            retryDirectory();
            void fetchClasses();
          }}
        />
      </div>
    );
  }

  if (loadingDirectory || classLoading) {
    return (
      <div className="container">
        <LoadingSpinner />
      </div>
    );
  }

  const gym = gyms.find((item) => item.id === gymId) ?? null;

  if (!gym) {
    return (
      <div className="container">
        <EmptyState
          title="Gym not found"
          message="This gym may have been removed or the link may be incorrect."
        />
      </div>
    );
  }

  const trainers = allTrainers.filter((trainer) => trainer.gymId === gym.id);
  const gymClasses = classes.filter((item) => item.gymId === gym.id);

  return (
    <div className="container detail-page">
      <Link to="/gyms" className="back-link">
        <span aria-hidden="true">←</span>
        <span>Back to gyms</span>
      </Link>

      <article className="detail-card">
        <MediaBox
          className="detail-hero-media"
          src={`${import.meta.env.BASE_URL}${gym.image}`}
          alt={`${gym.name} gym interior`}
        />
        <div className="detail-body">
          <div className="card-meta-row">
            <span className="pill-badge">{gym.city}</span>
            <span className="rating-badge">
              <span className="rating-star" aria-hidden="true">★</span>
              <span>{gym.rating.toFixed(1)}</span>
            </span>
          </div>

          <h1 className="detail-title">{gym.name}</h1>
          <p className="detail-subtitle">
            {gym.address}, {gym.city} · {gym.priceRange}
          </p>
          <p className="detail-description">{gym.description}</p>

          <dl className="detail-specs">
            <div className="detail-spec-item">
              <dt>Location</dt>
              <dd>
                {gym.address}, {gym.city}
              </dd>
            </div>
            <div className="detail-spec-item">
              <dt>Price range</dt>
              <dd>{gym.priceRange}</dd>
            </div>
            <div className="detail-spec-item">
              <dt>Trainers</dt>
              <dd>{trainers.length}</dd>
            </div>
            <div className="detail-spec-item">
              <dt>Classes</dt>
              <dd>{gymClasses.length}</dd>
            </div>
          </dl>

          <div className="page-section" style={{ paddingBottom: 0 }}>
            <h2 className="section-title">Facilities</h2>
            {gym.facilities.length > 0 ? (
              <ul className="facility-list">
                {gym.facilities.map((facility) => (
                  <li key={facility} className="pill-badge">
                    {facility}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="section-subtitle">
                Facility details are not available.
              </p>
            )}
          </div>
        </div>
      </article>

      <section className="page-section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Trainers</h2>
            <p className="section-subtitle">Coaches based at {gym.name}.</p>
          </div>
        </div>

        {trainers.length > 0 ? (
          <div className="trainer-grid">
            {trainers.map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} gym={gym} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No trainers listed"
            message="This gym does not have trainer details yet."
          />
        )}
      </section>

      <section className="page-section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Classes</h2>
            <p className="section-subtitle">
              Sessions currently scheduled at {gym.name}.
            </p>
          </div>
        </div>

        {gymClasses.length > 0 ? (
          <div className="class-grid">
            {gymClasses.map((fitnessClass) => {
              const trainer = trainers.find(
                (item) => item.id === fitnessClass.trainerId,
              );
              return (
                <ClassCard
                  key={fitnessClass.id}
                  fitnessClass={fitnessClass}
                  gymName={gym.name}
                  trainerName={trainer?.name}
                />
              );
            })}
          </div>
        ) : (
          <EmptyState
            title="No classes listed"
            message="This gym does not have classes available yet."
          />
        )}
      </section>
    </div>
  );
}
