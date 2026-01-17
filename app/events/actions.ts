 "use server"
import {revalidatePath} from "next/cache"
 type EventData = {
    id:number,
    title:string,
    description:string
}

const data:EventData[]  = [{
    id:1,
    title:"Event 1",
    description:"Event information here"
},{
    id:2,
    title:"Event 2",
    description:"Event information here"
},{
    id:3,
    title:"Event 3",
    description:"Event information here"
}]


export const fetchEvents = async ():Promise<EventData[]>=>{
    return data;
}

export const createEvent = async (newEvent:Omit<EventData,"id">):Promise<EventData>=>{
    const newId = data.length + 1;
    const event:EventData = {id:newId,...newEvent};
    data.push(event);
    return event;
}

export const deleteEvent = async (id:number):Promise<boolean>=>{
    const index = data.findIndex((event)=>event.id === id);
    if(index === -1){
        return false
    }
    data.splice(index,1);
    revalidatePath("/events");
    return true;
}