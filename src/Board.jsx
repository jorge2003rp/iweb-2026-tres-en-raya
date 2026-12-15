// Componente de presentación: pinta el tablero a partir de props.values
function Board(props) {
  // Primer map: recorre las 3 filas
  const rows = props.values.map((row) => {
    // Segundo map: recorre las 3 casillas de cada fila
    const squares = row.map((value) => <button>{value}</button>);
    return <div>{squares}</div>;
  });

  return <div>{rows}</div>;
}

export default Board;
