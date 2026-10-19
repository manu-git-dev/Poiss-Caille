"use client";
import BoutonSecondaire from "@/composants/Boutons/BoutonSecondaire/BoutonSecondaire";
import Link from "next/link";
import InfosCommande from "./infos-command";
import LivraisonAchat from "./livraison-achat";
import styles from "./confirm-panier.module.css";
import { usePanier } from "@/context/PanierContext";

export default function PageConfirmPanier() {
  const { panier } = usePanier();
  return (
    <>
      {" "}
      <div className={styles["bouton-retour"]}>
        <Link href={"/catalogue"}>
          <BoutonSecondaire texte="Poursuivre mes achats" />
        </Link>
      </div>
      <h2>Récupilatif de votre commande : </h2>
      {panier.length === 0 ? (
        <span>Votre panier est vide...</span>
      ) : (
        <>
          <div>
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
