interface Props {
    title: string;
    text: string;
}

export function CarBody( props: Props) {
    const {title, text}= props;
    return (
        <>
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{text}</p>
            <a href="#" className="btn btn-primary">Go</a>
        </>
    )
}
export default CarBody