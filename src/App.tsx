import "./App.css";
import Card from "./components/Card";
import Titulo from "./Titulo";
import List from "./components/List";
import CarBody from "./components/CarBody";
import { useState } from "react";

function App() {
  
  const [data, setList] =useState ([
    "Goku",
    "Vegueta",
    "Patineta",
    "Sergio en monogueta",
    "Maseta",
  ]);

  const agregrarCosas= () =>{
    setList([...data, "Puerco", "Sucio"]);
  };

  return (
    <>
    
      <Titulo />
      <Card>
        <CarBody
        title={"Hola carbody"}
        text={"cuerpo del cARBOY"}
        Agregar={agregrarCosas}
        />
        <List data={data} />
      </Card>
    </>
  );
}

export default App;