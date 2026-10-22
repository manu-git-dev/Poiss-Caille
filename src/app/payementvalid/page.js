import { getSession } from "@/lib/session";
import Link from "next/link";
import { Container } from "react-bootstrap";
import styles from "./payementvalid.module.css";
import { redirect } from "next/navigation";

export default async function PayementValid() {
  const session = await getSession();

  if (!session?.idUtilisateur) {
    redirect("/connexion");
  }
  return (
    <Container className={styles["container-page"]}>
      <section className="d-flex flex-column align-items-center justify-content-center">
        <h1>Merci pour votre achat.</h1>
        <p>
          Vous pouvez retrouver votre commande dans l'onglet espace client,
          historique des commmandes, ou en{" "}
          <Link href={"/historiquecommandes"}><span className={styles["link"]}>cliquant ici.</span></Link>
        </p>
      </section>
    </Container>
  );
}
