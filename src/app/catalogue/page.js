import { Container } from "react-bootstrap";
import pool from "@/lib/db";
import CatalogueClient from "./CatalogueClient";
import styles from "./page-catalogue.module.css"

export default async function Catalogue() {
  const [articles] = await pool.query(
    "SELECT id_article, image_article,nom_article,prix_article,promotion_article,caracteristique_article,description_article,stock_article,categoriesarticle.id_categorie,categoriesarticle.nom_categorie FROM Articles INNER JOIN categoriesarticle ON categoriesarticle.id_categorie=articles.id_categorie",
  );

  const [categories] = await pool.query("SELECT * FROM categoriesarticle")

  return (
    <Container className={styles["container-page-catalogue"]}>
      <CatalogueClient articles={articles} categories={categories}/>
    </Container>
  );
}
