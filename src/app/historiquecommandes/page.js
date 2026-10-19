import { Container } from "react-bootstrap";
import PageHistoriqueCommandes from "./PageHistoriqueCommandes";
import styles from "./historiquecommande.module.css";

export default function historiqueCommandes() {
  return (
    <>
      <Container className={`${styles["bloc-container"]}`}>
        <PageHistoriqueCommandes />
      </Container>
    </>
  );
}
