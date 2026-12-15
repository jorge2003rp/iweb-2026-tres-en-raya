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
