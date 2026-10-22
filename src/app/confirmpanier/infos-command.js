"use client";
import Image from "next/image";
import styles from "./confirm-panier.module.css";
import { Table } from "react-bootstrap";
import { usePanier } from "@/context/PanierContext";

export default function InfosCommande() {
  const { panier, prixTotalPanier } = usePanier();
  return (
    <>
      <Table responsive className="justify-content-center align-items-center">
        <thead>
          <tr>
            <th>Image de l'article</th>
            <th>Nom de l'article</th>
            <th>Prix de l'article</th>
            <th>Quantité</th>
          </tr>
        </thead>
        <tbody>
          {panier.map((articlePanier) => (
            <tr key={articlePanier.id_article}>
              <td>
                <Image
                  src={articlePanier.image_article}
                  alt={articlePanier.nom_article}
                  width={100}
                  height={100}
                />
              </td>
              <td className={styles["nom-article"]}>
                {articlePanier.nom_article}
              </td>
              <td className={styles["prix-article"]}>
                {articlePanier.prix_article} €
              </td>
              <td className={styles["quantite-article"]}>
                {articlePanier.quantite}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="mt-4">
        <span className={styles["prix-total"]}>
          Prix total - {prixTotalPanier.toFixed(2)} €
        </span>
      </div>
    </>
  );
}
