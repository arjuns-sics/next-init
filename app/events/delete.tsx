"use client"
import { useFormStatus } from "react-dom";
import {useActionState,useEffect} from "react"
import {deleteEvent} from "./actions"
function DeleteButton({id}: {id: number}) {
    // const {pending} = useFormStatus();
    const [state,action,isPending] = useActionState(() => deleteEvent(id), null)
    function handleDelete(){
        action();

    }
    useEffect(()=>{
        if(state){
            alert("deleted successfully")
        }
    },[state])

    return (
        <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 disabled:opacity-50" type="submit" disabled={isPending}>{isPending?"deleting...":"delete"}</button>
    )
}
export default DeleteButton;