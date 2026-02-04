import "./LoginPage.css";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";


const LoginPage = () => {  

  const { email, password, setEmail, setPassword, handleSubmit } = useContext(UserContext);  

  const page = "login";

  return (
    <div className="login-page">
      <h1>Login</h1>
      <form className="formulario" onSubmit={(e) => handleSubmit({ e, page })}>
        <input
          type="email"
          placeholder="Email"
          className="form-control"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};
export default LoginPage;

// import { useContext, useState } from "react";
// import "./LoginPage.css";
// import Boton from "../components/Boton";
// import { useNavigate } from "react-router-dom";
// import { UserContext } from "../context/UserContext";

// const LoginPage = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const [error, setError] = useState(false);
//   const [errorEmail, setErrorEmail] = useState(false);
//   const [noPassword, setNoPassword] = useState(false);
//   const [shortPassword, setShortPassword] = useState(false);

//   const navigate = useNavigate();
//   const { setToken } = useContext(UserContext);

//   const validarDatos = (e) => {
//     e.preventDefault();
//     if (!email.trim() && !password.trim()) {
//       setError(true);
//       alert("Todos los datos son necesarios");
//       return;
//     }
//     if (!email.trim()) {
//       setErrorEmail(true);
//       alert("Debe ingresar un email");
//       return;
//     }
//     if (!password.trim()) {
//       setNoPassword(true);
//       alert("Debe ingresar una contraseña");
//       return;
//     }
//     if (password.length > 0 && password.length < 6) {
//       setShortPassword(true);
//       alert("La contraseña debe tener al menos 6 caracteres");
//       return;
//     }
//     alert("Ha ingresado con exito");
//     navigate("/");
//     setToken(true);
//     setEmail("")
//     setPassword("")
//   };

//   const checkPassword = (e) => {
//     setNoPassword(false);
//     setShortPassword(false);
//   }

//   const handleChangeEmail = (e) => {
//     setEmail(e.target.value)
//   };

//   const handleChangePassword = (e) => {
//     setPassword(e.target.value)
//   };

//   return (
//     <main>
//       <form className="formulario" onSubmit={validarDatos}>
//       <h1>Login</h1>
//         <div className="form-group">
//           <label>Email</label>
//           <input
//             type="text"
//             name="email"
//             className="form-control"
//             onChange={handleChangeEmail}
//             onFocus={(e) => setErrorEmail(false)}
//             value={email}
//             placeholder="Ingrese su correo"
//           />
//         </div>
//         <div className="form-group">
//           <label>Contraseña</label>
//           <input
//             type="password"
//             name="contraseña"
//             className="form-control"
//             onChange={handleChangePassword}
//             onFocus={checkPassword}
//             value={password}
//             placeholder="Ingrese una contraseña"
//             autoComplete="off"
//           />
//         </div>
//         <Boton id="add" texto="Enviar" color="#000" onClick={validarDatos}></Boton>
//       </form>
//     </main>
//   );
// };

// export default LoginPage
