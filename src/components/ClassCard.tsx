import { Link } from "react-router-dom";
import type { FitnessClass } from "../types";

interface ClassCardProps {
  fitnessClass: FitnessClass;
  gymName: string;
}

export default function ClassCard({
  fitnessClass,
  gymName,
}: ClassCardProps) {
  return (
    <article className="class-card">
      <p>{gymName}</p>
      <h2>{fitnessClass.title}</h2>
      <p>{fitnessClass.category} · {fitnessClass.level}</p>
      <p>{fitnessClass.durationMinutes} minutes</p>
      <Link to={`/classes/${fitnessClass.id}`}>View class</Link>
    </article>
  );
}