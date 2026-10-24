"use client";

import { Dropdown, Toast, ToastContainer } from "react-bootstrap";
import styles from "./MenuEspaceClient.module.css";
import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import BoutonSecondaire from "@/composants/Boutons/BoutonSecondaire/BoutonSecondaire";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function MenuEspaceClient({
  session,
  variante = "dropdown",
  onNaviguer,
}) {
  const estConnecte = Boolean(session);
  const estAdmin = session?.role === "admin";
  const router = useRouter();
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [messageErreur, setMessageErreur] = useState("");

  function fermerNavigation() {
    setMenuOuvert(false);
    onNaviguer?.();
  }

  async function gererDeconnexion() {
    fermerNavigation();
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

  function contenuEspaceClient() {
    return (
      <>
        {!estConnecte && (
          <>
            <Link href="/connexion" onClick={fermerNavigation}>
              <BoutonPrincipal texte="Connexion" />
            </Link>

            <Link href="/inscription" onClick={fermerNavigation}>
              <BoutonSecondaire texte="S'inscrire" />
            </Link>
          </>
        )}

        {estConnecte && !estAdmin && (
          <>
            <Link
              href="/historiquecommandes"
              className={styles["historique"]}
              onClick={fermerNavigation}
            >
              Historique des commandes
            </Link>

            <BoutonPrincipal
              texte="Déconnexion"
              onClick={gererDeconnexion}
            />
          </>
        )}

        {estConnecte && estAdmin && (
          <BoutonPrincipal texte="Déconnexion" onClick={gererDeconnexion} />
        )}
      </>
    );
  }

  return (
    <>
      {variante === "mobile" ? (
        <div className={styles["menu-mobile-compte"]}>
          {contenuEspaceClient()}
        </div>
      ) : (
        <Dropdown show={menuOuvert} onToggle={setMenuOuvert}>
          <Dropdown.Toggle variant="" id="dropdown-espace-client">
            Espace Client
          </Dropdown.Toggle>

          <Dropdown.Menu className={styles["espace-client-menu"]}>
            {contenuEspaceClient()}
          </Dropdown.Menu>
        </Dropdown>
      )}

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
