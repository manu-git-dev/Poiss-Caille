"use client";
import BoutonSecondaire from "@/composants/Boutons/BoutonSecondaire/BoutonSecondaire";
import Link from "next/link";
import InfosCommande from "./infos-commande";
import LivraisonAchat from "./livraison-achat";
import styles from "./confirm-panier.module.css";
import { usePanier } from "@/context/PanierContext";

export default function PageConfirmPanier() {
  const { panier } = usePanier();
  return (
    <>
      {" "}
      <div className={styles["bouton-retour"]}>
        <Link href={"/catalogue"} className="">
          <BoutonSecondaire texte="Poursuivre mes achats" />
        </Link>
      </div>
      {panier.length === 0 ? (
        <span>Votre panier est vide.</span>
      ) : (
        <>
          <h2 className="mb-4">Récapitulatif de votre commande : </h2>
          <div className="mb-4">
            <InfosCommande />
          </div>
          <div>
            <LivraisonAchat />
          </div>
        </>
      )}
    </>
  );
}
