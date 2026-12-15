# Notas - P0 Tres en raya (React)

**Asignatura:** Ingeniería Web (IWEB) · **Tema 2: React** · Práctica «Apps de GitHub: tres en raya y buscador de usuarios» (parte tres en raya)

**Material:**
- Vídeos MOOC React - Tres en Raya, Pasos 1 a 7 (canal GING - UPM).
- Diapositivas `12 TicTacToe.pdf` (sesión 12, Enrique Barra y Álvaro Alonso).
- Repo de ejemplo del profesor: `REACT-UPM/ejemplo_tres_en_raya` (con ramas `bootstrap` y `router`).

**Cómo se entrega:** un commit por paso (`Paso1` a `Paso7`). Estas notas son mi material de consulta para el examen.

**Nota de transparencia:** el código de los Pasos 2 a 8 lo ha generado Claude siguiendo los vídeos y las diapositivas, con comentarios para poder explicarlo. El Paso 1 es el proyecto base de Vite.

---

## Mapa de los 7 pasos

| Paso | Vídeo | Qué se hace | Diapos (sesión 12) |
|---|---|---|---|
| 1 | Paso 1 (10:10) | Pensar la jerarquía de componentes, preparar el entorno, decidir el estado, componentes de presentación y contenedores | 2-12 |
| 2 | Paso 2 (12:36) | `Header` y `Board` con `useState` (`turn`, `values`); recorrer el array con `map` dentro de `map`; separar en archivos con props | 13-16 |
| 3 | Paso 3 (8:08) | Carpeta de componentes, componente `Square`, `key` en las listas, estilo de la casilla | 16-17 |
| 4 | Paso 4 (11:47) | Flujo de eventos hacia arriba: `appClick`, `boardClick`; cambiar el estado sin mutarlo | 17-19 |
| 5 | Paso 5 (10:50) | Casilla ocupada no clicable, clase `clicable`, contador `moves`, botón `Reset` | 20-21 |
| 6 | Paso 6 (8:10) | `fetch` dentro de `useEffect` y estado `loading` | 22 |
| 7 | Paso 7 (8:26) | React Bootstrap: `Button` y `Card` | 23-24 |
| 8 (extra) | no sale en los vídeos | Detectar ganador y empate (idea que deja el profesor al final del Paso 6) | — |

Las diapos 25-26 (Router) no aparecen en los 7 vídeos.

**Aviso: los vídeos son más antiguos que las diapositivas.** Usan create-react-app (`App.js`, `npm start`, puerto 3000, `index.js`). Las diapositivas de este curso usan **Vite** (`App.jsx`, `npm run dev`, puerto 5173, `main.jsx`). Se trabaja con Vite (diapo 8).

---

## Paso 1. Jerarquía de componentes, entorno y estado

**Objetivo del paso:** todavía no hay lógica. Se deja el proyecto creado y arrancando, y se decide en papel cómo se divide la app y qué estado tiene.

### 1.1 Separar la jerarquía de componentes (diapos 2-6)

Antes de programar se divide la interfaz en componentes siguiendo el **principio de responsabilidad única**: cada componente hace una cosa; si crece, se divide en subcomponentes (diapo 2).

![Jerarquía de componentes del tres en raya](img/arbol-componentes.png)

- `App` es el contenedor: puede ser la página completa (SPA) o una parte (diapo 3). El título «TicTacToe» puede ir dentro de `App` o fuera, en el `index.html`; es una decisión de diseño.
- `Header` pinta el mensaje de turno (diapo 4).
- `Board` pinta el tablero (diapo 5).
- `Square` pinta una casilla y se repite 9 veces (diapo 6).

### 1.2 Preparar el entorno (diapos 8-9)

- Software: Node 22 o 24 (versiones LTS, las pares) y Vite.
- Con yarn: `yarn create vite`, entrar en la carpeta, `yarn`, `yarn run dev`.
- Con npm: `npm create vite@latest`, entrar en la carpeta, `npm install`, `npm run dev`.
- Resultado esperado: la página de bienvenida de Vite + React en el navegador (puerto 5173).
- Prueba de que todo funciona: cambiar el texto «Edit src/App.jsx and save to reload.» en `src/App.jsx`; la página se recarga sola (*hot module replacement*, diapo 9).
- Dónde «ocurre la magia»: `src/main.jsx` engancha `App` con el `<div id="root">` del `index.html`.

