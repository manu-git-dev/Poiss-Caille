"use client";
import Link from "next/link";
import styles from "./LignesPrixPanier.module.css";
import BoutonPrincipal from "../Boutons/BoutonPrincipal/BoutonPrincipal";
import { usePanier } from "@/context/PanierContext";

export default function LignesPrixPanier({ session, setMenuOuvert }) {
  const estConnecte = Boolean(session);
  const { panier, prixTotalPanier } = usePanier();

  return (
    <>
      <div className={styles["bloc-frais-livraison"]}>
        <div>
          {panier.length === 0 ? (
            <span>Votre panier est vide.</span>
          ) : (
            <div className={styles["div-btn"]}>
              {!estConnecte ? (
                <Link href={"/connexion"}>
                  <BoutonPrincipal
                    texte={`Valider le panier - ${prixTotalPanier.toFixed(2)} €`}
                    onClick={() => setMenuOuvert(false)}
                  />
                </Link>
              ) : (
                <Link href={"/confirmpanier"}>
                  <div className="row col-12">
                    <BoutonPrincipal
                      texte={`Valider le panier - ${prixTotalPanier.toFixed(2)} €`} 
                      onClick={() => setMenuOuvert(false)}
                    />
                  </div>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
