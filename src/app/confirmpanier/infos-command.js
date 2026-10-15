"use client";

import Image from "next/image";
import styles from "./comfirm-panier.module.css";

export default function InfosCommande({articlePanier}) {

  const prixPromo =
    articlePanier.prix_article -
    (articlePanier.prix_article * articlePanier.promotion_article) / 100;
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
          {articlePanier.promotion_article === 0
            ? articlePanier.prix_article
            : prixPromo.toFixed(2)}{" "}
          €
        </span>

        <span className={styles["quantite-article"]}>
          {articlePanier.quantite}
        </span>
      </div>
    </>
  );
}
