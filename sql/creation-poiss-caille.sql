-- Poiss'Caille : schema valide avec Manu.
-- Cible : MySQL 8.0.16 minimum (contraintes CHECK appliquees).
-- A executer une seule fois pour creer les tables dans une base vide.
-- Aucune suppression de base ou de table existante.

CREATE DATABASE IF NOT EXISTS poiss_caille
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE poiss_caille;

CREATE TABLE roles (
  id_role INT NOT NULL AUTO_INCREMENT,
  nom_role VARCHAR(30) NOT NULL,
  PRIMARY KEY (id_role),
  CONSTRAINT uq_role_nom UNIQUE (nom_role)
) ENGINE=InnoDB;

CREATE TABLE utilisateurs (
  id_utilisateur INT NOT NULL AUTO_INCREMENT,
  prenom_utilisateur VARCHAR(50) NOT NULL,
  nom_utilisateur VARCHAR(50) NOT NULL,
  mail_utilisateur VARCHAR(255) NOT NULL,
  motdepasse_hash VARCHAR(255) NOT NULL,
  date_creation_utilisateur DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  id_role INT NOT NULL,
  PRIMARY KEY (id_utilisateur),
  CONSTRAINT uq_utilisateur_mail UNIQUE (mail_utilisateur),
  CONSTRAINT fk_utilisateur_role FOREIGN KEY (id_role)
    REFERENCES roles (id_role) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE categoriesarticle (
  id_categorie INT NOT NULL AUTO_INCREMENT,
  nom_categorie VARCHAR(100) NOT NULL,
  PRIMARY KEY (id_categorie),
  CONSTRAINT uq_categorie_nom UNIQUE (nom_categorie)
) ENGINE=InnoDB;

CREATE TABLE articles (
  id_article INT NOT NULL AUTO_INCREMENT,
  image_article VARCHAR(500) NOT NULL,
  nom_article VARCHAR(150) NOT NULL,
  prix_article DECIMAL(7,2) NOT NULL,
  promotion_article TINYINT UNSIGNED NOT NULL DEFAULT 0,
  caracteristique_article TEXT NOT NULL,
  description_article TEXT NOT NULL,
  stock_article INT NOT NULL DEFAULT 0,
  date_creation_article DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  id_categorie INT NOT NULL,
  PRIMARY KEY (id_article),
  CONSTRAINT ck_article_prix CHECK (prix_article > 0),
  CONSTRAINT ck_article_promotion CHECK (promotion_article BETWEEN 0 AND 99),
  CONSTRAINT ck_article_stock CHECK (stock_article >= 0),
  CONSTRAINT fk_article_categorie FOREIGN KEY (id_categorie)
    REFERENCES categoriesarticle (id_categorie) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE codepromo (
  id_code_promo INT NOT NULL AUTO_INCREMENT,
  nom_code_promo VARCHAR(50) NOT NULL,
  pourcentage_code_promo TINYINT UNSIGNED NOT NULL,
  code_promo_actif BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (id_code_promo),
  CONSTRAINT uq_code_promo_nom UNIQUE (nom_code_promo),
  CONSTRAINT ck_code_promo_pourcentage CHECK (pourcentage_code_promo BETWEEN 1 AND 99),
  CONSTRAINT ck_code_promo_actif CHECK (code_promo_actif IN (0, 1))
) ENGINE=InnoDB;

CREATE TABLE commandes (
  id_commande INT NOT NULL AUTO_INCREMENT,
  date_commande DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  frais_livraison DECIMAL(4,2) NOT NULL,
  statut_commande VARCHAR(50) NOT NULL DEFAULT 'en_preparation',
  numero_commande VARCHAR(30) NOT NULL,
  id_code_promo INT DEFAULT NULL,
  id_utilisateur INT NOT NULL,
  PRIMARY KEY (id_commande),
  CONSTRAINT uq_commande_numero UNIQUE (numero_commande),
  CONSTRAINT ck_commande_livraison CHECK (frais_livraison >= 0),
  CONSTRAINT ck_commande_statut CHECK (statut_commande IN ('en_preparation', 'expediee', 'livree')),
  CONSTRAINT fk_commande_code_promo FOREIGN KEY (id_code_promo)
    REFERENCES codepromo (id_code_promo) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT fk_commande_utilisateur FOREIGN KEY (id_utilisateur)
    REFERENCES utilisateurs (id_utilisateur) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE lignescommande (
  id_article INT NOT NULL,
  id_commande INT NOT NULL,
  quantite_article_commande INT NOT NULL,
  nom_article_commande VARCHAR(150) NOT NULL,
  prix_unitaire_initial DECIMAL(7,2) NOT NULL,
  prix_unitaire_final DECIMAL(7,2) NOT NULL,
  PRIMARY KEY (id_article, id_commande),
  CONSTRAINT ck_ligne_quantite CHECK (quantite_article_commande >= 1),
  CONSTRAINT ck_ligne_prix_initial CHECK (prix_unitaire_initial > 0),
  CONSTRAINT ck_ligne_prix_final CHECK (prix_unitaire_final >= 0),
  CONSTRAINT fk_ligne_article FOREIGN KEY (id_article)
    REFERENCES articles (id_article) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT fk_ligne_commande FOREIGN KEY (id_commande)
    REFERENCES commandes (id_commande) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE avis (
  id_avis INT NOT NULL AUTO_INCREMENT,
  contenu_avis VARCHAR(1000) NOT NULL,
  note_avis TINYINT UNSIGNED NOT NULL,
  date_avis DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  id_article INT NOT NULL,
  id_utilisateur INT NOT NULL,
  PRIMARY KEY (id_avis),
  CONSTRAINT uq_avis_utilisateur_article UNIQUE (id_utilisateur, id_article),
  CONSTRAINT ck_avis_note CHECK (note_avis BETWEEN 1 AND 5),
  CONSTRAINT fk_avis_article FOREIGN KEY (id_article)
    REFERENCES articles (id_article) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT fk_avis_utilisateur FOREIGN KEY (id_utilisateur)
    REFERENCES utilisateurs (id_utilisateur) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB;

INSERT INTO roles (nom_role) VALUES ('client'), ('admin');

-- Regles restant a gerer dans le serveur de l'application :
-- Refuser les textes obligatoires vides ou constitues uniquement d'espaces.
-- Attribuer le role client a l'inscription et verifier les autorisations.
-- Autoriser un avis uniquement apres un achat de l'article.
-- Generer un numero de commande unique.
-- Calculer prix, reductions et frais de livraison depuis les donnees fiables.
-- Creer la commande avec au moins une ligne et decrementer le stock dans
-- une transaction, apres verification du stock, sans double validation.
-- Copier noms et prix lors de l'achat ; ne pas recalculer les anciens achats
-- depuis les prix ou les pourcentages actuels du catalogue.
