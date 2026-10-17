import { Container } from "react-bootstrap";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles["footer"]}>
      <Container className={styles["container-footer"]}>
        <img src="/icons/icon-livraison.png" alt="Camionnette de livraison" />
        <span>Boutique fictive réalisée dans le cadre du titre professionnel DWWM</span>
      </Container>
    </footer>
  );
}
