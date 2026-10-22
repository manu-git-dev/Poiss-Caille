"use client";
import { Form, Toast, ToastContainer } from "react-bootstrap";
import styles from "./page-inscription.module.css";
import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function InscriptionClient() {
  const router = useRouter();
  const [messageErreur, setMessageErreur] = useState("");
  const [enCours, setEnCours] = useState("normal");
  async function gererInscription(event) {
    event.preventDefault();

    setMessageErreur("");
    setEnCours("traitement");

    const formData = new FormData(event.currentTarget);
    const motDePasse = formData.get("motDePasse");
    const repeterMotDePasse = formData.get("repeterMotDePasse");
    if (repeterMotDePasse !== motDePasse) {
      setMessageErreur("Les mots de passe ne correspondent pas.");
      setEnCours("normal");
      return;
    }
    const reponse = await fetch("/api/auth/inscription", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prenom: formData.get("prenom"),
        nom: formData.get("nom"),
        mail: formData.get("mail"),
        motDePasse: motDePasse,
      }),
    });
    const donnees = await reponse.json();

    setEnCours("normal");

    if (!reponse.ok) {
      setMessageErreur(donnees.message);
      return;
    }
    router.push("/inscriptionvalide");
  }
  return (
    <>
      <section>
        <h1 className="text-center mb-4">Inscription</h1>
      </section>
      <Form
        className={`row col-12 d-flex justify-content-center ${styles["formulaire"]}`}
        onSubmit={gererInscription}
      >
        <div className="col col-6">
          <Form.Group className="mb-3 ">
            <Form.Label>Prénom :</Form.Label>
            <Form.Control
              type="text"
              placeholder="John"
              name="prenom"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3 ">
            <Form.Label>Nom :</Form.Label>
            <Form.Control type="text" placeholder="Doe" name="nom" required />
          </Form.Group>{" "}
          <Form.Group className="mb-3 ">
            <Form.Label>Adresse mail :</Form.Label>
            <Form.Control
              type="email"
              placeholder="Veuillez saisir votre adresse-mail"
              name="mail"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3 ">
            <Form.Label>Mot de passe : </Form.Label>
            <Form.Control
              type="password"
              placeholder="Veuillez saisir votre mot de passe"
              name="motDePasse"
              minLength={8}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3 ">
            <Form.Label>Répéter le mot de passe : </Form.Label>
            <Form.Control
              type="password"
              placeholder="Veuillez répéter votre mot de passe"
              name="repeterMotDePasse"
              minLength={8}
              required
            />
          </Form.Group>{" "}
        </div>
        <div
          className={`col-12 d-flex justify-content-center mt-4 ${styles["bloc-bouton"]}`}
        >
          <BoutonPrincipal
            texte={enCours !== "normal" ? "Inscription en cours..." : "S'inscrire"}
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

              <Toast.Body className="text-white">{messageErreur}</Toast.Body>
            </Toast>
          </ToastContainer>
        </div>
      </Form>
    </>
  );
}
