# Cyberattaques contre trois ministères : ce que dit le droit (13 décembre 2026)

## Contexte : une semaine chargée pour l'État numérique

Dans la semaine du 6 au 12 décembre 2026, deux incidents de sécurité distincts ont touché trois ministères français. Le premier a été détecté le dimanche 6 décembre sur une plateforme informatique mutualisée qui héberge plusieurs applications des ministères du Travail et de la Santé. Selon la presse spécialisée, une cellule de crise a été activée quelques jours plus tard et l'Agence nationale de la sécurité des systèmes d'information, l'ANSSI, appuie les investigations. Le cabinet de la ministre de la Santé aurait confirmé l'incident à franceinfo le 11 décembre, mais ces éléments reposent sur des sources secondaires : nous n'avons pas consulté de communiqué officiel des ministères sociaux.

Le second incident est mieux documenté. Le ministère de l'Économie a publié le samedi 12 décembre le communiqué n° 1323, daté du 11 décembre. Il y reconnaît un accès illégitime au système d'information de la direction générale du Trésor. Selon ce texte, dans la nuit du 9 au 10 décembre, un acteur malveillant a exploité « une récente faille critique liée à un applicatif Microsoft ». Des services ont été mis hors ligne de manière préventive pour la durée des investigations. Le communiqué ne nomme ni le produit, ni la vulnérabilité, ni les services concernés. Il ne dit rien non plus des données éventuellement consultées, d'une plainte, de l'ANSSI ou de la CNIL. À ce stade, aucun groupe n'a revendiqué l'attaque et aucun vol de données n'est confirmé.

Ce module n'a donc pas pour but de raconter une enquête qui n'existe pas encore, mais d'expliquer le cadre juridique dans lequel ces incidents vont être traités. Il faut garder en tête qu'aucune faute n'est établie contre quiconque : ni contre un agent, ni contre un ministère, ni contre l'éditeur du logiciel concerné.

## Premier niveau : l'infraction pénale d'accès frauduleux

Le droit pénal français réprime depuis la loi Godfrain de 1988 les atteintes aux systèmes de traitement automatisé de données, que les juristes appellent les STAD. L'article 323-1 du code pénal est la porte d'entrée : le fait d'accéder ou de se maintenir frauduleusement dans tout ou partie d'un STAD est puni de trois ans d'emprisonnement et de 100 000 euros d'amende. Deux mots comptent. « Accéder » vise l'entrée, « se maintenir » vise celui qui, entré par hasard ou légitimement, reste sans droit. Et « frauduleusement » signifie que l'auteur sait qu'il n'est pas autorisé.

Le texte prévoit des peines plus lourdes lorsque l'intrusion entraîne la suppression ou la modification de données, ou une altération du fonctionnement du système, et d'autres peines plus sévères encore lorsque le système visé traite des données à caractère personnel mis en œuvre par l'État. Selon le résumé du texte que nous avons consulté, ces peines peuvent aller jusqu'à sept ans d'emprisonnement et 300 000 euros d'amende ; le détail précis, alinéa par alinéa, doit être vérifié sur Légifrance avant toute citation. Un point important pour un chercheur en sécurité : l'élément moral de l'infraction est l'intention. Exploiter une faille « récente » pour entrer dans un système sans autorisation relève de ce cadre, quelle que soit la sophistication technique, alors que des tests réalisés avec autorisation, par exemple dans un cadre contractuel ou un programme de divulgation, ne le sont pas.

## Deuxième niveau : la violation de données personnelles

Indépendamment de l'infraction pénale, une intrusion peut constituer une violation de données personnelles au sens du RGPD, c'est-à-dire une destruction, une perte, une altération, une divulgation ou un accès non autorisé à des données personnelles. Dès lors que l'organisation est responsable de traitement, ce qui est le cas de l'État pour de nombreux fichiers administratifs, trois obligations s'enchaînent.

Première obligation : documenter. Toute violation, même sans risque, doit être consignée dans un registre interne : nature de la violation, catégories et nombre approximatif de personnes et d'enregistrements concernés, conséquences probables, mesures prises. Deuxième obligation : notifier la CNIL. L'article 33 du RGPD impose de le faire « au plus tôt » et au plus tard dans les 72 heures après en avoir pris connaissance, sauf si la violation n'est pas susceptible d'engendrer un risque pour les droits et libertés des personnes. Le délai court à partir du moment où le responsable a une certitude raisonnable qu'un incident a touché des données personnelles ; la notification peut être faite en plusieurs temps. Troisième obligation : informer les personnes. L'article 34 ne l'exige que si le risque est élevé, dans les meilleurs délais, sauf si les données étaient chiffrées de façon incompréhensible, si des mesures ultérieures écartent le risque élevé, ou si l'information demanderait des efforts disproportionnés, auquel cas une communication publique est nécessaire.

En pratique, ces règles posent une question très concrète dans le cas des ministères : savoir à partir de quand l'État a « connaissance » d'une violation de données, alors que l'exfiltration n'est, selon la presse, « pas exclue » mais pas confirmée. C'est précisément ce que les enquêtes techniques doivent établir, et ce que le communiqué de Bercy ne dit pas encore.

