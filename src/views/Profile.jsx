import { useEffect, useState } from "react";
import "./Profile.css";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Profile = () => {  

  const { logOut, user } = useContext(UserContext); 
  
  const {getUserData} = useContext(UserContext);

  useEffect(() => {
    getUserData();
  }, []);
  
  return (
    <div className="profile">
      <h1>Mi perfil</h1>

      <div>
        <h3>Datos:</h3>
        <div className="datosUsuario">
          <p>Email:</p>
          <p>{user?.email}</p>
        </div>
      </div>
      <button className="cerrarSesion" onClick={() => logOut()}>Cerrar sesión</button>
    </div>
  );
};

export default Profile;

// import { useContext } from "react";
// import "./Profile.css";
// import { UserContext } from "../context/UserContext";

// const Profile = () => {

//   const { logOut } = useContext(UserContext);

//   return (
//     <div className="profile">
//       <h1>Mi perfil</h1>

//       <div>
//         <h3>Datos:</h3>
//         <div className="datosUsuario">
//           <p>Nombre:</p>
//           <p>Juan Pérez</p>
//         </div>
//         <div className="datosUsuario">
//           <p>Usuario:</p>
//           <p>juanperez123</p>
//         </div>
//         <div className="datosUsuario">
//           <p>Email:</p>
//           <p>juan.perez@ejemplo.com</p>
//         </div>
//       </div>
//         <button onClick={() => logOut()}>Cerrar sesión</button>
//     </div>
//   );
// };

// export default Profile;
