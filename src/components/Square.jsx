// Estilo en línea (inline style): un objeto de JavaScript con las propiedades CSS
const squareStyle = {
  width: "100px",
  height: "100px",
  fontSize: "32px",
};

// Componente de presentación: pinta una casilla con el valor que recibe
function Square(props) {
  return <button style={squareStyle}>{props.value}</button>;
}

export default Square;
