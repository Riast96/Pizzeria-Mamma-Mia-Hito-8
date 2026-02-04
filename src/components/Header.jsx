
import './Header.css'

const Header = (props) => {
  return (
    <header>
        <div className="text-header">
            <h1>{props.titulo}</h1>
            <p>{props.descripcion}</p>
            <hr />
        </div>
        <div className="img-container">
            <img src={props.fondo} alt="" />
        </div>
    </header>
  )
}

export default Header
