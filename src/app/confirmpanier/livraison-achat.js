"use client";

import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import { usePanier } from "@/context/PanierContext";
import { Form, Modal, ModalBody, Spinner, Toast, ToastContainer } from "react-bootstrap";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LivraisonAchat() {
  const [modalOuverte, setModalOuverte] = useState(false);
  const [paiementEnCours, setPaiementEnCours] = useState(false);
  const [totalPaye, setTotalPaye] = useState(null);
  const [messageErreur, setMessageErreur] = useState("");
  const { prixTotalPanier, panier, reinitialiserPanier } = usePanier();
  const router = useRouter();

  const idArticleQuantite = panier.map((article) => ({
    idArticle: article.id_article,
    quantite: article.quantite,
  }));

  async function procederPaiement() {
    setMessageErreur("");
    setModalOuverte(true);
    setPaiementEnCours(true);

    try {
      const reponse = await fetch("/api/commandes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ idArticleQuantite }),
      });
      const resultat = await reponse.json();

      if (!reponse.ok) {
        setModalOuverte(false);
        setPaiementEnCours(false);
        setMessageErreur(resultat.message);
        return;
      }

      setTotalPaye(resultat.total);

      await new Promise((resoudre) => {
        setTimeout(resoudre, 2000);
      });
      setPaiementEnCours(false);

      await new Promise((resoudre) => {
        setTimeout(resoudre, 1000);
      });

      setModalOuverte(false);
      reinitialiserPanier();
      router.push("/paiement-valide");
    } catch (erreur) {
      console.error("Erreur lors du paiement :", erreur);
      setModalOuverte(false);
      setPaiementEnCours(false);
      setMessageErreur("Une erreur est survenue lors du paiement.");
    }
  }

  return (
    <>
    <h3>Informations concernant la livraison</h3>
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
          <Form.Label>Code postal :</Form.Label>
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
      <div className="col-12 d-flex justify-content-center">
        <BoutonPrincipal
          texte={`Procéder au paiement - ${prixTotalPanier.toFixed(2)} €`}
          onClick={procederPaiement}
        />
      </div>

      <ToastContainer position="bottom-end" className="p-3">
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

      <Modal show={modalOuverte} centered>
        <Modal.Header>
          <Modal.Title>
            {paiementEnCours
              ? "Paiement en cours"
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
