"use client";

import ArticlePanier from "@/composants/Panier/ArticlePanier";
import LignesPrixPanier from "@/composants/Panier/LignesPrixPanier";
import { usePanier } from "@/context/PanierContext";
import styles from "./panier.module.css";

export default function PanierClient({ session }) {
  const { panier } = usePanier();

  return (
    <section className={styles["section-panier"]}>
      <h1>Panier</h1>

      <div className={styles["contenu-panier"]}>
        {panier.map((articlePanier) => (
          <ArticlePanier
            key={articlePanier.id_article}
            articlePanier={articlePanier}
          />
        ))}

        <LignesPrixPanier session={session} pleineLargeur />
      </div>
    </section>
  );
}
