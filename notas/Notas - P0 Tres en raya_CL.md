# Notas - P0 Tres en raya (React)

**Asignatura:** Ingeniería Web (IWEB) · **Tema 2: React** · Práctica «Apps de GitHub: tres en raya y buscador de usuarios» (parte tres en raya)

**Material:**
- Vídeos MOOC React - Tres en Raya, Pasos 1 a 7 (canal GING - UPM).
- Diapositivas `12 TicTacToe.pdf` (sesión 12, Enrique Barra y Álvaro Alonso).
- Repo de ejemplo del profesor: `REACT-UPM/ejemplo_tres_en_raya` (con ramas `bootstrap` y `router`).

**Cómo se entrega:** un commit por paso y el código lo escribo yo, sin IA. Estas notas son mi material de consulta para el examen.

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

**Para el examen:** árbol de componentes, pregunta clave del estado, tabla presentación/contenedor.

---

## Pasos 2 a 7

Pendientes: se añaden aquí cada vez que se revisa un paso.
