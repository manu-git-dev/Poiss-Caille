import { Container, Form } from "react-bootstrap";
import ConfirmPanier from "./confirmPanier";

export default function pageConfirmPanier() {
  return (
    <Container>
      <h1>Récupilatif de votre commande : </h1>

      <div>
        <ConfirmPanier/>

      </div>
    </Container>
  );
}
