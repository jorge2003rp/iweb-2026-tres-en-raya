// Estilo en línea (inline style): un objeto de JavaScript con las propiedades CSS
const squareStyle = {
  width: "100px",
  height: "100px",
  fontSize: "32px",
};

// Componente de presentación: pinta una casilla y avisa a su padre al hacer clic
function Square(props) {
  // La casilla se puede pulsar si sigue vacía (tiene el guion) y la partida no ha terminado
  const isFree = props.value === "-" && !props.gameOver;

  function squareClick() {
    if (isFree) {
      // Solo avisamos al padre si la casilla está libre
      props.boardClick(props.rowIndex, props.columnIndex);
    } else {
      console.log("No se puede jugar ahí: casilla ocupada o partida terminada");
    }
  }

  return (
    <button
      className={isFree ? "clicable" : "noClicable"}
      style={squareStyle}
      onClick={squareClick}
    >
      {props.value}
    </button>
  );
}

export default Square;
