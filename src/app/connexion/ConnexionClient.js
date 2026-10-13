"use client";
import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import { Form } from "react-bootstrap";
import styles from "./page-connexion.module.css";
import Link from "next/link";

export default function ConnexionClient() {
  return (
    <>
      <div className={styles["bloc-connexion"]}>
        <section>
          <h1>Connexion</h1>
        </section>
        <div className={styles["bloc-central"]}>
          <Form className={styles[""]}>
            <Form.Group className="mb-3 " controlId="exampleForm.ControlInput1">
              <Form.Label>Adresse-mail :</Form.Label>
              <Form.Control
                type="email"
                placeholder="Veuillez saisir votre adresse-mail"
              />
            </Form.Group>
            <Form.Group className="mb-3 " controlId="exampleForm.ControlInput1">
              <Form.Label>Mot de passe :</Form.Label>
              <Form.Control
                type="password"
                placeholder="Veuillez saisir votre mot de passe"
              />
            </Form.Group>{" "}
            <div className={styles["bloc-bouton"]}>
              <div>
                <span>Pas de compte chez nous ? </span>
                <Link href={"/inscription"} className={styles["lien"]}>
                  Cliquez-ici
                </Link>
              </div>
              <div className={styles["bloc-bouton"]}>
                <BoutonPrincipal texte="Connexion" />
              </div>
            </div>
          </Form>
        </div>
      </div>
    </>
  );
}
