# PANAME : auditer ce qu'un modèle d'IA a mémorisé de vos données personnelles

## Le contexte : une IA peut-elle « retenir » une personne ?

Les grands modèles de langage et autres modèles d'apprentissage sont entraînés sur d'immenses corpus qui contiennent, souvent, des données personnelles : noms, courriels, adresses, textes publiés, parfois des informations sensibles. Idéalement, le modèle n'apprend que des régularités statistiques. En pratique, il peut mémoriser des fragments précis de ses données d'entraînement et les restituer, spontanément ou sous l'effet d'une requête bien construite. Cette mémorisation est au cœur d'une question juridique simple à énoncer et difficile à trancher : le modèle lui-même contient-il des données personnelles ?

La réponse conditionne l'application du RGPD. Le règlement (UE) 2016/679 s'applique à tout traitement de données à caractère personnel, c'est-à-dire de toute information se rapportant à une personne identifiée ou identifiable (article 4, point 1). Le considérant 26 précise qu'une information anonyme, qui ne permet pas de retrouver la personne par des moyens raisonnablement susceptibles d'être utilisés, échappe au règlement. Un modèle réellement anonyme sortirait donc du champ du RGPD ; un modèle qui régurgite des données personnelles y resterait soumis, avec toutes les obligations afférentes : base légale, information des personnes, exercice des droits d'accès, d'opposition et d'effacement, sécurité du traitement.

## L'avis 28/2024 du CEPD

En décembre 2024, le Comité européen de la protection des données (CEPD) a adopté l'avis 28/2024 sur certains aspects de la protection des données dans le cadre des modèles d'IA (la CNIL date l'adoption du 17 décembre, la page du CEPD du 18 décembre). Selon la présentation qu'en fait la CNIL, un modèle entraîné sur des données personnelles ne peut pas être présumé anonyme dans tous les cas. Pour soutenir qu'il l'est, le responsable doit mener une analyse documentée, qui inclut souvent des tests d'extraction de données. C'est un renversement pratique de la charge de la démonstration : il ne suffit pas d'affirmer que le modèle « ne contient que des paramètres », il faut montrer, tests à l'appui, que l'extraction de données personnelles est improbable. Cela s'inscrit dans le principe de responsabilité de l'article 5, paragraphe 2, du RGPD : le responsable de traitement doit être en mesure de démontrer sa conformité.

## PANAME : ce que les autorités publient

Le 8 décembre 2026, à l'occasion de la journée « Évaluation et sécurité de l'IA » de l'INESIA (Institut national pour l'évaluation et la sécurité de l'IA) tenue le 7 décembre, la CNIL, Inria, le PEReN (pôle d'expertise de la régulation numérique) et l'ANSSI ont annoncé la première version de PANAME, acronyme de Privacy AuditiNg of Ai ModEls. Le projet avait été lancé en 2025 ; un appel à manifestation d'intérêt pour tester l'outil avait été ouvert début 2026.

PANAME est une bibliothèque en source ouverte, dont le dépôt public se trouve sous le nom paname-lib sur GitHub. Son architecture est modulaire et standardise cinq étapes : la connexion au modèle audité, l'instanciation des jeux de données, l'exécution de la méthode d'extraction, le calcul des métriques de risque et la génération d'un rapport. Selon les pages officielles, des connecteurs sont fournis nativement pour des modèles de type API compatible OpenAI, pour le format GGUF (modèles exécutés localement) et pour des classifieurs PyTorch, et peuvent être étendus. La bibliothèque est indépendante du modèle et peut auditer un modèle local comme un modèle accessible par API. Les pages citent parmi les techniques d'extraction l'inférence d'appartenance (savoir si les données d'une personne ont servi à l'entraînement), la reconstruction de données et l'inférence d'attributs, en accès boîte noire comme boîte blanche. Nous ne savons pas, à partir des sources consultées, lesquelles sont effectivement implémentées dans la version 1, ni quelle licence s'applique : il faut consulter le dépôt.

L'outil a été testé auprès d'une trentaine d'industriels volontaires, avec des retours décrits comme très positifs et des pistes d'amélioration. Les partenaires annoncent un challenge scientifique prochainement et un atelier dédié début 2027.

## La limite que les auteurs affichent eux-mêmes

