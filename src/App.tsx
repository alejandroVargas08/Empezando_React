import "./App.css";
import Card from "./components/Card";
import CardBody from "./components/CarBody";
import Titulo from "./Titulo";

function App() {
  return (
    <>
      <Titulo />
      {/*<Card 
        body={"Hola Mundo"}
        head={"Hola Head"} 
        numero={2} />*/}
        <Card>
        <CardBody
        tittle = {"Hola MANO"}
        text= {"Cuerpo del Sauu"}
        </Card>
    </>
  );
}

export default App;