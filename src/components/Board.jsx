import Square from "./Square";

// Componente de presentación: pinta el tablero a partir de props.values
function Board(props) {
  // Primer map: recorre las 3 filas
  const rows = props.values.map((row, rowIndex) => {
    // Segundo map: recorre las 3 casillas de cada fila
    const squares = row.map((value, columnIndex) => (
      // key: identificador único dentro de la lista.
      // boardClick: la función de App que Square llamará al hacer clic.
      // gameOver: si la partida ha terminado, las casillas dejan de ser pulsables.
      // rowIndex y columnIndex: para que App sepa qué casilla se pulsó.
      <Square
        key={rowIndex + "-" + columnIndex}
        value={value}
        rowIndex={rowIndex}
        columnIndex={columnIndex}
        boardClick={props.appClick}
        gameOver={props.gameOver}
      />
    ));
    // Cada fila también necesita su propia key
    return <div key={"row-" + rowIndex}>{squares}</div>;
  });

  return <div>{rows}</div>;
}

export default Board;