La phrase la plus importante de l'annonce est peut-être celle-ci : un résultat négatif lors d'un audit ne permet pas d'exclure définitivement tout risque de fuite. Les techniques d'extraction progressent ; un test qui n'extrait rien aujourd'hui ne prouve pas qu'une attaque plus fine n'y parviendra pas demain. PANAME sert donc à documenter un niveau de risque à une date donnée avec une méthode reproductible, pas à délivrer un label d'anonymat. Pour un juriste, cela signifie que le rapport d'audit est un élément de preuve parmi d'autres, à intégrer dans une analyse plus large (finalité, mesures de sécurité, minimisation des données d'entraînement, protection dès la conception au sens de l'article 25, et, le cas échéant, analyse d'impact au titre de l'article 35). Pour un ingénieur, cela signifie que l'audit doit être rejoué à chaque évolution significative du modèle ou des attaques connues.

## Pourquoi c'est important pour la sécurité

La mémorisation n'est pas seulement une question de vie privée : c'est une surface d'attaque. Un modèle qui restitue des données d'entraînement peut divulguer des informations confidentielles, des identifiants ou des données internes qui ont servi à l'affiner. L'obligation de sécurité de l'article 32 du RGPD impose des mesures appropriées au risque, et l'on voit mal comment justifier l'absence de tout test lorsqu'un outil public et standardisé existe. À l'inverse, publier un outil d'audit en source ouverte, avec l'ANSSI parmi les partenaires, signale que les autorités considèrent ces attaques comme relevant de la sécurité des systèmes d'information, pas seulement de la conformité documentaire.

Il faut rester prudent sur ce que ce texte ne dit pas : PANAME n'est pas une obligation légale, il ne crée pas de présomption de conformité, et aucune sanction n'est liée à son usage. C'est un instrument de bonne pratique et de méthode, dans la continuité des recommandations de la CNIL sur l'IA et de ses travaux de traçabilité des modèles publiés en source ouverte.

## Ce qu'il faut retenir

Un modèle d'IA n'est pas automatiquement hors RGPD parce qu'il ne stocke que des paramètres. Selon le CEPD, l'anonymat se démontre, souvent par des tests d'extraction. PANAME fournit un cadre commun et public pour mener ces tests, mais son résultat reste indicatif : l'absence de fuite constatée n'est pas la preuve de l'absence de fuite.

## Références

- CNIL, « PANAME », 8 décembre 2026 : https://cnil.fr/fr/paname
- ANSSI, annonce de PANAME, 8 décembre 2026 : https://cyber.gouv.fr/actualites/la-cnil-inria-le-peren-et-lanssi-publient-paname/
- CEPD, avis 28/2024 : https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en
- RGPD, articles 4, 5, 25, 32, 35 et considérant 26 : https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Dépôt : https://github.com/paname-lib

Contenu pédagogique ; ne constitue pas un conseil juridique personnalisé.

## Angles de lecture pour NotebookLM (à coller dans « Personnaliser » de l'Audio Overview)

Choisissez l'angle qui correspond à votre usage et collez-le tel quel dans le champ de personnalisation.

**Angle 1 — Audit offensif de la confidentialité d'un modèle.** Concentrez-vous sur la manière dont un auditeur offensif utiliserait PANAME : accès boîte noire contre boîte blanche, inférence d'appartenance, reconstruction de données et inférence d'attributs, et ce qu'un rapport d'audit peut ou ne peut pas prouver. Discutez des points de contrôle techniques à documenter avant et après un test.

**Angle 2 — Architecture et intégration.** Expliquez l'architecture en cinq étapes de PANAME et ses connecteurs (API de type OpenAI, GGUF, classifieurs PyTorch). Imaginez comment l'intégrer dans un pipeline d'automatisation ou de CI pour auditer régulièrement un modèle, et quelles limites pratiques (accès, journalisation, coût) il faut anticiper.

**Angle 3 — Comparaison avec les autres régimes de preuve et de sécurité.** Comparez l'obligation de démontrer l'anonymat d'un modèle (avis 28/2024 du CEPD, article 5, paragraphe 2) avec l'obligation de sécurité de l'article 32 du RGPD, telle qu'appliquée dans les sanctions et mises en demeure récentes de la CNIL, par exemple celle visant la DGFiP, traitée dans un module précédent.

**Angle 4 — Veille réglementaire automatisée.** Proposez une méthode de veille automatisée sur ce dossier : dépôt GitHub de PANAME, publications de la CNIL, de l'ANSSI et du CEPD, challenge scientifique et atelier annoncés pour 2027. Précisez quels signaux déclencheraient une mise à jour de la conformité d'un projet d'IA.

**Angle 5 — Prospective contentieuse.** Discutez de la manière dont un résultat d'audit négatif pourrait être invoqué, ou contesté, devant la CNIL ou un juge pour soutenir qu'un modèle est anonyme. Soulignez la charge de la preuve, l'évolution des attaques et les questions encore ouvertes, sans présenter PANAME comme une norme obligatoire.
