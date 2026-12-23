import { Link } from "react-router-dom";
import type { Gym, Trainer } from "../types";
import MediaBox from "./MediaBox";

interface TrainerCardProps {
  trainer: Trainer;
  gym: Gym | undefined;
  imagePosition?: string;
}

export default function TrainerCard({
  trainer,
  gym,
  imagePosition,
}: TrainerCardProps) {
  return (
    <article className="trainer-card" data-trainer-id={trainer.id}>
      <MediaBox
        className="card-media card-media--trainer"
        src={`${import.meta.env.BASE_URL}${trainer.image}`}
        alt={`Portrait of ${trainer.name}`}
        objectPosition={imagePosition}
      />
      <div className="card-body">
        <div className="card-meta-row">
          <span className="pill-badge">{trainer.speciality}</span>
          <span className="rating-badge" aria-label={`Rated ${trainer.rating} out of 5`}>
            <span className="rating-star" aria-hidden="true">★</span>
            <span>{trainer.rating.toFixed(1)}</span>
          </span>
        </div>

        <h3 className="card-title">{trainer.name}</h3>
        <p className="card-subtitle">
          {gym ? `${gym.name} · ${gym.address}` : "Gym information unavailable"}
        </p>
        <p className="card-description">{trainer.bio}</p>

        {gym && (
          <div className="card-footer">
            <span className="card-subtitle">{gym.city}</span>
            <Link to={`/gyms/${gym.id}`} className="card-link">
              View gym
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
