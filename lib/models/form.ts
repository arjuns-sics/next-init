import mongoose from "mongoose"

const formSchema = new mongoose.Schema({
    name: {type:String,required:true},
    email: {type:String,required:true},
    message: {type:String,required:true},
})

export type FormType = mongoose.InferSchemaType<typeof formSchema>;

export const FormModel = mongoose.models.Form || mongoose.model("Form",formSchema);