## Troisième niveau : le régulateur peut aussi viser l'État

Il serait faux de croire que l'État est hors de portée de la CNIL. Le module du 12 décembre 2026 a traité la décision n° MED-2026-199 du 26 novembre 2026, par laquelle la présidente de la CNIL a mis publiquement en demeure le ministère de l'action et des comptes publics, dont relève la DGFiP, de se conformer au RGPD sous six mois après deux violations de données de l'été 2026. Une mise en demeure n'est pas une sanction : si l'organisme se conforme dans le délai, la procédure est close ; sinon, la présidente peut saisir la formation restreinte, qui peut prononcer l'une des mesures prévues à l'article 20 de la loi Informatique et Libertés. Ce précédent, tout récent, montre que l'obligation de sécurité des données s'applique à l'administration comme à une entreprise, même si la nature des sanctions possibles diffère.

## Enjeux et angle d'actualité

Trois enjeux se dégagent. Le premier est la transparence : la qualité de la communication publique d'un incident, ce qu'elle dit et ce qu'elle tait, conditionne la confiance et la capacité des personnes concernées à se protéger. Le deuxième est l'architecture : une plateforme mutualisée qui héberge les applications de plusieurs ministères concentre le risque, car une seule intrusion peut offrir un point d'appui vers plusieurs périmètres. Le troisième est la gestion des vulnérabilités : l'exploitation d'une faille critique « récente » rappelle que la fenêtre entre la publication d'un correctif ou d'une alerte et son déploiement est un moment de risque pour tous, y compris les grandes organisations.

Ce dossier s'inscrit aussi dans une séquence réglementaire plus large. Le 10 décembre 2026, députés et sénateurs ont trouvé un accord en commission mixte paritaire sur le projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité, qui transpose notamment la directive NIS2. L'adoption définitive est attendue la semaine du 14 décembre ; le texte n'est pas encore une loi. Nous n'avons pas vérifié dans quelle mesure ses obligations s'appliqueront précisément aux administrations de l'État.

## Références

- Ministère de l'Économie, communiqué n° 1323 du 11 décembre 2026 (publié le 12 décembre) : accès illégitime au système d'information de la direction générale du Trésor.
- Code pénal, article 323-1 (Légifrance).
- Règlement (UE) 2016/679 (RGPD), articles 33 et 34 ; CNIL, « Violations de données personnelles : les règles à suivre ».
- Loi n° 78-17 du 6 janvier 1978, article 20 (mesures correctrices de la CNIL).
- Presse spécialisée (Linformatique.org, 12 et 13 décembre 2026) pour les éléments sur les ministères sociaux : sources secondaires.

Contenu pédagogique ; ne constitue pas un conseil juridique personnalisé.

## Angles de lecture pour NotebookLM (à coller dans « Personnaliser » de l'Audio Overview)

Choisissez un seul angle et collez-le tel quel dans le champ de personnalisation de l'Audio Overview.

**Angle 1 — Audit offensif et points de contrôle.** Concentrez-vous sur la mécanique technique décrite : exploitation d'une faille critique récente sur un applicatif Microsoft, fenêtre entre alerte et correctif, et ce qu'un audit offensif devrait vérifier (inventaire des applicatifs exposés, délais de patch, détection d'une exploitation, journalisation). Distinguez clairement ce qui est établi par le communiqué de Bercy de ce qui reste inconnu, et rappelez la frontière juridique entre test autorisé et accès frauduleux au sens de l'article 323-1.

**Angle 2 — Architecture mutualisée et rayon d'explosion.** Analysez le risque d'une plateforme partagée entre plusieurs ministères : segmentation, séparation des environnements, comptes à privilèges, dépendance à un même éditeur. Expliquez comment l'architecture influence la qualification juridique de l'incident et le nombre de responsables de traitement à informer, en précisant ce qui n'est pas public.

**Angle 3 — Comparaison avec les autres modules du dépôt.** Comparez ces incidents aux mises en demeure et sanctions déjà traitées dans Droit Vivant, notamment la mise en demeure de la DGFiP par la CNIL (décision n° MED-2026-199) et la fuite de données de la BRED : qui notifie qui, sous quel délai, quelles conséquences pour une administration par rapport à une entreprise privée, et quelles différences entre mise en demeure, sanction et responsabilité pénale.

**Angle 4 — Veille réglementaire automatisée.** Imaginez un pipeline de veille qui surveille les communiqués ministériels, les alertes du CERT-FR, les décisions de la CNIL et le Journal officiel, et qui détecte les signaux de ce type d'incident. Proposez les sources à interroger, les mots-clés utiles, les champs à extraire (date de détection, nature de l'accès, mention de la CNIL ou d'une plainte) et les limites d'une automatisation face à des communiqués très peu précis.

**Angle 5 — Prospective contentieuse et réglementaire.** Projetez les suites possibles : notification éventuelle à la CNIL, information des personnes concernées si des données sont touchées, action en réparation de personnes affectées, et effet de la loi Résilience (NIS2) une fois adoptée. Séparez rigoureusement ce qui est prévisible en droit de ce qui est spéculatif, et signalez ce qu'il faudra surveiller dans les prochaines semaines.
