import { use, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ClassCard from "../components/ClassCard";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import TrainerCard from "../components/TrainerCard";
import { getGyms, getTrainers } from "../services/dataService";
import { useClassStore } from "../store/classStore";
import type { Gym, Trainer } from "../types";

export default function GymDetailPage() {
  const{id} = useParams<{id:string}>();
  const gymId = Number(id);
  const[gym,setGym] = useState<Gym | null>(null);
  const[trainers,setTrainers] = useState<Trainer[]>([]);
  const[loadingGymData,setLoadingGymData] = useState(true);
  const[gymError,setGymError] = useState("");
  const classes = useClassStore((state)=>state.classes);
  const classLoading = useClassStore((state)=>state.loading);
  const classError = useClassStore((state)=>state.error);
  const fetchClasses = useClassStore((state)=>state.fetchClasses);

  async function loadGymData() {
    setLoadingGymData(true);
    setGymError("");

    try{
      const[allGyms, allTrainers] = await Promise.all([
        getGyms(),
        getTrainers(),
      ]);

      setGym(allGyms.find((item)=>item.id===gymId)??null);
      setTrainers(allTrainers.filter((trainer)=>trainer.gymId === gymId));
    }

    catch{
      setGymError("Could not load this gym's details.")
    }

    finally{
      setLoadingGymData(false);
    }
  }

  useEffect(()=>{
    void loadGymData();
    void fetchClasses();
  }[gymId,fetchClasses]);

  if(gymError || classError){
    return(
      <ErrorMessage message={gymError||classError} onRetry={()=>{
        void loadGymData();
        void fetchClasses();
      }}
      />
    );
  }

  if(loadingGymData||classLoading){
    return <LoadingSpinner/>;
  }

  if(!gym){
    return(
      <EmptyState
        title="Gym not found"
        message="This gym may have been removed or the link may be incorrect."
      />
      );
  }

  const gymClasses = classes.filter((item)=>item.gymId===gym.id);

  return(
    <main className="gym-detail">
      <Link to="/gyms"> Back to Gym</Link>
      <section>
       <img
          src={`${import.meta.env.BASE_URL}${gym.image}`}
          alt={`${gym.name} gym interior`}
        />
        <h1>{gym.name}</h1>
        <p>{gym.address}, {gym.city}</p>
        <p>{gym.description}</p>
        <p>Rating: {gym.rating}</p>

        <h2>Facilities</h2>
        {gym.facilities.length > 0 ? (
          <ul>
            {gym.facilities.map((facility) => (
              <li key={facility}>{facility}</li>
            ))}
          </ul>
        ) : (
          <p>Facility details are not available.</p>
        )}
      </section>

      <section>
        <h2>Trainers</h2>
        {trainers.length > 0 ? (
          <div className="trainer-grid">
            {trainers.map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} gym={gym} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No trainers listed"
            message="This gym does not have trainer details yet."
          />
        )}
      </section>

      <section>
        <h2>Classes</h2>
        {gymClasses.length > 0 ? (
          <div className="class-grid">
            {gymClasses.map((fitnessClass) => (
              <ClassCard
                key={fitnessClass.id}
                fitnessClass={fitnessClass}
                gymName={gym.name}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No classes listed"
            message="This gym does not have classes available yet."
          />
        )}
      </section>
    </main>
  )

}
