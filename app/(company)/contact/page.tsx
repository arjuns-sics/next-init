import Form from "./form"
export default function Contact(){
    return (
        <div>
            <h1 className="text-xl">Contact Page</h1>
            <div id="company-info">
                <p>Company Name: Example Corp</p>
                <p>Email: example@example.com</p>
                <p>Phone: +1-234-567-8900</p>
            </div>
            <Form/>
        </div>
    )
}