# Poiss’Caille

Poiss’Caille est une boutique fictive de matériel de pêche en eau douce, réalisée pour le titre professionnel Développeur web et web mobile (DWWM). Le site permet de parcourir et de filtrer le catalogue, d’ajouter des articles au panier, de créer un compte et de consulter ses commandes. Le paiement est simulé.

## Installation locale

**Prérequis** · Node.js 20.9 ou supérieur, npm et MySQL 8.0.16 ou supérieur.

### 1. Récupérer le projet

```bash
git clone https://github.com/manu-git-dev/Poiss-Caille.git
cd Poiss-Caille
npm ci
```

Si le dépôt est déjà présent sur ton ordinateur, ouvre son dossier et lance directement `npm ci`.

### 2. Préparer la base de données

Depuis le dossier cloné, importe les scripts de [`sql/`](sql/) dans MySQL ou phpMyAdmin, dans cet ordre sur une installation vierge.

1. [`creation-poiss-caille.sql`](sql/creation-poiss-caille.sql) crée la base `poiss_caille`, ses tables et les rôles.
2. [`insertion-articles-poiss-caille.sql`](sql/insertion-articles-poiss-caille.sql) ajoute les catégories et les articles de démonstration.

Avec le client MySQL en ligne de commande, lance `mysql -u ton_utilisateur_mysql -p` depuis la racine du projet, puis exécute ces deux commandes dans le client.

```sql
SOURCE sql/creation-poiss-caille.sql;
SOURCE sql/insertion-articles-poiss-caille.sql;
```

### 3. Configurer l’application

À la racine du projet, crée un fichier `.env.local` avec les variables suivantes. Adapte les identifiants à ton installation MySQL et remplace la valeur de `JWT_SECRET` par un secret aléatoire.

```dotenv
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=ton_utilisateur_mysql
DB_PASSWORD=ton_mot_de_passe_mysql
DB_NAME=poiss_caille
JWT_SECRET=ton_secret_aleatoire
```

### 4. Lancer le site

```bash
npm run dev
```

Ouvre [le site en local](http://localhost:3000). Pour tester le parcours d’achat, crée un compte, ajoute un article au panier et vérifie que la commande apparaît dans « Mes commandes ».

## Fonctionnement

- `src/app/` contient les pages Next.js. Les routes sous `src/app/api/` traitent l’inscription, la connexion, la déconnexion et les commandes.
- `src/composants/` contient les éléments réutilisables de l’interface, construits avec React et React Bootstrap. `src/context/PanierContext.js` partage l’état du panier entre les pages.
- `src/lib/` gère la connexion à MySQL et la lecture de la session client. MySQL stocke le catalogue, les comptes et les commandes.

`npm run lint` vérifie le code. `npm run build` prépare la version de production, que tu peux ensuite lancer avec `npm start`.
