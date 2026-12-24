-- Poiss'Caille : catégories et 24 articles fictifs de démonstration.
-- Compatible avec les tables du fichier creation-poiss-caille.sql (XAMPP / MariaDB).
-- Prix et caractéristiques inventés pour le projet, sans valeur de fiche fabricant.
-- Seules CategoriesArticle et Articles reçoivent des données.
-- Les images sont des URL publiques Next.js : /images/produits/nom.png.
-- prix_article = prix AVANT promotion ; promotion_article = pourcentage.
-- Les identifiants et dates sont générés par la base.
-- Réimport séquentiel : catégories existantes conservées ; articles déjà présents
-- avec le même nom dans la même catégorie ignorés, sans modifier leurs données.
-- Importer le fichier entier dans phpMyAdmin ; ne pas lancer deux imports simultanés.

SET NAMES utf8mb4;
USE poiss_caille;
START TRANSACTION;

-- 1. Catégories
INSERT INTO categoriesarticle (nom_categorie)
SELECT 'Cannes'
WHERE NOT EXISTS (SELECT 1 FROM categoriesarticle WHERE nom_categorie = 'Cannes');

INSERT INTO categoriesarticle (nom_categorie)
SELECT 'Moulinets'
WHERE NOT EXISTS (SELECT 1 FROM categoriesarticle WHERE nom_categorie = 'Moulinets');

INSERT INTO categoriesarticle (nom_categorie)
SELECT 'Poissons nageurs'
WHERE NOT EXISTS (SELECT 1 FROM categoriesarticle WHERE nom_categorie = 'Poissons nageurs');

INSERT INTO categoriesarticle (nom_categorie)
SELECT 'Leurres souples'
WHERE NOT EXISTS (SELECT 1 FROM categoriesarticle WHERE nom_categorie = 'Leurres souples');

INSERT INTO categoriesarticle (nom_categorie)
SELECT 'Têtes plombées'
WHERE NOT EXISTS (SELECT 1 FROM categoriesarticle WHERE nom_categorie = 'Têtes plombées');

INSERT INTO categoriesarticle (nom_categorie)
SELECT 'Fils et tresses'
WHERE NOT EXISTS (SELECT 1 FROM categoriesarticle WHERE nom_categorie = 'Fils et tresses');

INSERT INTO categoriesarticle (nom_categorie)
SELECT 'Flotteurs et plombs'
WHERE NOT EXISTS (SELECT 1 FROM categoriesarticle WHERE nom_categorie = 'Flotteurs et plombs');

INSERT INTO categoriesarticle (nom_categorie)
SELECT 'Hameçons'
WHERE NOT EXISTS (SELECT 1 FROM categoriesarticle WHERE nom_categorie = 'Hameçons');

-- 2. Articles (trois par catégorie)
-- Cannes : Caperlan L
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/canne-deux-brins.png', 'Caperlan L', 22.45, 0,
  'Longueur : 2,10 m ; 2 brins ; puissance : 10 à 30 g ; utilisation : leurres.',
  'Une canne en deux brins pour découvrir la pêche des carnassiers aux leurres. Son format démontable facilite le transport au bord de l’eau.',
  18, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Cannes'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Caperlan L' AND a.id_categorie = c.id_categorie
  );

-- Cannes : Caperlan M
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/canne-telescopique.png', 'Caperlan M', 9.99, 0,
  'Longueur dépliée : 3 m ; encombrement replié : 65 cm ; anneaux ; porte-moulinet ; utilisation : pêche au flotteur.',
  'Une canne télescopique avec anneaux pour les sorties de pêche au flotteur en eau douce. Son faible encombrement permet de la ranger facilement.',
  12, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Cannes'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Caperlan M' AND a.id_categorie = c.id_categorie
  );

-- Cannes : Rivière Spin 240
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/canne-deux-brins.png', 'Rivière Spin 240', 39.90, 15,
  'Longueur : 2,40 m ; 2 brins ; puissance : 15 à 40 g ; poignée en mousse ; utilisation : leurres.',
  'Cette canne accompagne les sessions aux leurres depuis la berge. Sa longueur permet de guider les animations et de garder le contrôle pendant le combat.',
  3, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Cannes'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Rivière Spin 240' AND a.id_categorie = c.id_categorie
  );

