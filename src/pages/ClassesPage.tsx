import { useEffect, useState } from "react";
import ClassCard from "../components/ClassCard";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { getGyms } from "../services/dataService";
import { useClassStore } from "../store/classStore";
import type { Gym } from "../types";

export default function ClassesPage() {
  const classes = useClassStore((state)=> state.classes);
  const loadingClasses = useClassStore((state)=>state.loading);
  const classError = useClassStore((state)=> state.error);
  const fetchClasses = useClassStore((state)=>state.fetchClasses);
  const [gyms,setGyms] = useState<Gym[]>([]);
  const [loadingGyms,setLoadingGyms]=useState(true);
  const [gymError,setGymError]=useState("");

  async function loadGyms() {
    setLoadingGyms(true);
    setGymError("");
    
    try{
      setGyms(await getGyms());
    }
    catch{
      setGymError("Could not load gym details.");
    }
    finally{
      setLoadingGyms(false);
    }
  }

  useEffect(()=>{
    void fetchClasses();
    void loadGyms();
  },[fetchClasses])

  if(classError||gymError){
    return(
      <ErrorMessage
        message={classError||gymError}
        onRetry={()=>{
          void fetchClasses();
          void loadGyms();
        }}
        />
    );
  }

  if(loadingClasses||loadingGyms){
    return<LoadingSpinner/>;
  }

  if(classes.length === 0 ){
    return(
      <EmptyState title="No classes available"
        message="Please check back later"/>
    );
  }

  return(
    <section>
      <h1>Fitness Classes</h1>
      <div className="class-grid">
        {classes.map((fitnessClass)=>{
          const gym = gyms.find((item)=>item.id===fitnessClass.gymId);
          return (
            <ClassCard
              key={fitnessClass.id}
              fitnessClass={fitnessClass}
              gymName={gym?.name ?? "Gym details unavailable"}
            />
          );
        })}
      </div>
    </section>
  )

}
