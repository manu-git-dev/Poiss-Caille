"use client";

import Image from "next/image";
import styles from "./confirm-panier.module.css";

export default function InfosCommande({ articlePanier }) {
  return (
    <>
      <div className={styles["lignes-recapitulatif"]}>
        <Image
          src={articlePanier.image_article}
          width={100}
          height={100}
          alt={articlePanier.nom_article}
        />
        <span className={styles["nom-article"]}>
          {articlePanier.nom_article}
        </span>
        <span className={styles["prix-article"]}>
          {articlePanier.prix_article}€
        </span>

        <span className={styles["quantite-article"]}>
          {articlePanier.quantite}
        </span>
      </div>
    </>
  );
}
