"use client";

import { Dropdown, Toast, ToastContainer } from "react-bootstrap";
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
  const [messageErreur, setMessageErreur] = useState("");

  async function gererDeconnexion() {
    setMenuOuvert(false);
    setMessageErreur("");

    try {
      const reponse = await fetch("/api/auth/deconnexion", {
        method: "POST",
      });

      if (!reponse.ok) {
        const resultat = await reponse.json();
        setMessageErreur(resultat.message || "Impossible de se déconnecter.");
        return;
      }

      router.replace("/");
      router.refresh();
    } catch (erreur) {
      console.error("Erreur lors de la déconnexion :", erreur);
      setMessageErreur("Une erreur est survenue lors de la déconnexion.");
    }
  }

  return (
    <>
      <Dropdown show={menuOuvert} onToggle={setMenuOuvert} className="">
        <Dropdown.Toggle variant="" id="dropdown-basic">
          Espace Client
        </Dropdown.Toggle>

        <Dropdown.Menu className={styles["espace-client-menu"]}>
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
                href="/historiquecommandes"
                onClick={() => setMenuOuvert(false)}
              >
                <span className={styles["historique"]}>
                  Historique des commandes
                </span>
              </Link>
              <BoutonPrincipal texte="Déconnexion" onClick={gererDeconnexion} />
            </>
          )}

          {estConnecte && estAdmin && (
            <BoutonPrincipal texte="Déconnexion" onClick={gererDeconnexion} />
          )}
        </Dropdown.Menu>
      </Dropdown>

      <ToastContainer position="bottom-end" className="p-3">
        <Toast
          bg="danger"
          show={Boolean(messageErreur)}
          onClose={() => setMessageErreur("")}
          delay={5000}
          autohide
        >
          <Toast.Header>
            <strong className="me-auto">Erreur</strong>
          </Toast.Header>
          <Toast.Body className="text-white">{messageErreur}</Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  );
}
