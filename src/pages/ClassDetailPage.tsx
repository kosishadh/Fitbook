import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { getGyms, getTrainers } from "../services/dataService";
import { useClassStore } from "../store/classStore";
import type { Gym, Trainer } from "../types";

export default function ClassDetailPage() {
  const { id } = useParams<{ id: string }>();
  const classId = Number(id);

  const fitnessClass = useClassStore((state) =>
    state.classes.find((item) => item.id === classId),
  );
  const loadingClasses = useClassStore((state) => state.loading);
  const classError = useClassStore((state) => state.error);
  const fetchClasses = useClassStore((state) => state.fetchClasses);

  const [gym, setGym] = useState<Gym | null>(null);
  const [trainer, setTrainer] = useState<Trainer | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(true);
  const [detailsError, setDetailsError] = useState("");

  async function loadRelatedDetails() {
    setLoadingDetails(true);
    setDetailsError("");

    try {
      const [gyms, trainers] = await Promise.all([getGyms(), getTrainers()]);
      setGym(gyms.find((item) => item.id === fitnessClass?.gymId) ?? null);
      setTrainer(
        trainers.find((item) => item.id === fitnessClass?.trainerId) ?? null,
      );
    } catch {
      setDetailsError("Could not load the gym and trainer details.");
    } finally {
      setLoadingDetails(false);
    }
  }

  useEffect(() => {
    void fetchClasses();
  }, [fetchClasses]);

  useEffect(() => {
    if (fitnessClass) {
      void loadRelatedDetails();
    } else if (!loadingClasses && !classError) {
      setLoadingDetails(false);
    }
  }, [fitnessClass, loadingClasses, classError]);

  if (classError || detailsError) {
    return (
      <ErrorMessage
        message={classError || detailsError}
        onRetry={() => {
          void fetchClasses();
          if (fitnessClass) void loadRelatedDetails();
        }}
      />
    );
  }

  if (loadingClasses || loadingDetails) {
    return <LoadingSpinner />;
  }

  if (!fitnessClass) {
    return (
      <EmptyState
        title="Class not found"
        message="This class may have been removed or the link may be incorrect."
      />
    );
  }

  return (
    <article className="class-detail">
      <Link to="/classes">Back to classes</Link>
      <h1>{fitnessClass.title}</h1>
      <p>
        {fitnessClass.category} · {fitnessClass.level}
      </p>

      <dl>
        <dt>Gym</dt>
        <dd>{gym?.name ?? "Gym details unavailable"}</dd>

        <dt>Trainer</dt>
        <dd>{trainer?.name ?? "Trainer details unavailable"}</dd>

        <dt>Starts</dt>
        <dd>{new Date(fitnessClass.startsAt).toLocaleString()}</dd>

        <dt>Duration</dt>
        <dd>{fitnessClass.durationMinutes} minutes</dd>

        <dt>Capacity</dt>
        <dd>
          {fitnessClass.bookedCount} of {fitnessClass.capacity} booked
        </dd>
      </dl>

      <h2>About this class</h2>
      <p>{fitnessClass.description}</p>
    </article>
  );
}