### 1.3 Definir el estado (diapos 10-11)

Pregunta clave de la diapo 10: **¿qué datos necesitaría para volver a pintar la aplicación en otro dispositivo?** (teniendo ya el HTML, CSS y JS, que son el programa y no los datos).

![Estado y lo que se pinta](img/estado-y-props.png)

- `turn`: a quién le toca (jugador 1 con las X o jugador 2 con las O).
- `values`: qué hay en cada casilla; un array de 3 arrays de 3 valores (`-`, `X` u `O`).
- El estado crecerá según se añadan funcionalidades (nota de la diapo 10): más adelante `moves` y `loading`.
- El mensaje de la cabecera **no** es estado: se calcula a partir de `turn`.

**¿Por qué un array de arrays y no un texto de 9 caracteres?** Porque se recorre con `map` dentro de `map` (una pasada por filas y otra por columnas) y escala a tableros de 4x4 sin cambiar el código. Con un texto habría que ir cortándolo en trozos.

### 1.4 Componentes de presentación frente a contenedores (diapo 12)

| | Presentación (dumb, skinny) | Contenedor (smart, fat) |
|---|---|---|
| Se preocupa de | cómo se ven las cosas | cómo funcionan las cosas |
| Recibe | datos y funciones solo por props | no necesita recibir nada |
| Estado | casi nunca (si lo tiene, es de interfaz) | suele tenerlo: es la fuente de datos |
| En el tres en raya | `Header`, `Board`, `Square` | `App` |

Ventaja de alojar el estado en un único sitio: si hay que traerlo con `fetch` o guardarlo en una base de datos, todo está en el mismo punto (paso 6).

### Commit del Paso 1

- **Qué debe contener:** proyecto Vite + React creado, que arranca con `dev`, con el texto de `App.jsx` cambiado para comprobar el *hot reload*.
- **Mensaje propuesto (sin espacios):** `Paso1-entorno-y-jerarquia`

### Checkpoints del Paso 1

1. Dibuja el árbol de componentes e indica cuál es el contenedor y cuáles son de presentación.
2. ¿Qué dos datos forman el estado? ¿Por qué el mensaje de turno no es parte del estado?
3. Da dos formas de representar el tablero en `values` y una ventaja de la que usa el curso.
4. ¿Qué diferencia hay entre arrancar con `yarn run dev` (Vite) y `npm start` (create-react-app) de los vídeos?

*(Respuestas y aciertos: se completan al revisar el paso.)*
9. Porque se pueden calcular siempre a partir de `values`; guardarlos como estado duplicaría información y podría quedar desincronizada (por ejemplo, al cargar una partida del servidor o al hacer Reset).

**Para el examen:** árbol de componentes, pregunta clave del estado, tabla presentación/contenedor.

---

## Paso 2. Estado con `useState`, `Header` y `Board`

**Vídeo 2 · diapos 13-16.** Se vacía el «Hola mundo» de Vite y se escribe la primera versión visible del juego.

- **Estado en `App`** con el hook `useState` (hay que importarlo de `"react"`): `const [turn, setTurn] = useState(PLAYER_X)` y `const [values, setValues] = useState([...])`. Cada hook devuelve el valor y su *setter*; al cambiar el estado con el setter, React repinta (diapo 10).
- **`Header` y `Board`** son componentes de presentación en archivos propios (`export default`). Reciben lo que necesitan por **props**: `props.turn` y `props.values` (diapos 13-14).
- **Recorrer el tablero:** un `map` sobre las filas y, dentro, otro `map` sobre las casillas. Cada `map` devuelve elementos JSX; las llaves `{}` meten JavaScript dentro del JSX.
- **Flujo de datos hacia abajo** (diapo 16): `App` → `Header` (`turn`) y `App` → `Board` (`values`), como en el esquema del Paso 1.
- En la consola aparece un aviso porque faltan las `key` en las listas: se arregla en el Paso 3.

**Comprobar:** se ve «TicTacToe», «Turn of Player 1 - Xs» y 9 botones con `-`.

**Commit:** `Paso2-Header-y-Board-con-estado`

---

## Paso 3. Carpeta `components`, `Square` y `key`

