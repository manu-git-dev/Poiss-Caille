"use client";

import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import styles from "./CardArticle.module.css";
import Image from "next/image";
import Link from "next/link";
import { usePanier } from "@/context/PanierContext";

export default function CardArticle({ article }) {
  const { ajouterArticle } = usePanier();
  return (
    <article className={styles["card-article"]}>
      <Link href={`/catalogue/${article.id_article}`}>
        <Image
          src={article.image_article}
          alt={article.nom_article}
          width={300}
          height={300}
          className={styles["image-article"]}
        />

        <p className={styles["categorie-article"]}>{article.nom_categorie}</p>
        <h3 className={styles["nom-article"]}>{article.nom_article}</h3>
        <p className={styles["avis-article"]}>Aucun Avis</p>
        <div className={styles["bloc-prix"]}>
          <span className={styles["prix-article-apres-reduction"]}>
            {Number(article.prix_article).toFixed(2)} €
          </span>
        </div>
      </Link>
      <BoutonPrincipal
        texte="Ajouter au panier"
        onClick={() => ajouterArticle(article)}
      />
    </article>
  );
}
