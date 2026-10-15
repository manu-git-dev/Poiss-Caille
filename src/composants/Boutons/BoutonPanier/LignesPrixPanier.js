"use client";
import Link from "next/link";
import BoutonPrincipal from "../BoutonPrincipal/BoutonPrincipal";
import styles from "./LignesPrixPanier.module.css";
import { usePanier } from "@/context/PanierContext";
export default function LignesPrixPanier({ session }) {
  const estConnecte = Boolean(session);
  const { panier, prixArticles, fraisLivraison, prixTotal } = usePanier();

  return (
    <>
      <div className={styles["bloc-frais-livraison"]}>
        <div>
          {prixTotal < 50 ? (
            <>
              <span> + Frais de livraison : </span>
              <span>9,00 €</span>
            </>
          ) : null}
        </div>
      </div>
      <div className={styles["div-btn"]}>
        {!estConnecte ? (
          <Link href={"/connexion"}>
            <BoutonPrincipal
              texte={`Total à payer - ${prixTotal.toFixed(2)} €`}
            />
          </Link>
        ) : (
          <Link href={"/confirmpanier"}>
            <BoutonPrincipal
              texte={`Total à payer - ${prixTotal.toFixed(2)} €`}
            />
          </Link>
        )}
      </div>
    </>
  );
}