**Vídeo 3 · diapos 16-17.** Se ordena el código y la casilla pasa a ser su propio componente.

- **Reestructurar:** `Header.jsx`, `Board.jsx` y el nuevo `Square.jsx` van a `src/components/`. Al mover archivos cambian los `import` (por ejemplo `./components/Header`).
- **`Square`** recibe `props.value` y pinta un `<button>`. El tamaño se da con un **estilo en línea**: un objeto de JavaScript (`{ width: "100px" }`) que se pasa a `style={...}` (con doble llave en la práctica).
- **`key`:** cuando se pinta una lista con `map`, cada elemento necesita una `key` única para que React sepa cuál es cuál al repintar (reconciliación). Con dos `map` anidados se combina fila y columna: `rowIndex + "-" + columnIndex`; las filas llevan su propia `key`.
- La interfaz no cambia; cambia la estructura: `App` → `Header` y `Board` → 9 `Square`.

**Commit:** `Paso3-carpeta-components-y-Square`

---

## Paso 4. Flujo de eventos: `appClick`

**Vídeo 4 · diapos 17-19.** Se hace que las casillas respondan al clic.

![Flujo de datos y de eventos](img/flujo-eventos.png)

- **Quién guarda el estado:** solo `App`. `Square` no debe modificarlo (ni lo tiene): avisa hacia arriba.
- **Las funciones se pueden pasar como props** (son objetos en JavaScript). `App` define `appClick(rowIndex, columnIndex)` y se la pasa a `Board` (`appClick`), que se la pasa a `Square` con el nombre `boardClick` (diapo 19).
- **`Square`** tiene su propio manejador `squareClick`, que llama a `props.boardClick(props.rowIndex, props.columnIndex)`. Por eso `Board` también le pasa `rowIndex` y `columnIndex`.
- **Cambiar el estado sin mutarlo** (diapo 18): se hace una **copia** del tablero (`JSON.parse(JSON.stringify(values))`), se escribe la jugada en la copia y se llama al setter. Si se modificara `values` directamente, React no sabría que hay que repintar.
- **Qué se escribe:** `turn === PLAYER_X ? "X" : "O"` (operador ternario). Después se cambia también el turno con `setTurn`.

**Comprobar:** al pulsar casillas se alternan X y O y el mensaje de turno cambia.

**Commit:** `Paso4-flujo-de-eventos-appClick`

---

## Paso 5. Casilla ocupada, contador de movimientos y reset

**Vídeo 5 · diapos 20-21.**

- **Casilla ocupada:** `Square` calcula `isFree = props.value === "-"`. Solo avisa al padre si está libre; si no, no hace nada (así `App` no necesita saber nada de esa regla: la casilla es «un poco más inteligente»).
- **Clase condicional:** `className={isFree ? "clicable" : "noClicable"}` y en `App.css` los estilos `cursor: pointer` y `cursor: not-allowed`. Es feedback visual para el usuario.
- **Contador:** nuevo estado `moves` (diapo 20). Se actualiza solo en `appClick`, que es el único sitio donde se modifica el estado. Como el nuevo valor depende del anterior se usa una función: `setMoves((previousMoves) => previousMoves + 1)`.
- **Botón Reset** (diapo 21): componente de presentación `Reset` que recibe la prop `resetClick`. En `App`, `resetClick` vuelve a poner el estado inicial: `setTurn(PLAYER_X)`, `setValues(INITIAL_VALUES)` y `setMoves(0)`.

**Commit:** `Paso5-casilla-ocupada-contador-y-reset`

---

## Paso 6. Cargar una partida guardada con `fetch`

**Vídeo 6 · diapo 22.**

- **`useEffect` con `[]`:** se ejecuta **una sola vez**, al cargar el componente. Los `fetch` van ahí dentro: así la app se pinta enseguida y no se queda esperando al servidor.
- **Función `async`:** `await fetch(url)` y `await response.json()`. El servidor devuelve `{ "turn": "Player 1 - Xs", "moves": 2, "values": [[...],[...],[...]] }`, con el mismo formato que nuestro estado, así que se pasa tal cual a los setters.
- **Estado `loading`:** empieza en `true`; mientras vale `true` se devuelve `<h1>Loading</h1>`; al terminar el `fetch` se pone a `false`. Evita el parpadeo del tablero vacío (y de pantallas en blanco si el servidor tarda). Los hooks se declaran **antes** de ese `return` condicional.
- **`try`/`catch`:** si el servidor falla, se muestra igualmente el juego con la partida en blanco.
- Ideas que deja el profesor: detectar quién gana (filas, columnas y diagonales) y un botón «cargar partida».

