"use client";

import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import { Form } from "react-bootstrap";
import { usePanier } from "@/context/PanierContext";
import InfosCommande from "./infos-command";
import styles from "./comfirm-panier.module.css";

export default function ConfirmPanier() {
  const { panier, prixArticles, fraisLivraison, prixTotal } = usePanier();
  return (
    <>
      <section>
        <div className={styles["en-tete"]}>
          <span>Image</span>
          <span>Nom de l'article</span>
          <span>Prix</span>
          <span>Quantité</span>
        </div>
        {panier.map((articlePanier) => (
          <InfosCommande
            key={articlePanier.id_article}
            articlePanier={articlePanier}
          />
        ))}
      </section>
      <div className="row col-12 d-flex align-items-center">
        <Form className="col-6">
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
            <Form.Label>code promo ?</Form.Label>
            <Form.Control type="email" placeholder="saisir un code promo" />
          </Form.Group>
        </Form>
        <div className="col-2">
          <BoutonPrincipal texte="valider" />
        </div>
        <h2>Informations concernant la livraison</h2>
        <div>
          <Form className="col-6">
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Prénom</Form.Label>
              <Form.Control
                type=""
                placeholder="Veuillez saisir votre prénom"
              />
              <Form.Label>Nom</Form.Label>
              <Form.Control type="" placeholder="Veuillez saisir votre nom" />
              <Form.Label>Adresse</Form.Label>
              <Form.Control
                type=""
                placeholder="Veuillez saisir votre adresse"
              />
              <Form.Label>Ville</Form.Label>
              <Form.Control type="" placeholder="Veuillez saisir votre ville" />
              <Form.Label>Code Postal</Form.Label>
              <Form.Control
                type=""
                placeholder="Veuillez saisir votre code postal"
              />
              <BoutonPrincipal
                texte={`Proceder au payement - ${prixTotal.toFixed(2)} € `}
              />
            </Form.Group>
          </Form>
        </div>
      </div>
    </>
  );
}
