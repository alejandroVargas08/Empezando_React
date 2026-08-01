import { useState } from "react";

type Props = {
    data: string[];
}

function List({ data }: Props) {
    const [estadoInicial, cambioEstao] =useState(0)

    const handleClick = (e: string, i: number) => {
        console.log({e})
        cambioEstao(i)
    }

    return (
        <ul className="list-group">
            {data.map((elemento, i) => (
                <li 
                    onClick={()=> handleClick(elemento, i)}
                    key={elemento}
                    className={`list-group-item ${estadoInicial == i ? 'active': '' }`}>
                    Hola {elemento}
                </li>
            ))}
        </ul>
    )
}
export default List