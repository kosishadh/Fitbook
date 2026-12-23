import { Link } from "react-router-dom";
import type { FitnessClass } from "../types";

interface ClassCardProps {
  fitnessClass: FitnessClass;
  gymName: string;
  trainerName?: string;
}

export default function ClassCard({
  fitnessClass,
  gymName,
  trainerName,
}: ClassCardProps) {
  const booked = fitnessClass.bookedCount ?? 0;
  const spotsLeft = Math.max(0, fitnessClass.capacity - booked);
  const isFull = spotsLeft === 0;
  const fillPercent =
    fitnessClass.capacity > 0
      ? Math.min(100, Math.round((booked / fitnessClass.capacity) * 100))
      : 0;

  return (
    <article className="class-card">
      <div className="card-body">
        <div className="card-meta-row">
          <span
            className={isFull ? "pill-badge pill-badge--danger" : "pill-badge"}
          >
            {isFull ? "Full" : fitnessClass.difficulty}
          </span>
          <span className="price-tag">NPR {fitnessClass.price}</span>
        </div>

        <h3 className="card-title">{fitnessClass.name}</h3>
        <p className="card-subtitle">
          {trainerName ? `${gymName} · ${trainerName}` : gymName}
        </p>
        <p className="card-schedule">
          {fitnessClass.schedule} · {fitnessClass.duration} min
        </p>

        <div className="capacity-block">
          <div className="capacity-row">
            <span className="capacity-left">
              {spotsLeft} {spotsLeft === 1 ? "spot" : "spots"} left
            </span>
            <span className="capacity-count">
              {booked}/{fitnessClass.capacity}
            </span>
          </div>
          <div className="capacity-bar-track" aria-hidden="true">
            <div
              className={
                isFull
                  ? "capacity-bar-fill capacity-bar-fill--full"
                  : "capacity-bar-fill"
              }
              style={{ width: `${fillPercent}%` }}
            />
          </div>
        </div>

        <div className="card-footer">
          <Link
            to={`/classes/${fitnessClass.id}`}
            className={
              isFull ? "btn btn-outline btn-full" : "btn btn-primary btn-full"
            }
          >
            View class
          </Link>
        </div>
      </div>
    </article>
  );
}
