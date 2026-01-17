import connect from "../../../lib/db";
import zod from "zod"
import {createContact} from "../../../lib/contact"
async function saveForm(formData: FormData){
    "use server";
    try{
    await connect();
    } catch(error){
        console.log("DB connection error",error);
        return;
    }
    const formSchema = zod.object({
        name: zod.string().min(1),
        email: zod.email(),
        message: zod.string().min(1),
    })
    const formObj = Object.fromEntries(formData.entries());
    try{
        const parsed = formSchema.parse(formObj);
        await createContact(parsed);
    } catch(error){
        if(error instanceof zod.ZodError){
            console.log(error.issues);
        } else {
            console.log("Unknown error",error);
        }
    }
}
export default function Form(){
    return (
        <form action={saveForm}>
                <label htmlFor="name">Your Name:</label><br/>
                <input className="border border-white" type="text" id="name" name="name" /><br/>
                <label htmlFor="email">Your Email:</label><br/>
                <input className="border border-white" type="email" id="email" name="email" /><br/>
                <label htmlFor="message">Your Message:</label><br/>
                <textarea className="border border-white" id="message" name="message" rows={4} cols={50} /><br/>
                <button className="border border-white" type="submit">Send</button>
            </form>
    )
}