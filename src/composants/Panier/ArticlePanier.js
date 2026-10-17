"use client";
import Image from "next/image";
import styles from "./ArticlePanier.module.css";
import { usePanier } from "@/context/PanierContext";

export default function ArticlePanier({ articlePanier }) {
  const {augmenterQuantite,diminuerQuantite,supprimerDuPanier} = usePanier();
  return (
    <>
      <div className={styles["lignes-panier"]}>
        <Image
          src={articlePanier.image_article}
          width={50}
          height={50}
          alt={articlePanier.nom_article}
        />
        <span className={styles["nom-article"]}>
          {articlePanier.nom_article}
        </span>
        <span className={styles["prix-article"]}>
          {articlePanier.prix_article}€
        </span>
        <button
          className={styles["boutons"]}
          onClick={() => diminuerQuantite(articlePanier.id_article)}
        >
          <Image
            src={"/icons/minus.png"}
            width={20}
            height={20}
            alt="icon moins"
          />
        </button>
        <span className={styles["quantite-article"]}>
          {articlePanier.quantite}
        </span>
        <button
          className={styles["boutons"]}
          onClick={() => augmenterQuantite(articlePanier.id_article)}
        >
          <Image
            src={"/icons/add.png"}
            width={20}
            height={20}
            alt="icon moins"
          />
        </button>
        <button
          className={styles["bouton-suppr"]}
          onClick={() => supprimerDuPanier(articlePanier.id_article)}
        >
          <Image
            src={"/icons/corbeille.png"}
            width={35}
            height={35}
            alt="icon moins"
          />
        </button>
      </div>
    </>
  );
}
