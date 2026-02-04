import "./RegisterPage.css";
import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";

const RegisterPage = () => {


  const { email, password, confirmPassword, setEmail, setPassword, setConfirmPassword,confirmarPassword} = useContext(UserContext);

  const page = "register";  

  return (
    <div className="register-page">
      <h1>Register</h1>
      <form className="formulario" onSubmit={(e) => confirmarPassword({ e, page })}>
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
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
};
export default RegisterPage;

// import { useContext, useState } from "react";
// import Boton from "../components/Boton";
// import "./RegisterPage.css";
// import { useNavigate } from "react-router-dom";
// import { UserContext } from "../context/UserContext";

// const RegisterPage = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [error, setError] = useState(false);
//   const [errorEmail, setErrorEmail] = useState(false);
//   const [noPassword, setNoPassword] = useState(false);
//   const [shortPassword, setShortPassword] = useState(false);
//   const [noConfirm, setNoConfirm] = useState(false);
//   const [diferentConfirm, setDiferentConfirm] = useState(false);

//   const navigate = useNavigate();
//   const { setToken } = useContext(UserContext);

//   const validarDatos = (e) => {
//     e.preventDefault();

//     if (!email.trim() && !password.trim() && !confirmPassword.trim()) {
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
//     if (!confirmPassword.trim()) {
//       setNoConfirm(true);
//       alert("Debe confirmar su contraseña");
//       return;
//     }
//     if (password !== confirmPassword) {
//       setDiferentConfirm(true);
//       alert("Las contraseñas no coinciden");
//       return;
//     }
//     alert("Cuenta creada con exito");
//     navigate("/");
//     setToken(true);
//     setEmail("")
//     setPassword("")
//     setConfirmPassword("")
//   };

//   function checkPassword() {
//     setNoPassword(false);
//     setShortPassword(false);
//     setNoConfirm(false);
//     setDiferentConfirm(false);
//   }

//   const handleChangeEmail = (e) => {
//     setEmail(e.target.value)
//   };
//   const handleChangePassword = (e) => {
//     setPassword(e.target.value)
//   };
//   const handleChangeConfirm = (e) => {
//     setConfirmPassword(e.target.value)
//   };

//   return (
//     <main>
//       <form className="formulario" onSubmit={validarDatos}>
//       <h1>Register</h1>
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
//           <label>Contraseña </label>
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
//         <div className="form-group">
//           <label>Confirme contraseña</label>
//           <input
//             type="password"
//             name="confirmarContraseña"
//             className="form-control"
//             onChange={handleChangeConfirm}
//             onFocus={checkPassword}
//             value={confirmPassword}
//             placeholder="Confirme su contraseña"
//             autoComplete="off"
//           />
//         </div>
//         <Boton id="add" texto="Enviar" color="#000" onClick={validarDatos}></Boton>
//       </form>
//     </main>
//   );
// };

// export default RegisterPage;
