"use client";
import { Dropdown } from "react-bootstrap";
import styles from "./MenuEspaceClient.module.css";
import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import BoutonSecondaire from "@/composants/Boutons/BoutonSecondaire/BoutonSecondaire";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function MenuEspaceClient({ session }) {
  const estConnecte = Boolean(session);
  const estAdmin = session?.role === "admin";
  const router = useRouter();
  const [menuOuvert, setMenuOuvert] = useState(false);

  async function gererDeconnexion() {
    setMenuOuvert(false);
    const reponse = await fetch("/api/auth/deconnexion", {
      method: "POST",
    });

    if (!reponse.ok) {
      return;
    }

    router.replace("/");
    router.refresh();
  }
  return (
    <Dropdown show={menuOuvert} onToggle={setMenuOuvert} className="">
      <Dropdown.Toggle variant="" id="dropdown-basic">
        Espace Client
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles["espace-client-menu"]} >
        {!estConnecte && (
          <>
            <Link href="/connexion" onClick={() => setMenuOuvert(false)}>
              <BoutonPrincipal texte="Connexion" />
            </Link>
            <Link href="/inscription" onClick={() => setMenuOuvert(false)}>
              <BoutonSecondaire texte="S'inscrire" />
            </Link>
          </>
        )}
        {estConnecte && !estAdmin && (
          <>
            <Link
              href={"/historiquecommandes"}
              onClick={() => setMenuOuvert(false)}
              className={styles["historique"]}
            >
              Historique des commandes
            </Link>
            <BoutonPrincipal
              texte="Déconnexion"
              onClick={() => {
                gererDeconnexion();
                setMenuOuvert(false);
              }}
            />
          </>
        )}

        {estConnecte && estAdmin && (
          <>
            <BoutonPrincipal
              texte="Déconnexion"
              onClick={() => {
                gererDeconnexion();
                setMenuOuvert(false);
              }}
            />
          </>
        )}
      </Dropdown.Menu>
    </Dropdown>
  );
}
