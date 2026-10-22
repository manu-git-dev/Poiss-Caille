import { Container } from "react-bootstrap";
import styles from "./confirm-panier.module.css";
import PageConfirmPanier from "./page-confirm-panier";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function pageConfirmPanier() {
  const session = await getSession();
  if (!session?.idUtilisateur) {
    redirect("/connexion");
  }

  return (
    <Container className={styles["container-page"]}>
      <PageConfirmPanier />
    </Container>
  );
}
