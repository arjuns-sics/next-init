import {createEvent,fetchEvents,deleteEvent} from "./actions"
import DeleteButton from "./delete"
type Event = {
    id:number,
    title:string,
    description:string
}


export default async function Events(){
    const events = await fetchEvents()
    return (
        <main>
            <h1 className="text-bold text-xl">Events</h1>
            <div className="flex flex-col">
                {events.map((event)=>(<EventCard key={event.id} {...event}/>))}
            </div>
        </main>
    )
}

const EventCard = ({id,title,description}:Event)=>{
    return (
        <div className="border max-w-xl">
            <h3>{title}</h3>
            <p>{description}</p>
          
            <DeleteButton id={id}/>
          
        </div>
    )
}