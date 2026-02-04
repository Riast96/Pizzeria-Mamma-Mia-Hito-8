import { useContext } from "react";
import { formatNumber } from "../helpers/formatNumber";
import { PizzaContext } from "../context/PizzaContext";
import "./Cart.css";

const Cart = () => {
  const { listaPizzas, addPizza, substractPizza, handleCart } = useContext(PizzaContext);

  const isBtnVisible = listaPizzas.length === 0 ? "none" : "block";

  

  return (
    <div className="cart">
      <h2>Detalles del pedido:</h2>
      <table className="listaPizzas">
        <tbody>
          {listaPizzas.length === 0 ? (
            <tr className="textoVacio">
              <td>
                <h2>El carrito está vacío</h2>
              </td>
            </tr>
          ) : (
            listaPizzas.map((pizza) => (
              <tr className="itemPizza" key={pizza.id}>
                <td>
                  <div className="imgPizzaContainer">
                    <img src={pizza.img} alt={`Pizza ${pizza.name}`} />
                  </div>
                </td>
                <td>
                  <div className="nombrePizza">
                    <h4>Pizza {pizza.name}</h4>
                  </div>
                </td>
                <td>
                  <div className="precioPizza">
                    <h4>${formatNumber(pizza.price)}</h4>
                  </div>
                </td>
                <td>
                  <div className="botones">
                    <button
                      className="btnMinus"
                      onClick={() => substractPizza(pizza)}
                    >
                      -
                    </button>
                    <p>{pizza.count}</p>
                    <button className="btnPlus" onClick={() => addPizza(pizza)}>
                      +
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
          <tr className="totalPizzas">
            <td className="textoTotal">
              <h2>Total:</h2>
            </td>
            <td className="precioTotal">
              <h2>
                $
                {formatNumber(
                  listaPizzas.reduce(
                    (total, pizza) => total + pizza.price * pizza.count,
                    0,
                  ),
                )}
              </h2>
            </td>
          </tr>
        </tbody>
      </table>
      <button
        type="button"
        className="btnPagar"
        style={{ display: `${isBtnVisible}` }}
        onClick={(e) => handleCart(e)}
      >
        Realizar pedido
      </button>
    </div>
  );
};

export default Cart;
