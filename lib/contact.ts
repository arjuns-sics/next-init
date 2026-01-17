import {FormModel,type FormType} from "./models/form"

function createContact(formDetails:FormType){
    return FormModel.create(formDetails);
}

function getContact(){
    return FormModel.find()
}

export {createContact,getContact};