"use client";
import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import { Form, Toast, ToastContainer } from "react-bootstrap";
import styles from "./page-connexion.module.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ConnexionClient() {
  const router = useRouter();
  const [messageErreur, setMessageErreur] = useState("");
  const [enCours, setEnCours] = useState("normal");
  async function gererConnexion(event) {
    event.preventDefault();

    setMessageErreur("");
    setEnCours("traitement");

    const formData = new FormData(event.currentTarget);

    const mail = formData.get("mail");
    const motDePasse = formData.get("motDePasse");

    if (!mail || !motDePasse) {
      setMessageErreur("Tous les champs sont obligatoires.");
      setEnCours("normal");
      return;
    }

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

    setEnCours("normal");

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
        <div className={styles["bloc-formulaire"]}>
          <h1 className={styles["titre-formulaire"]}>Connexion</h1>

          <Form className={styles["formulaire"]} onSubmit={gererConnexion}>
            <Form.Group className="mb-3 ">
              <Form.Label>Adresse e-mail :</Form.Label>
              <Form.Control
                type="email"
                placeholder="Veuillez saisir votre adresse e-mail"
                name="mail"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3 ">
              <Form.Label>Mot de passe :</Form.Label>
              <Form.Control
                type="password"
                placeholder="Veuillez saisir votre mot de passe"
                name="motDePasse"
                required
              />
            </Form.Group>{" "}
            <div className={styles["actions-formulaire"]}>
              <p className={styles["texte-inscription"]}>
                <span>Pas de compte chez nous ? </span>
                <Link href={"/inscription"} className={styles["lien"]}>
                  Cliquez-ici
                </Link>
              </p>
              <div className={styles["bloc-bouton"]}>
                <BoutonPrincipal
                  texte={enCours !== "normal" ? "Connexion..." : "Connexion"}
                  type="submit"
                  etat={enCours}
                />
              </div>
              <ToastContainer className={styles["message-erreur"]}>
                <Toast
                  bg="danger"
                  show={Boolean(messageErreur)}
                  onClose={() => setMessageErreur("")}
                  delay={5000}
                  autohide
                >
                  <Toast.Header>
                    <strong className="me-auto">Erreur</strong>
                  </Toast.Header>

                  <Toast.Body className="text-white">{messageErreur}</Toast.Body>
                </Toast>
              </ToastContainer>
            </div>
          </Form>
        </div>
      </div>
    </>
  );
}

