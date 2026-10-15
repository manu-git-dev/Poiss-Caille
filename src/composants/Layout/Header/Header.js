import { Container } from "react-bootstrap";
import BoutonPanier from "@/composants/Boutons/BoutonPanier/BoutonPanier";
import Logo from "@/composants/Logo/Logo";
import MenuEspaceClient from "@/composants/Menus/MenuEspaceClient/MenuEspaceClient";
import styles from "./Header.module.css";
import Link from "next/link";
import { getSession } from "@/lib/session";


export default async function Header() {
  const session = await getSession();
  return (
    <>
      <header className={styles["header"]}>
        <Container className={styles["container-header"]}>
          <Link href="/"><Logo /></Link>
          <nav className={styles["nav-header"]}>
            <Link href="/">Accueil</Link>
            <Link href="/catalogue">Catalogue</Link>
            <Link href="">A propos</Link>
          </nav>
          <div className={styles["bloc-espace-client-panier"]}>
            <MenuEspaceClient session = {session}/>
            <BoutonPanier session = {session} />
          </div>
        </Container>
      </header>
    </>
  );
}
