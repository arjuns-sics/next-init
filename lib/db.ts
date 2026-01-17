import mongoose from "mongoose";
import env from "./env";
const connect = async ()=>{
    if(mongoose.connections[0].readyState){
        console.log("already connected");
        return;
    }
    await mongoose.connect(env.MONGODB_URI);
    console.log("connected to mongodb");
}

export default connect;