import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import MediaBox from "../components/MediaBox";
import { useDirectoryData } from "../hooks/useDirectoryData";
import { useClassStore } from "../store/classStore";

export default function ClassDetailPage() {
  const { id } = useParams<{ id: string }>();
  const classId = Number(id);

  const fitnessClass = useClassStore((state) =>
    state.classes.find((item) => item.id === classId),
  );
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

  if (!fitnessClass) {
    return (
      <div className="container">
        <EmptyState
          title="Class not found"
          message="This class may have been removed or the link may be incorrect."
        />
      </div>
    );
  }

  const gym = gyms.find((item) => item.id === fitnessClass.gymId) ?? null;
  const trainer =
    trainers.find((item) => item.id === fitnessClass.trainerId) ?? null;
  const booked = fitnessClass.bookedCount ?? 0;
  const spotsLeft = Math.max(0, fitnessClass.capacity - booked);

  return (
    <div className="container detail-page">
      <Link to="/classes" className="back-link">
        <span aria-hidden="true">←</span>
        <span>Back to classes</span>
      </Link>

      <article className="detail-card">
        <MediaBox
          className="detail-hero-media"
          src={`${import.meta.env.BASE_URL}${fitnessClass.image}`}
          alt={fitnessClass.name}
        />
        <div className="detail-body">
          <div className="card-meta-row">
            <span className="pill-badge">
              {fitnessClass.category} · {fitnessClass.difficulty}
            </span>
            <span className="price-tag">NPR {fitnessClass.price}</span>
          </div>

          <h1 className="detail-title">{fitnessClass.name}</h1>
          <p className="detail-subtitle">
            {gym ? `${gym.name} (${gym.address}, ${gym.city})` : "Studio"}
            {trainer ? ` · Led by ${trainer.name}` : ""}
          </p>

          <dl className="detail-specs">
            <div className="detail-spec-item">
              <dt>Gym</dt>
              <dd>
                {gym ? (
                  <Link to={`/gyms/${gym.id}`} className="card-link">
                    {gym.name}
                  </Link>
                ) : (
                  "Gym details unavailable"
                )}
              </dd>
            </div>
            <div className="detail-spec-item">
              <dt>Trainer</dt>
              <dd>{trainer?.name ?? "Trainer details unavailable"}</dd>
            </div>
            <div className="detail-spec-item">
              <dt>Schedule</dt>
              <dd>{fitnessClass.schedule}</dd>
            </div>
            <div className="detail-spec-item">
              <dt>Duration</dt>
              <dd>{fitnessClass.duration} minutes</dd>
            </div>
            <div className="detail-spec-item">
              <dt>Price</dt>
              <dd>NPR {fitnessClass.price}</dd>
            </div>
            <div className="detail-spec-item">
              <dt>Availability</dt>
              <dd>
                {spotsLeft} of {fitnessClass.capacity} spots left
              </dd>
            </div>
          </dl>

          <div className="page-section" style={{ paddingBottom: 0 }}>
            <h2 className="section-title">About this class</h2>
            <p className="detail-description">{fitnessClass.description}</p>
          </div>
        </div>
      </article>
    </div>
  );
}
