import { Link } from 'react-router-dom'
import './NotFound.css'
const NotFound = () => {
  return (
    <div className='notFound'>
      <h1>404 - Página no encontrada</h1>
      <p>← <Link to="/">Volver a la página principal</Link></p>
    </div>
  )
}

export default NotFound
