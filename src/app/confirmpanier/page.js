import { Container } from "react-bootstrap";
import styles from "./confirm-panier.module.css";
import PageConfirmPanier from "./page-confirm-panier";


export default function pageConfirmPanier() {
  return (
    <Container className={styles["container-page"]}>
      <PageConfirmPanier/>
    </Container>
  );
}
