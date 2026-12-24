import BoutonSecondaire from "@/composants/Boutons/BoutonSecondaire/BoutonSecondaire";
import Link from "next/link";
import { Container } from "react-bootstrap";
import styles from "./inscriptionvalide.module.css";

export default function InscriptionValide() {
  return (
    <Container className={styles["bloc-container"]}>
      <section className="d-flex flex-column gap-4 align-items-center justify-content-center h-100 ">
        <h1>Votre inscription a bien été effectuée.</h1>
        <h2>
          L&apos;équipe Poiss&apos;Caille vous remercie pour votre inscription et vous
          souhaite la bienvenue !
        </h2>
        <Link href={"/connexion"}>
          <BoutonSecondaire texte={"Se connecter"} />
        </Link>
      </section>
    </Container>
  );
}
