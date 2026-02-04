import CardPizza from "../components/CardPizza";
import Header from "../components/Header";
import { PizzaContext } from "../context/PizzaContext";
import "./Home.css";
import { useContext } from "react";

const Home = () => {

  const { imagenHeader, pizzas } = useContext(PizzaContext);

  return (
    <>
      <Header
        fondo={imagenHeader}
        titulo="¡Pizzería Mamma Mia!"
        descripcion="¡Tenemos las mejores pizzas que podrás encontrar!"
      />
      <div className="pizzas">
        {pizzas.map((pizza) => {
          return (
            <CardPizza
              name={pizza.name}
              price={pizza.price}
              ingredients={pizza.ingredients}
              img={pizza.img}
              key={pizza.id}
              id={pizza.id}
            />
          );
        })}
      </div>
    </>
  );
};

export default Home;
