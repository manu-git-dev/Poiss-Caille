import { Container } from "react-bootstrap";
import { getSession } from "@/lib/session";
import PanierClient from "./PanierClient";
import styles from "./panier.module.css";

export default async function PanierPage() {
  const session = await getSession();

  return (
    <Container className={styles["container-panier"]}>
      <PanierClient session={session} />
    </Container>
  );
}
