import Card from "react-bootstrap/Card";

// Componente de presentación: pinta el turno dentro de una tarjeta (Card) de
// React Bootstrap. className="text-center" centra el texto y el style centra la tarjeta.
function Header(props) {
  return (
    <Card className="text-center" style={{ width: "18rem", margin: "10px auto" }}>
      <Card.Body>
        <Card.Title className="my-header">Turn of {props.turn}</Card.Title>
      </Card.Body>
    </Card>
  );
}

export default Header;
