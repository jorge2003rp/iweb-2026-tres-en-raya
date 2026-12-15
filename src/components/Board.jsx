import Square from "./Square";

// Componente de presentación: pinta el tablero a partir de props.values
function Board(props) {
  // Primer map: recorre las 3 filas
  const rows = props.values.map((row, rowIndex) => {
    // Segundo map: recorre las 3 casillas de cada fila
    const squares = row.map((value, columnIndex) => (
      // key: identificador único dentro de la lista, para que React
      // sepa qué elemento es cuál (combinamos fila y columna)
      <Square key={rowIndex + "-" + columnIndex} value={value} />
    ));
    // Cada fila también necesita su propia key
    return <div key={"row-" + rowIndex}>{squares}</div>;
  });

  return <div>{rows}</div>;
}

export default Board;
