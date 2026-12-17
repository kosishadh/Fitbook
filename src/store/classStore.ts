import{create} from "zustand";
import type {FitnessClass} from "../types";
import {getClasses} from "../services/dataService";

interface ClassState{
    classes:FitnessClass[];
    loading: boolean;
    error: string;
    hasFetched: boolean;
    fetchClasses: ()=> Promise<void>;
    addClass:(item:FitnessClass)=>void;
    updateClass:(item:FitnessClass)=>void;
    removeClass:(id:number)=>void;
}

export const useClassStore = create<ClassState>((set,get)=>({
    classes:[],
    loading:false,
    error:"",
    hasFetched:false,
    fetchClasses:async () =>{
        if(get().hasFetched || get().loading)return;
        set({loading:true,error:""});
        try{
            const classes = await getClasses();
            set({classes, loading:false, hasFetched:true});
        }
        catch{
            set({error:"Could not load classes.",loading:false});
        }
    },
    addClass:(item) => set((s)=>({classes:[....s.classes,item]})),
    updateClass:(item)=>
        set((s)=>({
            classes:s.classes.map((c)=> (c.id === item.id? item:c)),
        })),
    removeClass: (id)=>
        set((s)=>({classes:s.classes.filter((c) =>c.id !== id)  })),     
}));