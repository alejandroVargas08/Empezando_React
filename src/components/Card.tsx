import { Children, type PropsWithChildren, type ReactNode } from "react";
import CarBody from "./CarBody"

interface Props{
    //body: string;
    //head: string;
    //numero?: number,
    Children: ReactNode
}

function Card(props:PropsWithChildren<Props>) {

    const {children} = props

  return (
    <div className="card" style={{width:"350px"}}>
        

        {children}

    </div>
  )
}

export default Card