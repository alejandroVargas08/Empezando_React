import "./App.css";
import Card from "./components/Card";
import Titulo from "./Titulo";
import List from "./components/List";
import CarBody from "./components/CarBody";

function App() {
  const data = [
    "Goku",
    "Vegueta",
    "Patineta",
    "Sergio en mogueta",
    "Maseta",
  ];

  return (
    <>
    
      <Titulo />
      <Card>
        <CarBody
        title={"Hola carbody"}
        text={"cuerpo del cARBOY"}
        />
        <List data={data} />
      </Card>
    </>
  );
}

export default App;