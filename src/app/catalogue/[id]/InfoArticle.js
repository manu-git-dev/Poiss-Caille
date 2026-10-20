"use client";
import Link from "next/link";
import styles from "./catalogue-id.module.css";
import BoutonSecondaire from "@/composants/Boutons/BoutonSecondaire/BoutonSecondaire";
import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import Image from "next/image";
import { usePanier } from "@/context/PanierContext";

export default function InfoArticle({ article }) {
    const {ajouterArticle} = usePanier();
  return (
    <>
      <div className={styles["bouton-retour"]}>
        <Link href="/catalogue">
          <BoutonSecondaire texte="Retour au catalogue" />
        </Link>
      </div>
      <div className="row col-12 d-flex justify-content-center">
        <div className="col-4">
          <Image
            src={article.image_article}
            width={400}
            height={400}
            alt={`image de ${article.nom_article}`}
          />
        </div>
        <div className="col-4 d-flex flex-column justify-content-between">
          <h3 className={styles["nom-article"]}>{article.nom_article}</h3>
          <span>Aucun avis</span>
          <div className={styles["bloc-prix"]}>
            <span className={styles["prix-article-apres-reduction"]}>
              {Number(article.prix_article).toFixed(2)} €
            </span>
          </div>
          <BoutonPrincipal onClick={() => ajouterArticle(article)}/>
        </div>
      </div>
      <div>
        <div className="row col-12 d-flex justify-content-center my-4">
          <div className="col-8 my-4">
            <h3>Caractéristiques technique : </h3>
            <p>{article.caracteristique_article}</p>
          </div>
          <div className="col-8 my-4">
            <h3>Description du produit : </h3>
            <p>{article.description_article}</p>
          </div>
        </div>
      </div>
    </>
  );
}
