"use client";
import { Form } from "react-bootstrap";
import styles from "./page-inscription.module.css";
import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";

export default function InscriptionClient() {
  return (
    <>
      <section>
        <h1>Inscription</h1>
      </section>
      <Form className="row col-12">
        <div className="col col-6">
          <Form.Group className="mb-3 " controlId="exampleForm.ControlInput1">
            <Form.Label>Prénom :</Form.Label>
            <Form.Control type="name" placeholder="John" />
          </Form.Group>
          <Form.Group className="mb-3 " controlId="exampleForm.ControlInput1">
            <Form.Label>Nom :</Form.Label>
            <Form.Control type="password" placeholder="Doe" />
          </Form.Group>{" "}
          <Form.Group className="mb-3 " controlId="exampleForm.ControlInput1">
            <Form.Label>Adresse mail :</Form.Label>
            <Form.Control
              type="email"
              placeholder="Veuillez saisir votre adresse-mail"
            />
          </Form.Group>
        </div>
        <div className="col col-6">
          <Form.Group className="mb-3 " controlId="exampleForm.ControlInput1">
            <Form.Label>Mot de passe : </Form.Label>
            <Form.Control
              type="email"
              placeholder="Veuillez saisir votre adresse-mail"
            />
          </Form.Group>
          <Form.Group className="mb-3 " controlId="exampleForm.ControlInput1">
            <Form.Label>Répéter le mot de passe : </Form.Label>
            <Form.Control
              type="password"
              placeholder="Veuillez saisir votre mot de passe"
            />
          </Form.Group>{" "}
        </div>
        <div
          className={`col-12 d-flex justify-content-center ${styles["bloc-bouton"]}`}
        >
          <BoutonPrincipal texte="S'inscrire" />
        </div>
      </Form>
    </>
  );
}
