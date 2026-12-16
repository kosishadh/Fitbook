import type {Gym, FitnessClass, Trainer} from '../types';

const DATA_URL = import.meta.env.BASE_URL + "data";

async function readJson<T>(fileName:string): Promise<T> {
    const response = await fetch(DATA_URL + "/"+fileName);

    if(!response.ok){
        throw new Error("Could not load "+fileName+" ("+response.status+")");
    }

    return response.json() as Promise<T>;
}

export const getGyms = () => readJson<Gym[]>("gyms.json");
export const getClasses = () => readJson<FitnessClass[]>("classes.json");
export const getTrainers = () => readJson<Trainer[]>("trainers.json");