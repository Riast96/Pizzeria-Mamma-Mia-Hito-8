import { createContext, useContext, useEffect, useState } from "react";
import imagenHeader from "../assets/Header.jpg";
import { UserContext } from "./UserContext";

export const PizzaContext = createContext();


const PizzaProvider = ({ children }) => {

  const {token} = useContext(UserContext);

  // Estado del carrito de compras
  const [listaPizzas, setListaPizzas] = useState([]);

  // Cálculo del precio total del carrito
  const [totalPrecio, setTotalPrecio] = useState(0);

  useEffect(() => {
    const newTotal = listaPizzas
      .map((pizza) => pizza.price * pizza.count)
      .reduce((a, b) => a + b, 0);
    setTotalPrecio(newTotal);
  }, [listaPizzas]);

  // Estado de las pizzas disponibles
  const [pizzas, setPizzas] = useState([]);

  // Fetching pizzas from API
  useEffect(() => {
    async function fetchPizzas() {
      const url = "http://localhost:5000/api/pizzas";
      const response = await fetch(url);
      const data = await response.json();
      setPizzas(data);
    }
    fetchPizzas();
  }, []);

  // Función para añadir pizzas al carrito
  const meterPizza = (id) => {
    const pizzaEnCarrito = listaPizzas.find((pizza) => pizza.id === id);
    const encontrarPizza = pizzas.find((pizza) => pizza.id === id);
    const pizzaaAgregar = {
      id: encontrarPizza.id,
      name: encontrarPizza.name,
      price: encontrarPizza.price,
      count: 1,
      img: encontrarPizza.img,
    };

    if (pizzaEnCarrito) {
      return addPizza(pizzaEnCarrito);
    }
    setListaPizzas((prev) => [...prev, pizzaaAgregar]);
  };

  // Funciones para aumentar pizzas al carrito
  const addPizza = (pizza) => {
    setListaPizzas((prev) =>
      prev.map((p) => (p.id === pizza.id ? { ...p, count: p.count + 1 } : p)),
    );
  };

  // Función para restar pizzas del carrito
  const substractPizza = (pizza) => {
    if (pizza.count === 1) {
      const newPizzas = [...listaPizzas];
      newPizzas.splice(newPizzas.indexOf(pizza), 1);
      setListaPizzas(newPizzas);
    } else {
      setListaPizzas((prev) =>
        prev.map((p) => (p.id === pizza.id ? { ...p, count: p.count - 1 } : p)),
      );
    }
  };

  // Función para manejar el envío del carrito
  const handleCart = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/checkouts", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        pizzas: listaPizzas,
      }),
    });

    const data = await response.json();

    if (!token) {
      alert("¡Debes iniciar sesión para realizar un pedido!");
      return;
    } if (data.error) {
      alert(data.error);
      return;
    } alert("¡Gracias por tu compra! Tu pedido está en camino 🍕🚀");

  };

  return (
    <PizzaContext.Provider
      value={{
        listaPizzas,
        setListaPizzas,
        totalPrecio,
        imagenHeader,
        addPizza,
        substractPizza,
        pizzas,
        setPizzas,
        meterPizza,
        handleCart,
      }}
    >
      {children}
    </PizzaContext.Provider>
  );
};

export default PizzaProvider;
