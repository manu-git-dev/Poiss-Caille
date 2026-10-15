"use client";

import { createContext, useContext, useEffect, useState } from "react";

const PanierContext = createContext(null);

export default function PanierProvider({ children }) {
  const [panier, setPanier] = useState([]);
  const [panierCharge, setPanierCharge] = useState(false);
  useEffect(() => {
    const panierSauvegarde = localStorage.getItem("poiss-caille-panier");

    if (panierSauvegarde) {
      try {
        setPanier(JSON.parse(panierSauvegarde));
      } catch {
        localStorage.removeItem("poiss-caille-panier");
      }
    }

    setPanierCharge(true);
  }, []);
  useEffect(() => {
    if (!panierCharge) {
      return;
    }

    localStorage.setItem("poiss-caille-panier", JSON.stringify(panier));
  }, [panier, panierCharge]);
  
  function ajouterAuPanier(article) {
    setPanier((panierActuel) => {
      const ligneExistante = panierActuel.find(
        (ligne) => ligne.id_article === article.id_article,
      );

      if (ligneExistante) {
        return panierActuel.map((ligne) =>
          ligne.id_article === article.id_article
            ? { ...ligne, quantite: ligne.quantite + 1 }
            : ligne,
        );
      }

      return [...panierActuel, { ...article, quantite: 1 }];
    });
  }
  function augmenterQuantite(idArticle) {
    setPanier((panierActuel) =>
      panierActuel.map((ligne) => {
        if (ligne.id_article !== idArticle) {
          return ligne;
        }

        if (ligne.quantite >= ligne.stock_article) {
          return ligne;
        }

        return {
          ...ligne,
          quantite: ligne.quantite + 1,
        };
      }),
    );
  }

  function diminuerQuantite(idArticle) {
    setPanier((panierActuel) => {
      const ligne = panierActuel.find(
        (article) => article.id_article === idArticle,
      );

      if (!ligne) {
        return panierActuel;
      }

      if (ligne.quantite === 1) {
        return panierActuel.filter(
          (article) => article.id_article !== idArticle,
        );
      }

      return panierActuel.map((article) =>
        article.id_article === idArticle
          ? { ...article, quantite: article.quantite - 1 }
          : article,
      );
    });
  }

  function supprimerDuPanier(idArticle) {
    setPanier((panierActuel) =>
      panierActuel.filter((article) => article.id_article !== idArticle),
    );
  }
  const prixArticles = panier.reduce((total, articlePanier) => {
    const prixUnitaire =
      Number(articlePanier.prix_article) *
      (1 - Number(articlePanier.promotion_article) / 100);

    return total + prixUnitaire * articlePanier.quantite;
  }, 0);

  const fraisLivraison = panier.length > 0 && prixArticles < 50 ? 9 : 0;

  const prixTotal = prixArticles + fraisLivraison;

  return (
    <PanierContext.Provider
      value={{
        panier,
        ajouterAuPanier,
        augmenterQuantite,
        diminuerQuantite,
        supprimerDuPanier,
        prixArticles,
        fraisLivraison,
        prixTotal,
      }}
    >
      {children}
    </PanierContext.Provider>
  );
}

export function usePanier() {
  const contextePanier = useContext(PanierContext);

  if (contextePanier === null) {
    throw new Error("UsePanier doit être utilisé dans PanierProvider.");
  }

  return contextePanier;
}
