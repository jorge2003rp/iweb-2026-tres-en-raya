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
