import type { Gym, Trainer } from "../types";

interface TrainerCardProps {
  trainer: Trainer;
  gym: Gym | undefined;
}

export default function TrainerCard({ trainer, gym }: TrainerCardProps) {
  return (
    <article className="trainer-card">
      <img
        src={`${import.meta.env.BASE_URL}${trainer.image}`}
        alt={`Portrait of ${trainer.name}`}
      />
      <h2>{trainer.name}</h2>
      <p>{trainer.speciality}</p>
      <p>{gym ? `Trainer at ${gym.name}` : "Gym information unavailable"}</p>
      <p>{trainer.bio}</p>
    </article>
  );
}