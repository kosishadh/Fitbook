import { Link } from "react-router-dom";
import type { Gym } from "../types";

interface GymCardProps {
  gym: Gym;
}

export default function GymCard({ gym }: GymCardProps) {
  return (
    <article className="gym-card">
      <img
        src={`${import.meta.env.BASE_URL}${gym.image}`}
        alt={`${gym.name} gym interior`}
      />
      <h2>{gym.name}</h2>
      <p>{gym.city} · {gym.address}</p>
      <p>{gym.description}</p>
      <Link to={`/gyms/${gym.id}`}>View gym</Link>
    </article>
  );
}