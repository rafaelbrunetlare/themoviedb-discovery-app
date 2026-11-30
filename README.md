# themoviedb-discovery-app

Application web de découverte de films qui s'appuie sur l'API de [The Movie Database (TMDB)](https://www.themoviedb.org/). Elle affiche les films populaires en France et permet de consulter leur fiche détaillée.

## Fonctionnalités

- Liste des films populaires, avec pagination et paramètres de langue et de région.
- Fiche détaillée pour chaque film.
- Pages « À propos » et « Page introuvable ».
- Thème clair ou sombre, conservé dans le navigateur.
- API Express intermédiaire pour appeler TMDB sans exposer le jeton dans le navigateur.

Les paramètres par défaut sont la langue `fr-FR`, la région `FR` et la première page.

## Prérequis

- Node.js 24 (version indiquée dans `.nvmrc`).
- npm.
- Un jeton d'accès à l'API TMDB. Vous pouvez en obtenir un depuis les paramètres de votre compte TMDB, dans la section API.

## Installation et démarrage

1. Installez les dépendances :

   ```sh
   npm install
   ```

2. Créez un fichier `.env` à la racine du projet et ajoutez votre jeton d'accès :

   ```dotenv
   TMDB_ACCESS_TOKEN=votre_jeton_d_acces_tmdb
   ```

   Gardez ce jeton privé et ne le publiez pas dans le dépôt.

3. Démarrez le serveur et l'application :

   ```sh
   npm run dev
   ```

4. Ouvrez [http://localhost:5173](http://localhost:5173).

Le serveur Express écoute sur le port `3000`. Vite sert l'interface sur le port `5173` et transmet les requêtes `/api` au serveur Express.

## Storybook

Storybook permet de visualiser les composants de l'interface sans lancer l'API :

```sh
npm run storybook
```

Ouvrez [http://localhost:6006](http://localhost:6006). La story du tableau de
bord présente les 12 widgets intégrés dans leur état « données non connectées » ;
le sélecteur de thème permet de vérifier les variantes claire et sombre.

Le widget « Films en base » propose des stories pour le chargement, les films
disponibles, une base vide et une erreur. Il est piloté par ses propriétés et
utilise des nombres de démonstration ; le back-end actuel ne fournit pas encore
de décompte de films stockés.

Le widget « Durée moyenne » reçoit une moyenne déjà calculée à partir des
durées valides, exprimée en minutes. Si aucune durée valide n'est disponible,
utilisez l'état `empty` plutôt que de fournir `0`. Ses stories couvrent les
états nominal (107 min), chargement, absence de données et erreur.

Le widget « Note moyenne » reçoit une note calculée en amont sur le catalogue
complet et précise si elle est simple ou pondérée. Il affiche la note avec deux
décimales au format français sur 10. Utilisez l'état `empty` en l'absence de
notes ; ses stories présentent les états nominal (6,78 / 10), chargement, sans
notes et erreur.

Le widget « Pays le plus représenté » reçoit le pays gagnant et son effectif
déjà calculé. Les associations multiples d'un film à plusieurs pays doivent
être dédupliquées avant de fournir le résultat ; le composant ne les recompte
pas. Ses stories couvrent l'exemple (United States of America, 725 films), un
nom long, chargement, absence de pays connu et erreur.

Le widget « Film le mieux noté » reçoit un film déjà sélectionné et affiche son
affiche, son titre, son année et sa note sur 10. Les stories couvrent le cas
nominal (9,1 / 10), une affiche absente, le chargement, l'absence de film noté
et l'erreur. L'affiche de démonstration est une illustration locale originale.

Le widget « Film le plus populaire » affiche l'indice de popularité du film
fourni avec deux décimales, sans le présenter comme une note ou un nombre de
votes. Une valeur inconnue reste explicite ; les stories incluent l'exemple
1 036,49, l'affiche absente, le chargement et l'erreur.

Les widgets « Film le plus rentable » et « Film le moins rentable » reçoivent
un film et un ROI déjà calculés. Ils ne calculent pas le ROI et ne classent pas
les films. La formule et les règles d'éligibilité des budgets et recettes ne
sont pas définies ici : elles doivent être validées et documentées avant toute
connexion à des données réelles. Les stories utilisent uniquement des valeurs
de démonstration ; une valeur ROI inconnue est distincte de `0`.

Le widget « Genres représentés » reçoit le nombre de genres distincts déjà
calculé ; il ne recompte pas les associations film-genre. Il distingue zéro
donnée connue d'un nombre inconnu. Le widget « Genre dominant » reçoit le genre
et son effectif déjà agrégés ; il ne recompte pas les films multigenres. Leurs
stories présentent les exemples 19 genres et Drame (322 films), avec les états
vides, de chargement et d'erreur correspondants.

Les widgets « Meilleure note par genre » et « Meilleure note pondérée par
genre » reçoivent le genre gagnant et sa moyenne déjà calculée. Le premier
identifie explicitement une moyenne simple, le second une note pondérée ; aucun
ne calcule ni ne pondère la note côté composant. La formule et les paramètres
de pondération doivent être validés avant toute connexion aux données réelles.
Les stories présentent Animation avec 7,41 / 10 et 7,68 / 10, ainsi que les
états sans note, chargement et erreur.

La page du tableau de bord intègre ces widgets dans une grille responsive.
Les statistiques agrégées ne sont pas encore fournies par l'API ; chaque carte
affiche donc explicitement que ses données restent à connecter, plutôt qu'une
valeur fictive ou un état d'erreur.

Pour documenter un futur widget, ajoutez un fichier
`NomDuWidget.stories.tsx` près de son composant et exportez une story pour chaque
état pertinent, par exemple chargement, données disponibles, aucun résultat et
erreur. Utilisez des données de démonstration contrôlées afin que les stories
restent reproductibles. Pour générer une version statique de Storybook, lancez
`npm run build-storybook` ; les fichiers sont produits dans `storybook-static/`.
## Création de la base de données

Après l'installation des dépendances, créez et initialisez la base SQLite avec le CLI du backend :

```sh
npx tsx src/back-end/backend-cli.ts create-database
```

Par défaut, le fichier `data/movies.sqlite` est créé avec le schéma nécessaire. Pour choisir un autre emplacement, utilisez l'option `--path` :

```sh
npx tsx src/back-end/backend-cli.ts create-database --path ./data/ma-base.sqlite
```

La commande initialise le schéma sans supprimer les données d'une base existante.

## API locale

| Méthode | Route                 | Description                                                       |
| ------- | --------------------- | ----------------------------------------------------------------- |
| `GET`   | `/api/health`         | Vérifie que le serveur répond.                                    |
| `GET`   | `/api/movies/popular` | Renvoie les films populaires.                                     |
| `GET`   | `/api/movies/:id`     | Renvoie les détails du film correspondant à son identifiant TMDB. |

Les routes des films acceptent les paramètres `language`, `page` et `region`. Exemple :

```text
/api/movies/popular?language=fr-FR&page=1&region=FR
```

## Vérifications

```sh
npm test          # Lance les tests avec la couverture
npm run test:verbose
npm run lint      # Vérifie le code
npm run fmt:check # Vérifie le formatage
```

La configuration de couverture des tests exige 100 % pour les instructions, branches, fonctions et lignes.
