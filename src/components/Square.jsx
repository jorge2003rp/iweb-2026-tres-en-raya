// Estilo en línea (inline style): un objeto de JavaScript con las propiedades CSS
const squareStyle = {
  width: "100px",
  height: "100px",
  fontSize: "32px",
};

// Componente de presentación: pinta una casilla y avisa a su padre al hacer clic
function Square(props) {
  // Al hacer clic, llamamos a la función que nos pasó Board,
  // diciéndole en qué fila y columna estamos
  function squareClick() {
    props.boardClick(props.rowIndex, props.columnIndex);
  }

  return (
    <button style={squareStyle} onClick={squareClick}>
      {props.value}
    </button>
  );
}

export default Square;