-- Moulinets : Rivière Spinning 2500
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/moulinet-spinning.png', 'Rivière Spinning 2500', 29.90, 0,
  'Type : spinning ; taille : 2500 ; ratio : 5,2:1 ; frein avant ; capacité indicative : 150 m de nylon en 0,25 mm.',
  'Un moulinet spinning polyvalent pour accompagner une canne à leurres ou une canne de pêche au flotteur. Le frein avant se règle selon le montage utilisé.',
  15, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Moulinets'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Rivière Spinning 2500' AND a.id_categorie = c.id_categorie
  );

-- Moulinets : Brochet Casting 150
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/moulinet-casting.png', 'Brochet Casting 150', 49.90, 10,
  'Type : casting ; taille : 150 ; ratio : 6,3:1 ; manivelle à gauche ; frein magnétique ; utilisation avec une canne casting.',
  'Un moulinet casting destiné aux animations de leurres en eau douce. Il s’utilise avec une canne casting et demande un réglage du frein adapté au poids du leurre.',
  6, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Moulinets'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Brochet Casting 150' AND a.id_categorie = c.id_categorie
  );

-- Moulinets : Étang Spinning 1000
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/moulinet-spinning.png', 'Étang Spinning 1000', 24.90, 0,
  'Type : spinning ; taille : 1000 ; ratio : 5,1:1 ; frein avant ; capacité indicative : 100 m de nylon en 0,18 mm.',
  'Un petit moulinet pour les montages légers et les leurres de petite taille. Son format compact convient aux sorties à la recherche des perches.',
  0, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Moulinets'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Étang Spinning 1000' AND a.id_categorie = c.id_categorie
  );

-- Poissons nageurs : Hardcore Minnow
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/leurre-dur.png', 'Hardcore Minnow', 6.90, 20,
  'Type : poisson nageur ; longueur : 8 cm ; poids : 9 g ; 2 hameçons triples ; coloris : naturel ; profondeur : 0,5 à 1,5 m.',
  'Un poisson nageur au coloris naturel pour prospecter les bordures et les zones peu profondes. Alternez récupération régulière et petites pauses pour varier son animation.',
  20, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Poissons nageurs'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Hardcore Minnow' AND a.id_categorie = c.id_categorie
  );

-- Poissons nageurs : Rivière Minnow 60
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/leurre-dur.png', 'Rivière Minnow 60', 5.90, 0,
  'Type : poisson nageur ; longueur : 6 cm ; poids : 5 g ; 2 hameçons triples ; coloris : naturel ; profondeur : 0,3 à 1 m.',
  'Un petit poisson nageur pour rechercher les perches et les truites en rivière. Son format permet de travailler les petites veines d’eau et les bordures.',
  9, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Poissons nageurs'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Rivière Minnow 60' AND a.id_categorie = c.id_categorie
  );

-- Poissons nageurs : Brochet Minnow 110
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/leurre-dur.png', 'Brochet Minnow 110', 8.90, 0,
  'Type : poisson nageur ; longueur : 11 cm ; poids : 16 g ; 2 hameçons triples ; coloris : naturel ; profondeur : 1 à 2 m.',
  'Un poisson nageur de plus grande taille pour la prospection des carnassiers. Il se prête aux récupérations régulières entrecoupées d’accélérations.',
  2, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Poissons nageurs'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Brochet Minnow 110' AND a.id_categorie = c.id_categorie
  );

-- Leurres souples : Hardcore Shad Ferverstream
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/leurre-souple.png', 'Hardcore Shad Ferverstream', 4.95, 0,
  'Type : shad ; longueur : 8 cm ; lot de 3 ; coloris : olive pailleté ; montage sur tête plombée vendue séparément.',
  'Un leurre souple à queue vibrante pour rechercher les perches et les sandres. Montez-le sur une tête plombée adaptée à la profondeur et au courant.',
  25, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Leurres souples'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Hardcore Shad Ferverstream' AND a.id_categorie = c.id_categorie
  );

