import { Container } from "react-bootstrap";
import styles from "./catalogue-id.module.css";
import pool from "@/lib/db";
import InfoArticle from "./InfoArticle";
import { notFound } from "next/navigation";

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

  if (articles.length === 0) {
    notFound()
  }

  const article = articles[0];

  return (
    <Container className={styles["container-catalogue-id"]}>
      <InfoArticle article={article}/>
    </Container>
  );
}
