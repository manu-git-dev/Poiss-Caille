"use client";
import { Dropdown } from "react-bootstrap";
import styles from "./BoutonPanier.module.css";
import { usePanier } from "@/context/PanierContext";
import ArticlePanier from "./ArticlePanier";
import LignesPrixPanier from "./LignesPrixPanier";

export default function BoutonPanier({ session }) {
  const { panier } = usePanier();

  return (
    <>
      <Dropdown>
        <Dropdown.Toggle variant="" className={styles["bouton-panier"]}>
          <img src="/icons/icon-panier.png" alt="test" />
          <span>Panier</span>
        </Dropdown.Toggle>
        <Dropdown.Menu className={styles["espace-client-menu"]}>
          {panier.map((articlePanier) => (
            <ArticlePanier
              key={articlePanier.id_article}
              articlePanier={articlePanier}
            />
          ))}
          <LignesPrixPanier session={session} />
        </Dropdown.Menu>
      </Dropdown>
    </>
  );
}