-- Leurres souples : Perche Shad 60
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/leurre-souple.png', 'Perche Shad 60', 3.90, 10,
  'Type : shad ; longueur : 6 cm ; lot de 4 ; coloris : olive pailleté ; montage sur tête plombée vendue séparément.',
  'Un petit shad pour les pêches légères en canal, étang ou rivière. Sa petite taille permet de proposer une présentation discrète.',
  10, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Leurres souples'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Perche Shad 60' AND a.id_categorie = c.id_categorie
  );

-- Leurres souples : Sandre Shad 120
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/leurre-souple.png', 'Sandre Shad 120', 6.50, 0,
  'Type : shad ; longueur : 12 cm ; lot de 3 ; coloris : olive pailleté ; montage sur tête plombée vendue séparément.',
  'Un shad allongé pour prospecter les zones plus profondes. Il peut être animé près du fond avec des pauses et de petites tractions.',
  0, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Leurres souples'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Sandre Shad 120' AND a.id_categorie = c.id_categorie
  );

-- Têtes plombées : Caperlan 3 g x6
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/tete-plombee.png', 'Caperlan 3 g x6', 5.00, 20,
  'Poids unitaire : 3 g ; lot de 6 ; tête ronde ; hameçon simple taille 2 ; pour petits leurres souples.',
  'Des têtes plombées légères pour monter de petits leurres souples. Elles conviennent aux zones peu profondes et aux animations lentes.',
  0, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Têtes plombées'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Caperlan 3 g x6' AND a.id_categorie = c.id_categorie
  );

-- Têtes plombées : Rivière 5 g x5
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/tete-plombee.png', 'Rivière 5 g x5', 4.50, 0,
  'Poids unitaire : 5 g ; lot de 5 ; tête ronde ; hameçon simple taille 1/0 ; pour leurres souples de 7 à 9 cm.',
  'Un assortiment de têtes plombées pour les montages de shads de taille moyenne. Adaptez le poids à la profondeur et à la vitesse du courant.',
  16, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Têtes plombées'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Rivière 5 g x5' AND a.id_categorie = c.id_categorie
  );

-- Têtes plombées : Fond 10 g x4
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/tete-plombee.png', 'Fond 10 g x4', 4.90, 0,
  'Poids unitaire : 10 g ; lot de 4 ; tête ronde ; hameçon simple taille 3/0 ; pour leurres souples de 10 à 12 cm.',
  'Des têtes plombées plus lourdes pour atteindre les couches d’eau profondes. Elles permettent de conserver le contact avec le montage pendant les animations.',
  7, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Têtes plombées'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Fond 10 g x4' AND a.id_categorie = c.id_categorie
  );

-- Fils et tresses : Nylon Transparent
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/bobine-fil.png', 'Nylon Transparent', 4.90, 0,
  'Matière : nylon ; longueur : 150 m ; diamètre : 0,20 mm ; coloris : transparent ; bobine individuelle.',
  'Un nylon transparent pour réaliser les montages de pêche au flotteur et garnir un moulinet. Une solution polyvalente pour les sorties en eau douce.',
  30, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Fils et tresses'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Nylon Transparent' AND a.id_categorie = c.id_categorie
  );

-- Fils et tresses : Tresse Rivière 8 brins
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/bobine-tresse.png', 'Tresse Rivière 8 brins', 14.90, 15,
  'Type : tresse 8 brins ; longueur : 150 m ; diamètre : 0,12 mm ; coloris : vert ; bobine individuelle.',
  'Une tresse pour la pêche aux leurres qui facilite la perception des touches et des animations. Complétez votre montage avec un bas de ligne adapté.',
  8, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Fils et tresses'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Tresse Rivière 8 brins' AND a.id_categorie = c.id_categorie
  );

-- Fils et tresses : Nylon Étang 16/100
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/bobine-fil.png', 'Nylon Étang 16/100', 3.90, 0,
  'Matière : nylon ; longueur : 100 m ; diamètre : 0,16 mm ; coloris : transparent ; bobine individuelle.',
  'Un nylon fin pour préparer des montages légers de pêche au coup. Il convient à la réalisation de lignes destinées aux petits poissons blancs.',
  4, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Fils et tresses'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Nylon Étang 16/100' AND a.id_categorie = c.id_categorie
  );

