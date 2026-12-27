# PostHog sur Droit Vivant

`client.js` et `privacy.mjs` sont repris du portfolio (`cG9yZm9saW8K/src/analytics/`) :
mêmes filtres de confidentialité, même bandeau de consentement. Seule la clé de stockage
du choix change (`droit-vivant:analytics-consent:v1`). `entry.js` crée le bandeau et ne
s'active que sur `droit-vivant.maxzer.fr`.

Le bundle publié est versionné dans `scripts/assets/analytics/` (la CI n'a que Python).
Après une modification, le reconstruire avec les `node_modules` du portfolio :

    node scripts/analytics/build.mjs ~/github/cG9yZm9saW8K/node_modules

`analytics.js` (quelques Ko) est chargé sur chaque page ; le SDK PostHog est dans un
fichier séparé, téléchargé seulement après un choix positif.

## Vérifier la confidentialité

Depuis la racine du dépôt, lancer les tests sans réseau avant de reconstruire le bundle.

    node --test scripts/analytics/privacy.test.mjs

Les termes de recherche apparaissent dans le champ, le message sans résultat,
le compteur de tags et les paramètres de l’URL. Le replay exclut les deux zones
de texte. Les heatmaps regroupent les points par URL sans paramètres. Les
mesures Web Vitals nettoient aussi les adresses imbriquées.

Pour le contrôle navigateur, simuler le domaine du site et intercepter les
requêtes PostHog. Tester une recherche depuis l’URL, une recherche sans résultat
et un tag libre. Vérifier que les termes sont absents des clés de heatmap,
des mesures Web Vitals et des snapshots décompressés, avec chaque combinaison
de consentement. Sans choix ou après refus initial, le SDK doit rester absent.