**Commit:** `Paso6-fetch-useEffect-y-loading`

---

## Paso 7. React Bootstrap

**Vídeo 7 · diapos 23-24.** Bootstrap es un framework de CSS/HTML/JS; React Bootstrap es el mismo reescrito como componentes de React.

- **Instalar:** `npm install react-bootstrap bootstrap`.
- **CSS:** `import 'bootstrap/dist/css/bootstrap.min.css'` (aquí en `main.jsx`, antes de nuestro CSS para que el nuestro tenga prioridad).
- **Usar componentes:** se importan de la librería (`import Button from "react-bootstrap/Button"`) y se usan con **mayúscula** y etiqueta cerrada: `<Button variant="success">`. Hay que leer la documentación para ver qué props espera cada uno.
- **`Reset`** pasa a ser un `Button` verde y **`Header`** una `Card` centrada (`className="text-center"` y `style` con `margin` automático).
- Solución del profesor: rama `bootstrap` del repo `ejemplo_tres_en_raya` (diapo 24).

**Commit:** `Paso7-React-Bootstrap-Button-y-Card`

![Resultado final](img/captura-final.png)

---

## Paso 8 (extra). Ganador y empate

**No aparece en los vídeos:** al final del Paso 6 el profesor deja como idea «comprobar si alguien gana» (en horizontales, verticales y diagonales). Es un paso extra mío.

![Partida ganada por las X](img/captura-ganador.png)

- **Las 8 líneas ganadoras** se guardan en una constante `WINNING_LINES`: 3 filas, 3 columnas y 2 diagonales, cada una con tres casillas `[fila, columna]`.
- **`calculateWinner(values)`** recorre las líneas y devuelve `"X"` u `"O"` si las tres casillas de una línea son iguales y no son `-`; si ninguna línea lo cumple devuelve `null`.
- **Datos derivados, no estado nuevo:** `winner`, `isDraw` y `gameOver` se calculan en cada render a partir de `values`. Así nunca pueden quedar desincronizados con el tablero y no hace falta otro `useState`.
  - Empate: no hay ganador y no queda ningún `-` (`!values.flat().includes("-")`).
- **Mensaje:** `App` calcula el texto («Turn of …», «… wins!» o «Draw: the board is full») y se lo pasa a `Header` como prop `message` (antes recibía `turn`). `Header` sigue siendo de presentación.
- **Bloquear la partida terminada:** `appClick` empieza con `if (gameOver) return;`. Además `Board` pasa `gameOver` a cada `Square`, que deja de ser pulsable (`isFree` incluye `!props.gameOver`) y muestra el cursor de no permitido.
- **Reset** sigue funcionando sin cambios: vuelve a poner el estado inicial y, al recalcularse los datos derivados, desaparece el mensaje de fin.

**Comprobado en el navegador:** gana X en fila, columna y diagonal inversa; gana O en diagonal; empate con 9 movimientos; los clics tras el final no cambian nada; una partida guardada en curso carga como antes.

**Commit:** `Paso8-ganador-y-empate`

---

## Resumen de commits

| Commit | Qué añade |
|---|---|
| `Paso1-entorno-y-jerarquia` | Proyecto Vite + React y notas |
| `Paso2-Header-y-Board-con-estado` | `useState`, `Header`, `Board`, `map` dentro de `map` |
| `Paso3-carpeta-components-y-Square` | `components/`, `Square`, `key` |
| `Paso4-flujo-de-eventos-appClick` | `appClick` / `boardClick`, estado inmutable |
| `Paso5-casilla-ocupada-contador-y-reset` | casilla ocupada, clase, `moves`, `Reset` |
| `Paso6-fetch-useEffect-y-loading` | `fetch`, `useEffect`, `loading` |
| `Paso7-React-Bootstrap-Button-y-Card` | `Button` y `Card` de Bootstrap |
| `Paso8-ganador-y-empate` | `calculateWinner`, mensaje de fin, casillas bloqueadas |

---

## Código final (para consultar en el examen)