-- Flotteurs et plombs : Plombs Spécial Truite
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/boite-plombs.png', 'Plombs Spécial Truite', 3.90, 20,
  'Boîte à 6 compartiments ; poids : 0,05 g, 0,10 g, 0,20 g, 0,30 g, 0,50 g et 0,77 g ; plombs fendus.',
  'Cette boîte de plombs accompagne vos sorties de pêche à la truite et au flotteur. Les six tailles permettent d’ajuster progressivement la plombée du montage.',
  22, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Flotteurs et plombs'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Plombs Spécial Truite' AND a.id_categorie = c.id_categorie
  );

-- Flotteurs et plombs : Caperlan 2 g
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/flotteur.png', 'Caperlan 2 g', 1.90, 0,
  'Type : flotteur ; portance : 2 g ; antenne orange ; corps vert ; vendu à l’unité.',
  'Un flotteur pour repérer les touches pendant vos sessions de pêche au coup. Ajustez la plombée pour laisser l’antenne visible au-dessus de l’eau.',
  2, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Flotteurs et plombs'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Caperlan 2 g' AND a.id_categorie = c.id_categorie
  );

-- Flotteurs et plombs : Étang 1 g
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/flotteur.png', 'Étang 1 g', 1.70, 0,
  'Type : flotteur ; portance : 1 g ; antenne orange ; corps vert ; vendu à l’unité.',
  'Un flotteur léger pour les montages discrets en eau calme. Il accompagne les pêches de petits poissons blancs en étang ou en canal.',
  14, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Flotteurs et plombs'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Étang 1 g' AND a.id_categorie = c.id_categorie
  );

-- Hameçons : Hameçons simples n° 10
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/sachet-hamecons.png', 'Hameçons simples n° 10', 1.90, 0,
  'Hameçons simples à œillet ; taille : n° 10 ; lot de 10 ; avec ardillon ; non montés.',
  'Un sachet d’hameçons simples pour préparer vos bas de ligne de pêche au coup. Choisissez la taille en fonction de l’esche et des poissons recherchés.',
  35, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Hameçons'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Hameçons simples n° 10' AND a.id_categorie = c.id_categorie
  );

-- Hameçons : Hameçons simples n° 14
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/sachet-hamecons.png', 'Hameçons simples n° 14', 1.90, 0,
  'Hameçons simples à œillet ; taille : n° 14 ; lot de 10 ; avec ardillon ; non montés.',
  'Des hameçons de petite taille pour les montages fins. Ils permettent de présenter de petites esches lors des sessions de pêche au coup.',
  19, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Hameçons'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Hameçons simples n° 14' AND a.id_categorie = c.id_categorie
  );

-- Hameçons : Hameçons simples n° 6
INSERT INTO articles (
  image_article, nom_article, prix_article, promotion_article,
  caracteristique_article, description_article, stock_article, id_categorie
)
SELECT
  '/images/produits/sachet-hamecons.png', 'Hameçons simples n° 6', 2.40, 10,
  'Hameçons simples à œillet ; taille : n° 6 ; lot de 10 ; avec ardillon ; non montés.',
  'Des hameçons simples de plus grande taille pour des esches plus volumineuses. À associer à un bas de ligne adapté aux poissons recherchés.',
  5, c.id_categorie
FROM categoriesarticle AS c
WHERE c.nom_categorie = 'Hameçons'
  AND NOT EXISTS (
    SELECT 1 FROM articles AS a
    WHERE a.nom_article = 'Hameçons simples n° 6' AND a.id_categorie = c.id_categorie
  );

COMMIT;

-- 3. Contrôle : nombre total d'articles par catégorie après l'import.
-- Dans une base sans articles au départ, le résultat attendu est 3 par catégorie.
SELECT c.nom_categorie, COUNT(a.id_article) AS nombre_articles
FROM categoriesarticle AS c
LEFT JOIN articles AS a ON a.id_categorie = c.id_categorie
GROUP BY c.id_categorie, c.nom_categorie
ORDER BY c.id_categorie;
