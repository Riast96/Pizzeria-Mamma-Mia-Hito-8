import { useContext, useEffect, useState } from "react";
import { formatNumber } from "../helpers/formatNumber";
import Boton from "../components/Boton";
import "./Pizza.css";
import { Link, useParams } from "react-router-dom";
import { PizzaContext } from "../context/PizzaContext";

const Pizza = () => {

  const {id} = useParams();

  const { meterPizza } = useContext(PizzaContext);
  
  const [pizza, setPizza] = useState([]);

  useEffect(() => {
    async function fetchPizza() {
      const url = `http://localhost:5000/api/pizzas/${id}`;
      const response = await fetch(url);
      const data = await response.json();
      setPizza(data);
    }
    fetchPizza();
  }, []);

  return (
    <div className="pizzaContainer">
      <div className="pizzaInfo">
        <div className="datosPizza">
          <h3 className="nombrePizza">Pizza {pizza.name}</h3>
          <h2>Precio: {`$${formatNumber(Number(pizza.price))}`}</h2>
        </div>
        <div className="ingredientesPizza">
          <h4>Ingredientes:</h4>
          <div className="Ingredientes">
            {pizza.ingredients &&
              pizza.ingredients.map((ingredient, index) => {
                return <li key={index}>{ingredient}</li>;
              })}
          </div>
        </div>
        <div className="imgPizza">
          <img src={pizza.img} alt="" />
        </div>
        <div className="pizzaDescription">
          <h4>{pizza.desc}</h4>
        </div>
        <div className="botonesPizza">
          <Link to="/" className="linkCard">← Volver</Link>
          <Boton id="add" texto="Añadir 🛒" onClick={() => meterPizza(pizza.id)}></Boton>
        </div>
      </div>
    </div>
  );
};

export default Pizza;
