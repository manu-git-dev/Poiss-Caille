"use client";

import { useState } from "react";
import Offcanvas from "react-bootstrap/Offcanvas";
import MenuEspaceClient from "@/composants/Menus/MenuEspaceClient/MenuEspaceClient";
import styles from "./MenuMobile.module.css";

export default function MenuMobile({ session }) {
  const [menuOuvert, setMenuOuvert] = useState(false);

  function fermerMenu() {
    setMenuOuvert(false);
  }

  return (
    <>
      <button
        type="button"
        className={`${styles["bouton-menu"]} d-lg-none`}
        onClick={() => setMenuOuvert(true)}
        aria-label="Ouvrir le menu"
        aria-expanded={menuOuvert}
      >
        <span />
        <span />
        <span />
      </button>

      <Offcanvas
        show={menuOuvert}
        onHide={fermerMenu}
        placement="end"
        className={styles["panneau-menu"]}
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Espace client</Offcanvas.Title>
        </Offcanvas.Header>

        <Offcanvas.Body>
          <MenuEspaceClient
            session={session}
            variante="mobile"
            onNaviguer={fermerMenu}
          />
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
