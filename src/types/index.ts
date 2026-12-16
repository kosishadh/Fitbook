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
    title: string;
    category: string;
    level: string;
    startsAt: string;
    durationMinutes: number;
    capacity: number;
    bookedCount: number;
    description: string;
}

export interface Trainer {
    id: number;
    gymId: number;
    name: string;
    speciality: string;
    bio: string;
    rating: string;
    image: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    role: "member" | "gym-admin"
    gymId?: number;
}