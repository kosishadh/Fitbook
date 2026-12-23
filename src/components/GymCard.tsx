import { Link } from "react-router-dom";
import type { Gym } from "../types";
import MediaBox from "./MediaBox";

interface GymCardProps {
  gym: Gym;
}

export default function GymCard({ gym }: GymCardProps) {
  const highlightTag = gym.facilities[0] ?? "Fitness Studio";

  return (
    <article className="gym-card">
      <MediaBox
        className="card-media"
        src={`${import.meta.env.BASE_URL}${gym.image}`}
        alt={`${gym.name} gym interior`}
      />
      <div className="card-body">
        <div className="card-meta-row">
          <span className="pill-badge">{highlightTag}</span>
          <span className="rating-badge" aria-label={`Rated ${gym.rating} out of 5`}>
            <span className="rating-star" aria-hidden="true">★</span>
            <span>{gym.rating.toFixed(1)}</span>
          </span>
        </div>

        <h3 className="card-title">{gym.name}</h3>
        <p className="card-subtitle">
          {gym.address}, {gym.city}
        </p>
        <p className="card-description">{gym.description}</p>

        <div className="card-footer">
          <span className="card-price">{gym.priceRange}</span>
          <Link to={`/gyms/${gym.id}`} className="card-link">
            View profile
          </Link>
        </div>
      </div>
    </article>
  );
}
