export default async function NameDetails({params}: {params: Promise<{name:string[]}>}) {
    let nameval = (await params).name
    return (
        <div>
            <h1>name details page </h1>
            {nameval.map((n,i)=>(
                <p key={i}>{n}</p>
            ))}
        </div>
    )
}