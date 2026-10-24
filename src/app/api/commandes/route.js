import pool from "@/lib/db";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function POST(request) {
  const session = await getSession();

  const { idArticleQuantite } = await request.json();

  if (!session?.idUtilisateur) {
    return NextResponse.json(
      { message: "Vous devez être connecté pour commander." },
      { status: 401 },
    );
  }

  if (!Array.isArray(idArticleQuantite) || idArticleQuantite.length === 0) {
    return NextResponse.json(
      { message: "Le panier est vide." },
      { status: 400 },
    );
  }

  const lignesValides = idArticleQuantite.every(
    (ligne) =>
      ligne &&
      Number.isInteger(ligne.idArticle) &&
      Number.isInteger(ligne.quantite) &&
      ligne.quantite > 0,
  );

  if (!lignesValides) {
    return NextResponse.json(
      { message: "Les articles ou leurs quantités sont invalides." },
      { status: 400 },
    );
  }

  const idsArticles = idArticleQuantite.map((ligne) => ligne.idArticle);

  const [articlesEnBase] = await pool.query(
    `SELECT id_article, nom_article, prix_article
   FROM articles
   WHERE id_article IN (?)`,
    [idsArticles],
  );

  if (articlesEnBase.length !== idArticleQuantite.length) {
    return NextResponse.json(
      { message: "Un article du panier est introuvable." },
      { status: 400 },
    );
  }
  const prixTotal = articlesEnBase.reduce((total, articleEnBase) => {
    const lignePanier = idArticleQuantite.find(
      (ligne) => ligne.idArticle === articleEnBase.id_article,
    );

    return total + Number(articleEnBase.prix_article) * lignePanier.quantite;
  }, 0);

  const lignesCommande = idArticleQuantite.map((lignePanier) => {
    const articleEnBase = articlesEnBase.find(
      (article) => article.id_article === lignePanier.idArticle,
    );

    return {
      idArticle: articleEnBase.id_article,
      quantite: lignePanier.quantite,
      nomArticle: articleEnBase.nom_article,
      prixUnitaire: Number(articleEnBase.prix_article),
    };
  });

  const connexion = await pool.getConnection();
  const numeroCommande = `CMD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  try {
    await connexion.beginTransaction();

    const [commandeCreee] = await connexion.query(
      `INSERT INTO commandes
      (date_commande, numero_commande, frais_livraison, statut_commande, id_utilisateur)
     VALUES (NOW(), ?, ?, ?, ?)`,
      [numeroCommande, 0, "en_preparation", session.idUtilisateur],
    );

    for (const ligne of lignesCommande) {
      await connexion.query(
        `INSERT INTO lignescommande
        (id_commande, id_article, quantite_article_commande,
         nom_article_commande, prix_unitaire_initial, prix_unitaire_final)
       VALUES (?, ?, ?, ?, ?, ?)`,
        [
          commandeCreee.insertId,
          ligne.idArticle,
          ligne.quantite,
          ligne.nomArticle,
          ligne.prixUnitaire,
          ligne.prixUnitaire,
        ],
      );
    }

    await connexion.commit();

    return NextResponse.json(
      {
        total: prixTotal.toFixed(2),
      },
      { status: 201 },
    );
  } catch (erreur) {
    await connexion.rollback();

    console.error("Erreur lors de la création de commande :", erreur);

    return NextResponse.json(
      { message: "Impossible de créer la commande." },
      { status: 500 },
    );
  } finally {
    connexion.release();
  }
}

export async function GET() {
  const session = await getSession();

  if (!session?.idUtilisateur) {
    return NextResponse.json(
      { message: "Vous devez être connecté." },
      { status: 401 },
    );
  }

  try {
    const [commandes] = await pool.query(
      `SELECT
        commandes.id_commande,
        commandes.date_commande,
        commandes.statut_commande,
        commandes.frais_livraison,
        SUM(
          lignescommande.quantite_article_commande
          * lignescommande.prix_unitaire_final
        ) AS total_articles
      FROM commandes
      INNER JOIN lignescommande
        ON lignescommande.id_commande = commandes.id_commande
      WHERE commandes.id_utilisateur = ?
      GROUP BY
        commandes.id_commande,
        commandes.date_commande,
        commandes.statut_commande,
        commandes.frais_livraison
      ORDER BY commandes.date_commande DESC`,
      [session.idUtilisateur],
    );

    return NextResponse.json({ commandes }, { status: 200 });
  } catch (erreur) {
    console.error("Erreur lors de la récupération des commandes :", erreur);

    return NextResponse.json(
      { message: "Impossible de récupérer les commandes." },
      { status: 500 },
    );
  }
}
