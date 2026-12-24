"use client";
import { Form, FormCheck, FormLabel } from "react-bootstrap";
import styles from "./page-catalogue.module.css";
import { useState } from "react";
import CardArticle from "@/composants/Cards/CardArticle/CardArticle";

export default function CatalogueClient({ articles, categories }) {
  const [inputRecherche, setInputRecherche] = useState("");
  const [filtreCategorie, setFiltreCategorie] = useState([]);

  const articlesFiltres = articles.filter((article) => {
    const correspondRecherche = article.nom_article
      .toLowerCase()
      .includes(inputRecherche.toLowerCase());

    const correspondCategorie =
      filtreCategorie.length === 0 ||
      filtreCategorie.includes(article.id_categorie);

    return correspondRecherche && correspondCategorie;
  });

  return (
    <>
      <section className="">
        <h1>Catalogue</h1>

        <div className="row g-3 align-items-end justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <FormLabel>Rechercher un article</FormLabel>
            <Form.Control
              type="search"
              value={inputRecherche}
              onChange={(event) => setInputRecherche(event.target.value)}
              placeholder="Rechercher un article"
            />
          </div>

          <div className="col-12 d-lg-none">
            <FormLabel>Catégorie</FormLabel>
            <Form.Select
              value={filtreCategorie[0] ?? ""}
              onChange={(event) => {
                const idCategorie = Number(event.target.value);
                setFiltreCategorie(idCategorie ? [idCategorie] : []);
              }}
            >
              <option value="">Toutes les catégories</option>
              {categories.map((categorie) => (
                <option
                  key={categorie.id_categorie}
                  value={categorie.id_categorie}
                >
                  {categorie.nom_categorie}
                </option>
              ))}
            </Form.Select>
          </div>
        </div>
      </section>
      <div className="row g-4 mt-2">
        <aside className="col-lg-3 d-none d-lg-block">
          <div className={styles["filtre-categorie"]}>
            <p className="">Filtrer par catégorie :</p>
            {categories.map((categorie) => (
              <FormCheck
                key={categorie.id_categorie}
                label={categorie.nom_categorie}
                className="mb-2"
                value={categorie.id_categorie}
                checked={filtreCategorie.includes(categorie.id_categorie)}
                onChange={(event) => {
                  const idCategorie = Number(event.target.value);

                  if (event.target.checked) {
                    setFiltreCategorie([...filtreCategorie, idCategorie]);
                  } else {
                    setFiltreCategorie(
                      filtreCategorie.filter((id) => id !== idCategorie),
                    );
                  }
                }}
              />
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
            {articlesFiltres.length === 0 ? <span>Aucun résultat.</span> : null}
          </div>
        </section>
      </div>
    </>
  );
}
