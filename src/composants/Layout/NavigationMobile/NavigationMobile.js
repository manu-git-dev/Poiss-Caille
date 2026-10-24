"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./NavigationMobile.module.css";

function IconeAccueil() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" />
    </svg>
  );
}

function IconeCatalogue() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function IconePanier() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 5h2l2 10h10l2-7H7" />
      <circle cx="9" cy="19" r="1" />
      <circle cx="17" cy="19" r="1" />
    </svg>
  );
}

export default function NavigationMobile() {
  const pathname = usePathname();

  const liens = [
    { href: "/", libelle: "Accueil", icone: <IconeAccueil /> },
    {
      href: "/catalogue",
      libelle: "Catalogue",
      icone: <IconeCatalogue />,
    },
    {
      href: "/panier",
      libelle: "Panier",
      icone: <IconePanier />,
    },
  ];

  function lienEstActif(href) {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  }

  return (
    <nav
      className={`${styles["navigation-mobile"]} d-lg-none`}
      aria-label="Navigation principale mobile"
    >
      {liens.map((lien) => {
        const estActif = lienEstActif(lien.href);

        return (
          <Link
            key={lien.href}
            href={lien.href}
            className={`${styles["lien-navigation"]} ${
              estActif ? styles["lien-actif"] : ""
            }`}
            aria-current={estActif ? "page" : undefined}
          >
            <span className={styles["icone"]}>{lien.icone}</span>
            <span>{lien.libelle}</span>
          </Link>
        );
      })}
    </nav>
  );
}
