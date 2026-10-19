"use client";
import { Dropdown } from "react-bootstrap";
import styles from "./BoutonPanier.module.css";
import { usePanier } from "@/context/PanierContext";
import ArticlePanier from "./ArticlePanier";
import LignesPrixPanier from "./LignesPrixPanier";
import { useState } from "react";

export default function BoutonPanier({ session }) {
  const { panier } = usePanier();
  const [menuOuvert, setMenuOuvert] = useState(false);

  return (
    <>
      <Dropdown show={menuOuvert} onToggle={setMenuOuvert}>
        <Dropdown.Toggle variant="" className={styles["bouton-panier"]}>
          <img src="/icons/icon-panier.png" alt="test" />
          <span>Panier</span>
        </Dropdown.Toggle>
        <Dropdown.Menu className={panier.length === 0 ? styles["menu-panier-vide"] : styles["menu-panier"]}>
          {panier.map((articlePanier) => (
            <ArticlePanier
              key={articlePanier.id_article}
              articlePanier={articlePanier}
            />
          ))}
          <LignesPrixPanier session={session}  setMenuOuvert={setMenuOuvert} />
        </Dropdown.Menu>
      </Dropdown>
    </>
  );
}