(Versión del Paso 8; `main.jsx` y `Reset.jsx` son los del Paso 7.)

### `src/App.jsx`
```jsx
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
```

### `src/components/Header.jsx`
```jsx
import Card from "react-bootstrap/Card";

// Componente de presentación: pinta el mensaje que le manda App dentro de una tarjeta
// (Card) de React Bootstrap. className="text-center" centra el texto y el style
// centra la tarjeta. El mensaje puede ser el turno, el ganador o el empate.
function Header(props) {
  return (
    <Card className="text-center" style={{ width: "18rem", margin: "10px auto" }}>
      <Card.Body>
        <Card.Title className="my-header">{props.message}</Card.Title>
      </Card.Body>
    </Card>
  );
}

export default Header;
```

### `src/components/Board.jsx`
```jsx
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
```

### `src/components/Square.jsx`
```jsx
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
```

### `src/components/Reset.jsx`
```jsx
import Button from "react-bootstrap/Button";

// Componente de presentación: un botón de React Bootstrap (Button con la B mayúscula)
// que avisa a su padre al pulsarlo. variant="success" lo pone en verde.
function Reset(props) {
  return (
    <Button variant="success" onClick={props.resetClick}>
      Reset
    </Button>
  );
}

export default Reset;
```

### `src/main.jsx`
```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// El CSS de Bootstrap va antes que el nuestro para que el nuestro tenga prioridad
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### `src/App.css`
```css
/* Cabecera con el turno */
.my-header {
  margin: 16px 0;
}

/* Casilla libre: el cursor invita a pulsar */
.clicable {
  cursor: pointer;
}

/* Casilla ocupada: el cursor indica que no se puede pulsar */
.noClicable {
  cursor: not-allowed;
}
```

---

## Checkpoints de los Pasos 2 a 8

1. (Paso 2) ¿Qué devuelve `useState` y por qué se cambia el estado con el *setter* y no asignando la variable?
2. (Paso 2) ¿Para qué sirven los dos `map` anidados en `Board`?
3. (Paso 3) ¿Para qué sirve la `key` y por qué se combina fila y columna?
4. (Paso 4) ¿Por qué `Square` no modifica el estado y qué recibe para avisar a `App`?
5. (Paso 4) ¿Por qué se copia el tablero antes de escribir la jugada?
6. (Paso 5) ¿Por qué el contador usa `setMoves((previousMoves) => previousMoves + 1)`?
7. (Paso 6) ¿Por qué el `fetch` va dentro de `useEffect` con `[]` y para qué sirve `loading`?
8. (Paso 7) ¿Qué diferencia hay entre `<button>` y `<Button>` en el JSX?
9. (Paso 8) ¿Por qué `winner` y `gameOver` no son estado (`useState`) sino variables calculadas?

### Soluciones

1. Un array con el valor actual y la función para cambiarlo. Con el *setter* React sabe que el estado cambió y repinta; asignar la variable no avisa a React.
2. El primero recorre las filas y el segundo las casillas de cada fila; así se pintan las 9 casillas y se escala a otros tamaños.
3. Es un identificador único dentro de la lista para que React sepa qué elemento es cuál al repintar (reconciliación). Con dos listas anidadas la columna sola se repetiría, por eso se combina con la fila.
4. Porque el estado vive en `App` (el contenedor). Square recibe por props la función `boardClick` (que es `appClick` de `App`) más su fila y columna, y la llama en su `onClick`.
5. Porque el estado no se muta directamente: se modifica una copia y se pasa al setter, así React detecta el cambio.
6. Porque el nuevo valor depende del anterior; la función recibe siempre el valor más reciente.
7. Para que la app se pinte sin esperar al servidor y se pida solo una vez al cargar. `loading` evita enseñar el tablero vacío mientras llega la respuesta.
8. `<button>` (minúscula) es la etiqueta HTML; `<Button>` es el componente de React Bootstrap importado de la librería, que añade estilos y props como `variant`.
9. Porque se pueden calcular siempre a partir de `values`; guardarlos como estado duplicaría información y podría quedar desincronizada (por ejemplo, al cargar una partida del servidor o al hacer Reset).

**Para el examen:** flujo de datos y eventos (esquema del Paso 4), estado inmutable, `useEffect` con `[]`, `key` en listas, datos derivados frente a estado.
