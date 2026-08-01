interface Props {
    title: string;
    text: string;
    Agregar:()=>void;
}

export function CarBody({title, text, Agregar}: Props) {
    
    return (
        <>
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{text}</p>


            <a className="btn btn-primary" 
                onClick={(e)=> {e.preventDefault(), Agregar();}} >
                    Go
            </a>
        </>
    )
}
export default CarBody