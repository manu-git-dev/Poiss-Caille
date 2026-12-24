import { getSession } from "@/lib/session";
import Link from "next/link";
import { Container } from "react-bootstrap";
import styles from "./paiement-valide.module.css";
import { redirect } from "next/navigation";

export default async function PaiementValide() {
  const session = await getSession();

  if (!session?.idUtilisateur) {
    redirect("/connexion");
  }
  return (
    <Container className={styles["container-page"]}>
      <section className={styles["section-confirmation"]}>
        <span className={styles["icone-succes"]} aria-hidden="true">
          ✓
        </span>
        <h1>Merci pour votre achat !</h1>
        <p className={styles["texte-confirmation"]}>
          Vous pouvez retrouver votre commande dans l&apos;espace client, rubrique
          historique des commandes, ou en{" "}
          <Link href={"/historiquecommandes"} className={styles["link"]}>
            cliquant ici.
          </Link>
        </p>
      </section>
    </Container>
  );
}
