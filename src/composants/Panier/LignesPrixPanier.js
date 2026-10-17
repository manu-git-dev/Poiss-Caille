"use client";
import Link from "next/link";
import styles from "./LignesPrixPanier.module.css";
import BoutonPrincipal from "../Boutons/BoutonPrincipal/BoutonPrincipal";

export default function LignesPrixPanier({ session }) {
  const estConnecte = Boolean(session);

  return (
    <>
      <div className={styles["bloc-frais-livraison"]}>
        <div></div>
      </div>
      <div className={styles["div-btn"]}>
        {!estConnecte ? (
          <Link href={"/connexion"}>
            <BoutonPrincipal texte={`Total à payer -  €`} />
          </Link>
        ) : (
          <Link href={"/confirmpanier"}>
            <BoutonPrincipal texte={`Total à payer -  €`} />
          </Link>
        )}
      </div>
    </>
  );
}
