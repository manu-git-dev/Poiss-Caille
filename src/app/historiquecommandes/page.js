import { Container } from "react-bootstrap";
import PageHistoriqueCommandes from "./PageHistoriqueCommandes";
import styles from "./historique-commandes.module.css";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function historiqueCommandes() {
  const session = await getSession();
  if (!session?.idUtilisateur) {
    redirect("/connexion");
  }
  return (
    <>
      <Container className={`${styles["bloc-container"]}`}>
        <PageHistoriqueCommandes />
      </Container>
    </>
  );
}
