// Componente de presentación: solo pinta el mensaje que le llega por props
function Header(props) {
  return <h3 className="my-header">Turn of {props.turn}</h3>;
}

export default Header;
