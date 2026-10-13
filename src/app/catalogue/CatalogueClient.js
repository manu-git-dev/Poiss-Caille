"use client";
import { Form, FormCheck } from "react-bootstrap";
import styles from "./page-catalogue.module.css";
import BoutonPrincipal from "@/composants/Boutons/BoutonPrincipal/BoutonPrincipal";
import { useState } from "react";
import CardArticle from "@/composants/Cards/CardArticle/CardArticle";

export default function CatalogueClient({ articles, categories }) {
  const [inputRecherche, setInputRecherche] = useState("");

  const articlesFiltres = articles.filter((article) =>
    article.nom_article.toLowerCase().includes(inputRecherche.toLowerCase()),
  );
  
  
  return (
    <>
      <section className="">
        <h1>Catalogue</h1>

        <div className="row g-2 align-items-center justify-content-center">
          <div className="col-8">
            <Form.Control
              
              type="search"
              value={inputRecherche}
              onChange={(event) => setInputRecherche(event.target.value)}
              placeholder="Rechercher un article"
            />
          </div>

          <div className="col-2 d-grid">
            <BoutonPrincipal texte="Rechercher" />
          </div>
        </div>
      </section>
      <div className="row g-4 mt-2">
        <aside className="col-12 col-lg-3">
          <div className={styles["filtre-categorie"]}>
            <p className="">Filtrer par catégories :</p>
            {categories.map((categorie) => (
              <FormCheck key={categorie.id_categorie} label={categorie.nom_categorie} className="mb-2" />
            ))}
          </div>
        </aside>
        <section className="col-12 col-lg-9">
          <div className="row g-4">
            {articlesFiltres.map((article) => (
              <div
                key={article.id_article}
                className="col-12 col-md-6 col-xl-4"
              >
                <CardArticle article={article} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
