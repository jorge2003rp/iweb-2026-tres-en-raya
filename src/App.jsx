import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Board from "./components/Board";

// Textos de cada jugador (los usamos como valor del turno)
const PLAYER_X = "Player 1 - Xs";
const PLAYER_O = "Player 2 - Os";

function App() {
  // ESTADO 1: a quién le toca jugar. Empiezan las X
  const [turn, setTurn] = useState(PLAYER_X);

  // ESTADO 2: el tablero, un array de 3 filas con 3 casillas cada una.
  // "-" significa casilla vacía; luego habrá "X" u "O"
  const [values, setValues] = useState([
    ["-", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"],
  ]);

  // Se llama cuando alguien hace clic en una casilla (flujo de eventos hacia arriba).
  // Recibe la fila y la columna de la casilla pulsada.
  function appClick(rowIndex, columnIndex) {
    // 1) Copia del tablero: el estado no se modifica directamente
    const valuesCopy = JSON.parse(JSON.stringify(values));

    // 2) Qué hay que escribir: X si le toca al jugador 1, O si no
    const newMovement = turn === PLAYER_X ? "X" : "O";
    valuesCopy[rowIndex][columnIndex] = newMovement;

    // 3) Actualizamos el estado con los setters para que React repinte
    setValues(valuesCopy);
    setTurn(turn === PLAYER_X ? PLAYER_O : PLAYER_X);
  }

  // App es el componente contenedor: guarda el estado y se lo pasa
  // a sus hijos (que solo pintan) mediante props
  return (
    <div>
      <h2>TicTacToe</h2>
      <Header turn={turn} />
      <Board values={values} appClick={appClick} />
    </div>
  );
}

export default App;
