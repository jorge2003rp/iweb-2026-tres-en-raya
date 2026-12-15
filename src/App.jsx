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
      <Header turn={turn} />
      <Board values={values} appClick={appClick} />
      <h3>Número de movimientos: {moves}</h3>
      <Reset resetClick={resetClick} />
    </div>
  );
}

export default App;
