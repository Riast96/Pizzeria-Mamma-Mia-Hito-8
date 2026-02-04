import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  //Inicializar el token desde el localStorage al cargar la aplicación
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setToken(token);
    }
  }, []);

  // Función para obtener los datos del usuario autenticado
  const getUserData = async () => {
    const token = localStorage.getItem("token");

    if (token) {
      const response = await fetch("http://localhost:5000/api/auth/me", {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();

      setUser(data);
      setToken(token);
    }
  };

  // Función para manejar el envío del formulario de inicio de sesión
  const handleSubmit = async ({ e, page }) => {
    e.preventDefault();
    const response = await fetch(`http://localhost:5000/api/auth/${page}`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });
    const data = await response.json();
    if (page === "login") {
      alert(data?.error || "Autenticacion exitosa!");
    } else {
      alert(data?.error || "Registro exitoso!");
    }
    localStorage.setItem("token", data.token);
    setToken(data.token);
    
  };

  // Función para cerrar sesión
  const logOut = () => {
    setToken(null);
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setUser(null);
    localStorage.removeItem("token");
    navigate("/");
  };

  // Función para confirmar contraseña en el registro
  const confirmarPassword = ({e, page}) => {
    e.preventDefault();

    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      alert("Todos los datos son necesarios");
      return;
    }

    if (password.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    handleSubmit({ e, page });
  };

  return (
    <UserContext.Provider
      value={{
        token,
        setToken,
        logOut,
        user,
        setUser,
        email,
        password,
        setEmail,
        setPassword,
        setConfirmPassword,
        confirmarPassword,
        handleSubmit,
        confirmPassword,
        getUserData,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
