import { Container } from "react-bootstrap";
import Logo from "@/composants/Logo/Logo";
import MenuEspaceClient from "@/composants/Menus/MenuEspaceClient/MenuEspaceClient";
import styles from "./Header.module.css";
import Link from "next/link";
import { getSession } from "@/lib/session";
import BoutonPanier from "@/composants/Panier/BoutonPanier";
import MenuMobile from "../MenuMobile/MenuMobile";

export default async function Header() {
  const session = await getSession();
  return (
    <>
      <header className={styles["header"]}>
        <Container className={styles["container-header"]}>
          <Link href="/">
            <Logo />
          </Link>
          <nav className={`${styles["nav-header"]} d-none d-lg-flex`}>
            <Link href="/">Accueil</Link>
            <Link href="/catalogue">Catalogue</Link>
          </nav>
          <div
            className={`${styles["bloc-espace-client-panier"]} d-none d-lg-flex`}
          >
            <MenuEspaceClient session={session} />
            <BoutonPanier session={session} />
          </div>
          <MenuMobile session={session} />
        </Container>
      </header>
    </>
  );
}
