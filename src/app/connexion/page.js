import { Container } from "react-bootstrap";
import ConnexionClient from "./ConnexionClient";
import styles from "./page-connexion.module.css"

export default function connexion() {
  return (
    <Container className={styles["bloc-container"]}>
      <ConnexionClient />
    </Container>
  );
}
