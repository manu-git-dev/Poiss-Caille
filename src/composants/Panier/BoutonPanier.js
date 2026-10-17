"use client";
import { Dropdown } from "react-bootstrap";
import styles from "./BoutonPanier.module.css";

export default function BoutonPanier() {
  return (
    <>
      <Dropdown>
        <Dropdown.Toggle variant="" className={styles["bouton-panier"]}>
          <img src="/icons/icon-panier.png" alt="test" />
          <span>Panier</span>
        </Dropdown.Toggle>
        <Dropdown.Menu className={styles["espace-client-menu"]}>
          <span>Le panier est en cours de création.</span>
        </Dropdown.Menu>
      </Dropdown>
    </>
  );
}
