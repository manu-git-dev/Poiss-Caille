"use client";

import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import { usePanier } from "@/context/PanierContext";
import { Form, Modal, ModalBody, Spinner } from "react-bootstrap";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function LivraisonAchat() {
  const [modalOuverte, setModalOuverte] = useState(false);
  const [paiementEnCours, setPaiementEnCours] = useState(false);
  const [totalPaye, setTotalPaye] = useState(null);
  const { prixTotalPanier, panier, reinitialiserPanier } = usePanier();
  const idArticleQuantite = panier.map((article) => ({
    idArticle: article.id_article,
    quantite: article.quantite,
  }));
  const router = useRouter();
  async function procederPayement() {
    setModalOuverte(true);
    setPaiementEnCours(true);
    const reponse = await fetch("/api/commandes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ idArticleQuantite }),
    });
    const resultat = await reponse.json();
    setTotalPaye(resultat.total);
    await new Promise((resoudre) => {
      setTimeout(resoudre, 2000);
    });
    setPaiementEnCours(false);
    await new Promise((resoudre) => {
      setTimeout(resoudre, 1000);
    });
    if (reponse.ok) {
      router.push("/payementvalid");
      setModalOuverte(false);
      reinitialiserPanier();
    } else {
      setModalOuverte(false);
      console.log(resultat.message);
    }
  }
  return (
    <>
      <Form className="row col-12">
        <Form.Group className="mb-3 ">
          <Form.Label>Prénom :</Form.Label>
          <Form.Control type="name" placeholder="John" name="prenom" />
        </Form.Group>
        <Form.Group className="mb-3 ">
          <Form.Label>Nom :</Form.Label>
          <Form.Control type="name" placeholder="Doe" name="nom" />
        </Form.Group>{" "}
        <Form.Group className="mb-3 ">
          <Form.Label>Adresse :</Form.Label>
          <Form.Control
            type="name"
            placeholder="Veuillez saisir votre adresse"
            name="mail"
          />
        </Form.Group>
        <Form.Group className="mb-3 ">
          <Form.Label>Code Postal</Form.Label>
          <Form.Control
            type="name"
            placeholder="Veuillez saisir votre code postal"
            name="motDePasse"
          />
        </Form.Group>
        <Form.Group className="mb-3 ">
          <Form.Label>Ville : </Form.Label>
          <Form.Control
            type="name"
            placeholder="Veuillez saisir votre ville"
            name="repeterMotDePasse"
          />
        </Form.Group>{" "}
      </Form>
      <div className={`col-12 d-flex justify-content-center`}>
        <BoutonPrincipal
          texte={`Proceder au payement - ${prixTotalPanier.toFixed(2)} €`}
          onClick={procederPayement}
        />
      </div>
      <Modal show={modalOuverte} centered>
        <Modal.Header>
          <Modal.Title>
            {paiementEnCours
              ? "Payement en cours"
              : "Transaction effectuée"}{" "}
          </Modal.Title>
        </Modal.Header>
        <ModalBody>
          {paiementEnCours ? <Spinner /> : `Vous avez payé ${totalPaye} €`}
        </ModalBody>
      </Modal>
    </>
  );
}
