import BoutonSecondaire from "@/composants/Boutons/BoutonSecondaire/BoutonSecondaire";
import Link from "next/link";
import { Container } from "react-bootstrap";
import styles from "./page.module.css";

export default function NotFound() {
  return (
    <Container className={styles["container-page-accueil"]}>
      <section className="d-flex flex-column gap-5">
        <Link href="/">
          <BoutonSecondaire texte={"Retour à l'accueil"} />
        </Link>
        <h1>404 — Page introuvable</h1>
        <p>La page ou l’article demandé n’existe pas.</p>
      </section>
    </Container>
  );
}
