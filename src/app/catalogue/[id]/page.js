import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import Image from "next/image";
import { Container } from "react-bootstrap";
import styles from "./catalogue-id.module.css";
import pool from "@/lib/db";
import BoutonSecondaire from "@/composants/Boutons/BoutonSecondaire/BoutonSecondaire";
import Link from "next/link";

export default async function infosArticle({ params }) {
  const { id } = await params;

  const [articles] = await pool.query(
    `SELECT articles.*, categoriesarticle.nom_categorie
   FROM articles
   INNER JOIN categoriesarticle
     ON categoriesarticle.id_categorie = articles.id_categorie
   WHERE articles.id_article = ?`,
    [id],
  );

  const article = articles[0];
  const prixPromo =
    article.prix_article -
    (article.prix_article * article.promotion_article) / 100;

  return (
    <Container className={styles["container-catalogue-id"]}>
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
            {article.promotion_article === 0 ? (
              <span className={styles["prix-article-apres-reduction"]}>
                {article.prix_article} €
              </span>
            ) : (
              <>
                <s className={styles["prix-article-avant-reduction"]}>
                  {article.prix_article} €
                </s>{" "}
                <span className={styles["prix-article-apres-reduction"]}>
                  {prixPromo.toFixed(2)} €
                </span>
              </>
            )}
          </div>
          <BoutonPrincipal />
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
    </Container>
  );
}
