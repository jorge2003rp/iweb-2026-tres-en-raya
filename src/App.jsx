import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Board from "./components/Board";
import Reset from "./components/Reset";

// Textos de cada jugador (los usamos como valor del turno)
const PLAYER_X = "Player 1 - Xs";
const PLAYER_O = "Player 2 - Os";

// Dirección del servidor donde hay una partida guardada
const SAVED_GAME_URL = "https://api.npoint.io/c734e05e43c5b87dd971";

// Tablero vacío: es el estado inicial de las casillas
const INITIAL_VALUES = [
  ["-", "-", "-"],
  ["-", "-", "-"],
  ["-", "-", "-"],
];

// Las 8 líneas con las que se puede ganar. Cada línea son 3 casillas [fila, columna]:
// 3 filas, 3 columnas y 2 diagonales
const WINNING_LINES = [
  [[0, 0], [0, 1], [0, 2]],
  [[1, 0], [1, 1], [1, 2]],
  [[2, 0], [2, 1], [2, 2]],
  [[0, 0], [1, 0], [2, 0]],
  [[0, 1], [1, 1], [2, 1]],
  [[0, 2], [1, 2], [2, 2]],
  [[0, 0], [1, 1], [2, 2]],
  [[0, 2], [1, 1], [2, 0]],
];

// Devuelve "X" u "O" si alguien ha completado una línea, o null si nadie ha ganado
function calculateWinner(values) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    const first = values[a[0]][a[1]];
    // Hay ganador si la primera casilla no está vacía y las tres son iguales
    if (
      first !== "-" &&
      first === values[b[0]][b[1]] &&
      first === values[c[0]][c[1]]
    ) {
      return first;
    }
  }
  return null;
}

function App() {
  // ESTADO 1: a quién le toca jugar. Empiezan las X
  const [turn, setTurn] = useState(PLAYER_X);

  // ESTADO 2: el tablero, un array de 3 filas con 3 casillas cada una.
  // "-" significa casilla vacía; luego habrá "X" u "O"
  const [values, setValues] = useState(INITIAL_VALUES);

  // ESTADO 3: número de movimientos realizados
  const [moves, setMoves] = useState(0);

  // ESTADO 4: true mientras esperamos la respuesta del servidor
  const [loading, setLoading] = useState(true);

  // useEffect con [] se ejecuta una sola vez, al cargar el componente.
  // Ahí hacemos el fetch para no bloquear el pintado inicial.
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(SAVED_GAME_URL);
        const json = await response.json();
        // El servidor devuelve el mismo formato que nuestro estado
        setTurn(json.turn);
        setValues(json.values);
        setMoves(json.moves);
      } catch (error) {
        // Si falla, empezamos con la partida en blanco
        console.log("No se pudo cargar la partida guardada", error);
      }
      // Ya hemos terminado de cargar (bien o mal)
      setLoading(false);
    }

    fetchData();
  }, []);

  // DATOS DERIVADOS: no son estado nuevo, se calculan a partir de values
  // en cada render (así nunca pueden quedar desincronizados)
  const winner = calculateWinner(values);
  // Empate: no hay ganador y no queda ninguna casilla vacía
  const isDraw = winner === null && !values.flat().includes("-");
  const gameOver = winner !== null || isDraw;

  // Mensaje de la cabecera según cómo vaya la partida
  let message = "Turn of " + turn;
  if (winner !== null) {
    message = (winner === "X" ? PLAYER_X : PLAYER_O) + " wins!";
  } else if (isDraw) {
    message = "Draw: the board is full";
  }

  // Se llama cuando alguien hace clic en una casilla (flujo de eventos hacia arriba).
  // Recibe la fila y la columna de la casilla pulsada.
  function appClick(rowIndex, columnIndex) {
    // Si la partida ya ha terminado, ignoramos los clics
    if (gameOver) {
      return;
    }

    // 1) Copia del tablero: el estado no se modifica directamente
    const valuesCopy = JSON.parse(JSON.stringify(values));

    // 2) Qué hay que escribir: X si le toca al jugador 1, O si no
    const newMovement = turn === PLAYER_X ? "X" : "O";
    valuesCopy[rowIndex][columnIndex] = newMovement;

    // 3) Actualizamos el estado con los setters para que React repinte
    setValues(valuesCopy);
    setTurn(turn === PLAYER_X ? PLAYER_O : PLAYER_X);
    // Como el nuevo valor depende del anterior, usamos una función
    setMoves((previousMoves) => previousMoves + 1);
  }

  // Vuelve a poner el estado inicial para empezar una partida nueva
  function resetClick() {
    setTurn(PLAYER_X);
    setValues(INITIAL_VALUES);
    setMoves(0);
  }

  // Mientras carga, solo mostramos un mensaje (así no se ve el tablero vacío)
  if (loading) {
    return <h1>Loading</h1>;
  }

  // App es el componente contenedor: guarda el estado y se lo pasa
  // a sus hijos (que solo pintan) mediante props
  return (
    <div>
      <h2>TicTacToe</h2>
      <Header message={message} />
      <Board values={values} appClick={appClick} gameOver={gameOver} />
      <h3>Número de movimientos: {moves}</h3>
      <Reset resetClick={resetClick} />
    </div>
  );
}

export default App;
