# Source NotebookLM — Quand le prestataire est piraté : responsable de traitement et sous-traitant après les fuites Ikea, Eurostar et Fnac Darty

## Pourquoi ce sujet aujourd'hui

Le 21 décembre 2026, ce dépôt a traité l'incident touchant le programme de fidélité d'E.Leclerc sous l'angle de la preuve de la sécurité et de la réparation. Depuis, trois autres annonces sont tombées dans la même semaine : Ikea, Eurostar et Fnac Darty. Deux d'entre elles ont un point commun juridique que Leclerc n'illustrait pas : l'incident se situe chez un prestataire. Ce module suit donc l'actualité sous un angle différent : qui répond, juridiquement, quand les données d'une entreprise sont dérobées chez un tiers qui les traitait pour elle ? Les autres dossiers chauds du moment (loi Résilience transposant NIS2, Chat Control, sanction de TikTok au titre du DSA, arrêt du Tribunal de l'Union dans l'affaire Meta) n'ont pas de développement nouveau confirmé depuis leurs modules respectifs et ne sont pas répétés.

## Les faits, tels que rapportés

Le 21 décembre 2026, Ikea a annoncé qu'une cyberattaque visant l'un de ses prestataires avait exposé des données personnelles de clients dans plusieurs pays. Selon Ingka Group, le prestataire est Yotpo, qui gère les évaluations et avis clients pour le compte d'Ikea. Les données concernées sont les noms ou pseudonymes et les adresses e-mail de clients invités à publier un avis, ou ayant publié un avis, avant le 31 août 2024. Ikea Belgique indique qu'aucune donnée de paiement n'a été consultée ; la presse belge évoque 935 710 clients dans ce seul pays, et le total mondial n'est pas connu.

Eurostar a confirmé, le 20 décembre, un incident de sécurité survenu le 17 décembre sur l'application informatique de l'un de ses fournisseurs, non nommé. Les données potentiellement compromises seraient les noms, e-mails, numéros de téléphone, dates de naissance, trajets et dates de voyage, références de réservation, numéros de siège et demandes d'assistance. Selon la compagnie, aucune donnée de paiement, de passeport ni aucun mot de passe n'est concerné. Le site spécialisé FrenchBreaches a publié le message adressé aux clients, et Eurostar a confirmé l'information.

Fnac Darty a écrit à des clients le 21 décembre : un attaquant aurait exploité une faille applicative sur l'un de ses serveurs pour extraire des noms, prénoms, adresses e-mail et adresses postales. Le groupe affirme n'avoir perdu ni coordonnées bancaires ni mots de passe, avoir isolé les serveurs, renforcé la surveillance et informé la CNIL. Ici, selon les informations disponibles, l'incident n'est pas décrit comme survenu chez un prestataire ; il sert de contrepoint : même sans tiers, la faille applicative reste le vecteur le plus classique. Une source secondaire évoque aussi un prestataire de Darty Cuisine, mais Darty ne l'a ni nommé ni confirmé.

Pour les trois cas, le nombre total de personnes touchées n'est pas communiqué de façon fiable, et aucune décision d'une autorité ne constate de manquement. Tout ce qui suit est donc pédagogique.

## Les notions : responsable du traitement et sous-traitant

Le RGPD distingue deux rôles. Le responsable du traitement détermine les finalités et les moyens du traitement (article 4, point 7) : c'est Ikea qui décide de recueillir des avis clients et d'en confier la gestion à une plateforme. Le sous-traitant traite les données pour le compte du responsable (article 4, point 8) et sur ses instructions documentées : c'est le rôle décrit pour Yotpo. Cette qualification ne dépend pas de l'étiquette dans le contrat mais de la réalité : celui qui décide du « pourquoi » et de l'essentiel du « comment » est responsable. Si un sous-traitant détermine lui-même les finalités, l'article 28 §10 le fait considérer comme responsable pour ce traitement.

## Qui doit faire quoi quand le prestataire est attaqué

Premier niveau, en amont : l'article 28 impose au responsable de ne recourir qu'à des sous-traitants qui présentent des garanties suffisantes pour mettre en œuvre des mesures techniques et organisationnelles appropriées, et d'encadrer la relation par un contrat ou un acte juridique précisant notamment la sécurité, la sous-traitance ultérieure, l'assistance au responsable, la restitution ou la suppression des données, et l'audit. Deuxième niveau, au moment de l'incident : le sous-traitant doit notifier au responsable toute violation dans les meilleurs délais après en avoir pris connaissance (article 33 §2). Troisième niveau : c'est le responsable qui notifie la CNIL, si possible dans les 72 heures après en avoir pris connaissance, sauf si la violation n'est pas susceptible d'engendrer un risque pour les droits et libertés (article 33 §1), et qui informe les personnes concernées si le risque est élevé (article 34). Un point d'attention pratique : le délai de 72 heures part de la connaissance par le responsable ; mais l'autorité peut examiner si le contrat et les procédures du responsable permettaient d'être informé vite. Dans le cas d'Ikea, la presse rapporte seulement que le groupe a été informé « récemment » et qu'une enquête est en cours ; on ne peut rien conclure sur le respect des délais.

