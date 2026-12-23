export interface Gym {
  id: number;
  name: string;
  slug: string;
  description: string;
  address: string;
  city: string;
  rating: number;
  priceRange: string;
  facilities: string[];
  image: string;
}

export interface FitnessClass {
  id: number;
  gymId: number;
  trainerId: number;
  name: string;
  description: string;
  category: string;
  difficulty: string;
  duration: number;
  price: number;
  capacity: number;
  bookedCount?: number;
  schedule: string;
  image: string;
}

export interface Trainer {
  id: number;
  gymId: number;
  name: string;
  speciality: string;
  bio: string;
  rating: number;
  image: string;
  certifications: string[];
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: "member" | "gym-admin";
  gymId?: number;
}
