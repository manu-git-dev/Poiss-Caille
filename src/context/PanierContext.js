"use client";
import { createContext, useContext, useState } from "react";

const PanierContexte = createContext(null);

export default function PanierProvider({ children }) {
  const [panier, setPanier] = useState([]);
  function ajouterArticle(article) {
    setPanier((articlesActuels) => {
      const articleExistant = articlesActuels.find(
        (ligne) => ligne.id_article === article.id_article,
      );
      if (articleExistant) {
        return articlesActuels.map((ligne) =>
          ligne.id_article === article.id_article
            ? { ...ligne, quantite: ligne.quantite + 1 }
            : ligne,
        );
      }
      return [...articlesActuels, { ...article, quantite: 1 }];
    });
  }

  function augmenterQuantite(idArticle) {
    setPanier((articleActuels) => {
      return articleActuels.map((ligne) =>
        ligne.id_article === idArticle
          ? { ...ligne, quantite: ligne.quantite + 1 }
          : ligne,
      );
    });
  }
  function diminuerQuantite(idArticle) {
    setPanier((articlesActuels) => {
      return articlesActuels.map((ligne) => {
        if (ligne.id_article === idArticle) {
          if (ligne.quantite > 1) {
            return { ...ligne, quantite: ligne.quantite - 1 };
          }
        }

        return ligne;
      });
    });
  }

  function supprimerDuPanier(idArticle) {
    setPanier((articleActuels) => {
      return articleActuels.filter((ligne) => ligne.id_article !== idArticle);
    });
  }

  function reinitialiserPanier() {
    setPanier([]);
  }
  const prixTotalPanier = panier.reduce(
    (somme, article) => somme + Number(article.prix_article) * article.quantite,
    0,
  );

  return (
    <PanierContexte.Provider
      value={{
        panier,
        ajouterArticle,
        augmenterQuantite,
        diminuerQuantite,
        supprimerDuPanier,
        reinitialiserPanier,
        prixTotalPanier,
      }}
    >
      {children}
    </PanierContexte.Provider>
  );
}
export function usePanier() {
  const contextPanier = useContext(PanierContexte);

  return contextPanier;
}
