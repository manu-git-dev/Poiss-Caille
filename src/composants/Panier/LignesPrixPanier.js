"use client";
import Link from "next/link";
import styles from "./LignesPrixPanier.module.css";
import BoutonPrincipal from "../Boutons/BoutonPrincipal/BoutonPrincipal";
import { usePanier } from "@/context/PanierContext";

export default function LignesPrixPanier({
  session,
  setMenuOuvert,
  pleineLargeur = false,
}) {
  const estConnecte = Boolean(session);
  const { panier, prixTotalPanier } = usePanier();

  function fermerMenuPanier() {
    setMenuOuvert?.(false);
  }

  return (
    <>
      <div
        className={`${styles["bloc-frais-livraison"]} ${
          pleineLargeur ? styles["pleine-largeur"] : ""
        }`}
      >
        <div>
          {panier.length === 0 ? (
            <span>Votre panier est vide.</span>
          ) : (
            <div className={styles["div-btn"]}>
              {!estConnecte ? (
                <Link href={"/connexion"} onClick={fermerMenuPanier}>
                  <BoutonPrincipal
                    texte={`Valider le panier - ${prixTotalPanier.toFixed(2)} €`}
                  />
                </Link>
              ) : (
                <Link href={"/confirmpanier"} onClick={fermerMenuPanier}>
                  <BoutonPrincipal
                    texte={`Valider le panier - ${prixTotalPanier.toFixed(2)} €`}
                  />
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