## La responsabilité vis-à-vis des personnes et des autorités

Pour les personnes, l'article 82 prévoit le droit à réparation du dommage matériel ou moral causé par une violation. Le sous-traitant n'en répond que s'il n'a pas respecté les obligations qui lui incombent spécifiquement ou s'il a agi en dehors des instructions licites du responsable ; lorsque plusieurs acteurs sont impliqués dans le même traitement et responsables du dommage, chacun peut être tenu pour la totalité afin de garantir une réparation effective, avec ensuite un recours entre eux (la numérotation précise des paragraphes est à vérifier sur le texte avant tout usage contentieux). Les arrêts de la Cour de justice rappelés dans ce dépôt le 21 décembre restent valables : un dommage moral peut résulter de la crainte fondée d'un usage abusif des données, mais il doit être prouvé.

Pour les autorités, l'arrêt de la Cour de justice du 5 décembre 2023, affaire C-683/21 (Nacionalinis visuomenės sveikatos centras), est la référence. La Cour a jugé que le responsable du traitement peut se voir imposer une amende administrative au titre de l'article 83 pour un traitement effectué pour son compte par un sous-traitant, sauf si ce dernier a agi pour ses propres finalités ou d'une manière incompatible avec le cadre convenu avec le responsable. Mais elle a aussi posé que l'amende suppose que la violation soit imputable au responsable à titre intentionnel ou par négligence : il n'y a pas de responsabilité sans faute. Concrètement, un responsable qui a choisi un prestataire sérieux, contractualisé la sécurité, vérifié et contrôlé son prestataire a de meilleurs arguments qu'un responsable qui n'a rien fait.

## Ce que cela change pour un praticien de la sécurité

Le cas d'école de la chaîne d'approvisionnement illustre un décalage : l'attaquant cible le maillon le plus faible, souvent un prestataire spécialisé détenant des données de nombreux clients. Les données des avis clients ou d'une application de réservation semblent anodines, mais elles servent de matière première à l'hameçonnage ciblé : un faux courriel qui cite un vrai trajet ou un vrai avis est plus crédible. Côté droit, cela renforce l'importance de cartographier les sous-traitants, de limiter les données confiées et leur durée de conservation (les données d'Ikea datent d'avant le 31 août 2024, ce qui pose la question de la conservation), de prévoir des clauses de notification courtes et des exercices de gestion de crise conjoints.

## Limites et prudence

Ce module repose sur des articles de presse et des communications d'entreprises. Rien ne permet d'affirmer qu'une entreprise a manqué à ses obligations ; l'existence d'une intrusion ne prouve pas une insuffisance de sécurité. Les chiffres cités sont ceux de la presse. Ce contenu est pédagogique et ne constitue pas un conseil juridique personnalisé.

## Références

- Règlement (UE) 2016/679 (RGPD), articles 4, 28, 33, 34, 82 et 83.
- CJUE, grande chambre, 5 décembre 2023, C-683/21, Nacionalinis visuomenės sveikatos centras.
- CNIL, page « Violations de données personnelles : les règles à suivre ».

## Angles de lecture pour NotebookLM (à coller dans « Personnaliser » de l'Audio Overview)

Chaque angle ci-dessous peut être collé tel quel dans le champ de personnalisation, selon le focus souhaité.

**Angle 1 — Audit offensif de la chaîne de sous-traitance.** Concentrez-vous sur la manière dont un pentesteur ou un red teamer cartographierait les prestataires d'une enseigne (plateformes d'avis, applications de réservation, outils de prise de rendez-vous) comme surface d'attaque. Expliquez quels points de contrôle contractuels de l'article 28 deviennent des critères d'audit vérifiables, et ce qu'un rapport d'audit devrait prouver au responsable de traitement.

**Angle 2 — Architecture et API des prestataires.** Discutez des architectures typiques d'intégration entre un site marchand et un prestataire tiers (scripts embarqués, API, exports de bases, jetons d'accès) et de ce qui y limite ou aggrave l'exposition des données. Reliez chaque risque technique à l'obligation juridique correspondante.

**Angle 3 — Comparaison avec l'affaire E.Leclerc et les autres régimes.** Comparez avec le module du 21 décembre sur E.Leclerc : charge de la preuve de la sécurité (C-340/21) d'un côté, répartition des rôles et faute du responsable (C-683/21) de l'autre. Mettez aussi en regard les délais de notification du RGPD avec ceux de NIS2 et de DORA vus dans d'autres modules.

**Angle 4 — Veille réglementaire automatisée.** Expliquez comment automatiser une veille sur les annonces de fuites et sur les décisions de la CNIL, de la CJUE et des autorités européennes, en croisant presse, flux officiels et registres de sous-traitants. Identifiez les signaux qui doivent déclencher une alerte interne dans les premières heures.

**Angle 5 — Prospective contentieuse.** Discutez des suites plausibles : actions en réparation des personnes concernées, instruction par la CNIL, éventuelles actions de groupe, et rôle de la faute du responsable après C-683/21. Distinguez clairement ce qui est établi, ce qui est rapporté par la presse et ce qui relève de la spéculation.
