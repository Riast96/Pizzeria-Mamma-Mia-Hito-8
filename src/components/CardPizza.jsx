import { NavLink } from "react-router-dom";
import { formatNumber } from "../helpers/formatNumber";
import Boton from "./Boton";
import "./CardPizza.css";
import { useContext } from "react";
import { PizzaContext } from "../context/PizzaContext";

const CardPizza = (props) => {  

  const { meterPizza } = useContext(PizzaContext);

  return (
    <>
      <div className="card">
        <div className="card-img">
          <img src={props.img} alt="" />
        </div>
        <h3 className="titulo">Pizza {props.name}</h3>
        <div className="ingredientes">
          <h4>Ingredientes:</h4>
          <div className="listaIngredientes">
          {props.ingredients.map((ingredients, index) => {
            return(
              <li key={index}>{ingredients}</li>
            )
          })}
          </div>
        </div>
        <div className="precio">
          <h2>Precio: ${formatNumber(props.price)}</h2>
          <div className="botones-precio">
            <NavLink to={`/pizza/${props.id}`} className="verMas linkCard">Ver más 👀</NavLink>
            <Boton id="add" texto="Añadir 🛒" onClick={() => meterPizza(props.id)}></Boton>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardPizza;
