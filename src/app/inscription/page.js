import { Container } from "react-bootstrap";
import styles from "./page-inscription.module.css"
import InscriptionClient from "./InscriptionClient";

export default function connexion() {
  return (
    <Container className={`${styles["bloc-container"]} d-flex flex-column`}>
      <InscriptionClient />
    </Container>
  );
}