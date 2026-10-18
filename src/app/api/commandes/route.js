import pool from "@/lib/db";

export async function POST(request) {
  const articlesPanier = await request.json();
  const articlesId = articlesPanier.idArticleQuantite.map(
    (ligne) => ligne.idArticle,
  );

  const [prixArticle] = await pool.query(
    "SELECT id_article, prix_article FROM articles WHERE id_article IN (?)",
    [articlesId],
  );

  const total = prixArticle.reduce((somme, articleEnBase) => {
    const ligneDemandee = articlesPanier.idArticleQuantite.find(
      (ligne) => ligne.idArticle === articleEnBase.id_article,
    );

    return somme + Number(articleEnBase.prix_article) * ligneDemandee.quantite;
  }, 0);

  return Response.json({
    total: total.toFixed(2),
  });
}
