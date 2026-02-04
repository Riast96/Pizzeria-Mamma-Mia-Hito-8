import { Link, Navigate, NavLink } from "react-router-dom";
import { formatNumber } from "../helpers/formatNumber";
import "./Navbar.css";
import { useContext } from "react";
import { PizzaContext } from "../context/PizzaContext";
import { UserContext } from "../context/UserContext";

const Navbar = () => {
  const { totalPrecio } = useContext(PizzaContext);
  const { token, logOut } = useContext(UserContext);

  const setActiveClass = ({ isActive }) => (isActive ? "active" : "");



  return (
    <nav>
      <h3>Pizzería Mamma Mia!</h3>
      <NavLink to="/" className={`${setActiveClass} homePage link`}>🍕 Home</NavLink>
      {token ? (
        <>
          <NavLink to="/profile" className={`${setActiveClass}profilePage link`}>🔓 Profile</NavLink>
          <Link to="/" className="logoutPage link" onClick={() => logOut()}>🔒 Logout</Link>
        </>
      ) : (
        <>
          <NavLink to="/login" className="loginPage link">🔐 Login</NavLink>
          <NavLink to="/register" className="registerPage link">🔐 Register</NavLink>
        </>
      )}
      <NavLink to="/cart" className="cartPage link">{`🛒 Total: $${formatNumber(totalPrecio)}`}</NavLink>
    </nav>
  );
};

export default Navbar;
