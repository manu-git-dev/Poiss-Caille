"use client";
import { Dropdown } from "react-bootstrap";
import styles from "./BoutonPanier.module.css";
import LignesPanier from "./ArticlesPanier";
import LignesPrixPanier from "./LignesPrixPanier";
import { usePanier } from "@/context/PanierContext";

export default function BoutonPanier({ session }) {
  const { panier } = usePanier();
  return (
    <>
      <Dropdown>
        <Dropdown.Toggle variant="" className={styles["bouton-panier"]}>
          <img src="/icons/icon-panier.png" alt="test" />
          <span>
            Panier ({panier.reduce((total, ligne) => total + ligne.quantite, 0)}
            )
          </span>
        </Dropdown.Toggle>
        <Dropdown.Menu className={styles["espace-client-menu"]}>
          {panier.length === 0 ? (
            <span>Votre panier est vide</span>
          ) : (
            <>
              {panier.map((articlePanier) => (
                <LignesPanier
                  key={articlePanier.id_article}
                  articlePanier={articlePanier}
                />
              ))}

              <LignesPrixPanier panier = {panier} session={session}/>
            </>
          )}
        </Dropdown.Menu>
      </Dropdown>
    </>
  );
}
