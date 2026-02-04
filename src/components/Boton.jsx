const Boton = (props) => {

  return (
    <>
    <button type='button' id={props.id} onClick={props.onClick}>{props.texto}</button>
    </>
  )
}

export default Boton
