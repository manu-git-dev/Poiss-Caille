import { Container, Table } from "react-bootstrap";
import { notFound, redirect } from "next/navigation";
import pool from "@/lib/db";
import { getSession } from "@/lib/session";
import styles from "../historiquecommande.module.css"
import { usePanier } from "@/context/PanierContext";

export default async function DetailCommande({ params }) {
  const { id } = await params;

  const session = await getSession();

  if (!session?.idUtilisateur) {
    redirect("/connexion");
  }

  const [commandes] = await pool.query(
    `SELECT
      id_commande,
      date_commande,
      statut_commande
    FROM commandes
    WHERE id_commande = ?
      AND id_utilisateur = ?`,
    [id, session.idUtilisateur],
  );

  if (commandes.length === 0) {
    notFound();
  }

  const commande = commandes[0];

  const [lignesCommande] = await pool.query(
    `SELECT
      nom_article_commande,
      quantite_article_commande,
      prix_unitaire_final
    FROM lignescommande
    WHERE id_commande = ?`,
    [commande.id_commande],
  );

  const totalCommande = lignesCommande.reduce((total, ligne) => {
    return (
      total +
      Number(ligne.prix_unitaire_final) * ligne.quantite_article_commande
    );
  }, 0);

  const libellesStatut = {
    en_preparation: "En préparation",
    expediee: "Expédiée",
    livree: "Livrée",
  };

  return (
    <Container className={`${styles["bloc-container"]} py-5`}>
      <h1>Commande #{commande.id_commande}</h1>

      <p>
        Passée le {new Date(commande.date_commande).toLocaleDateString("fr-FR")}
      </p>

      <p>Statut : {libellesStatut[commande.statut_commande]}</p>

      <h2 className="mt-4">Articles commandés</h2>

      <Table responsive>
        <thead>
          <tr>
            <th>Article</th>
            <th>Prix unitaire</th>
            <th>Quantité</th>
            <th>Sous-total</th>
          </tr>
        </thead>

        <tbody>
          {lignesCommande.map((ligne) => {
            const sousTotal =
              Number(ligne.prix_unitaire_final) *
              ligne.quantite_article_commande;

            return (
              <tr key={ligne.nom_article_commande}>
                <td>{ligne.nom_article_commande}</td>
                <td>{Number(ligne.prix_unitaire_final).toFixed(2)} €</td>
                <td>{ligne.quantite_article_commande}</td>
                <td>{sousTotal.toFixed(2)} €</td>
              </tr>
            );
          })}
        </tbody>
      </Table>

      <p className="fs-4 fw-bold text-end">
        Total : {totalCommande.toFixed(2)} €
      </p>
    </Container>
  );
}
