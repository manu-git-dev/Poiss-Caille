"use client";
import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import { Form } from "react-bootstrap";
import styles from "./page-connexion.module.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ConnexionClient() {
  const router = useRouter();
  const [messageErreur, setMessageErreur] = useState("");
  const [enCours, setEnCours] = useState(false);
  async function gererConnexion(event) {
    event.preventDefault();

    setMessageErreur("");
    setEnCours(true);

    const formData = new FormData(event.currentTarget);

    const reponse = await fetch("/api/auth/connexion", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        mail: formData.get("mail"),
        motDePasse: formData.get("motDePasse"),
      }),
    });
    const donnees = await reponse.json();

    setEnCours(false);

    if (!reponse.ok) {
      setMessageErreur(donnees.message);
      return;
    }
    router.push("/");
    router.refresh();
  }
  return (
    <>
      <div className={styles["bloc-connexion"]}>
        <section>
          <h1 className="text-center mb-4">Connexion</h1>
        </section>
        <div className={`${styles["bloc-formulaire"]} col-12 d-flex justify-content-center`}>
          <Form className={`${styles["formulaire"]} col col-6`} onSubmit={gererConnexion}>
            <Form.Group className="mb-3 ">
              <Form.Label>Adresse-mail :</Form.Label>
              <Form.Control
                type="email"
                placeholder="Veuillez saisir votre adresse-mail"
                name="mail"
              />
            </Form.Group>
            <Form.Group className="mb-3 ">
              <Form.Label>Mot de passe :</Form.Label>
              <Form.Control
                type="password"
                placeholder="Veuillez saisir votre mot de passe"
                name="motDePasse"
              />
            </Form.Group>{" "}
            <div>
              <div>
                <span>Pas de compte chez nous ? </span>
                <Link href={"/inscription"} className={styles["lien"]}>
                  Cliquez-ici
                </Link>
              </div>
              <div className="d-flex justify-content-center mt-4">
                <BoutonPrincipal
                  texte={enCours ? "Connexion..." : "Connexion"}
                  type="submit"
                />
              </div>
            </div>
          </Form>
        </div>
      </div>
    </>
  );
}


