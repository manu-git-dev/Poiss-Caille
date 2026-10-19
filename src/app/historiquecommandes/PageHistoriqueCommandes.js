"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";

export default function PageHistoriqueCommandes() {
  const [commandes, setCommandes] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    async function recupererCommandes() {
      try {
        const reponse = await fetch("/api/commandes");
        const resultat = await reponse.json();

        if (!reponse.ok) {
          throw new Error(resultat.message);
        }

        setCommandes(resultat.commandes);
      } catch (erreur) {
        setErreur(erreur.message);
      } finally {
        setChargement(false);
      }
    }

    recupererCommandes();
  }, []);

  const libellesStatut = {
    en_preparation: "En préparation",
    expediee: "Expédiée",
    livree: "Livrée",
  };

  if (chargement) {
    return <p>Chargement de vos commandes…</p>;
  }

  if (erreur) {
    return <p>{erreur}</p>;
  }

  if (commandes.length === 0) {
    return <p>Vous n’avez encore passé aucune commande.</p>;
  }

  return (
    <Table responsive>
      <thead>
        <tr>
          <th>Commande</th>
          <th>Date</th>
          <th>Statut</th>
          <th>Total</th>
          <th>Consulter</th>
        </tr>
      </thead>

      <tbody>
        {commandes.map((commande) => {
          const total = Number(commande.total_articles);

          return (
            <tr key={commande.id_commande}>
              <td>#{commande.id_commande}</td>
              <td>
                {new Date(commande.date_commande).toLocaleDateString("fr-FR")}
              </td>
              <td>{libellesStatut[commande.statut_commande]}</td>
              <td>{total.toFixed(2)} €</td>
              <td>
                <Link href={`/historiquecommandes/${commande.id_commande}`}>
                  <Image
                    src={"/icons/icon-search.png"}
                    width={32}
                    height={32}
                    alt="icon-loupe"
                  />
                </Link>
              </td>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
}
