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
        <div
          className={`${styles["bloc-formulaire"]} col-12 d-flex flex-column justify-content-center`}
        >
          <h1 className="text-center mb-4">Connexion</h1>

          <Form
            className={`${styles["formulaire"]} col col-6`}
            onSubmit={gererConnexion}
          >
            <Form.Group className="mb-3 ">
              <Form.Label>Adresse-mail :</Form.Label>
              <Form.Control
                type="email"
                placeholder="Veuillez saisir votre adresse-mail"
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
            <div>
              <div>
                <span>Pas de compte chez nous ? </span>
                <Link href={"/inscription"} className={styles["lien"]}>
                  Cliquez-ici
                </Link>
              </div>
              <div className="d-flex justify-content-center mt-4">
                <BoutonPrincipal
                  texte={enCours !== "normal" ? "Connexion..." : "Connexion"}
                  type="submit"
                  etat={enCours}
                />
                <ToastContainer position="" className="">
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

                    <Toast.Body className="text-white">
                      {messageErreur}
                    </Toast.Body>
                  </Toast>
                </ToastContainer>
              </div>
            </div>
          </Form>
        </div>
      </div>
    </>
  );
}

