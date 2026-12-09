# Chat Control : le septième trilogue s'achève sans accord

## Contexte : un texte vieux de quatre ans

En 2022, la Commission européenne, alors sous l'impulsion de la commissaire Ylva Johansson, a proposé un règlement destiné à prévenir et combattre les abus sexuels sur mineurs en ligne. Ses détracteurs l'ont surnommé « Chat Control », parce qu'il pouvait conduire des services de messagerie à analyser des contenus privés. Il est examiné sous la référence 2022/0155(COD). Le « COD » désigne la procédure législative ordinaire : un texte n'est adopté que si le Parlement européen et le Conseil, qui représente les États membres, s'accordent sur la même version.

Pour y parvenir, les institutions organisent des trilogues, des réunions informelles à trois (Parlement, Conseil, Commission) où l'on cherche un compromis avant les votes formels. Le 8 décembre 2026 s'est tenu le septième de ces trilogues, présenté avant la réunion comme potentiellement final.

## Ce qui s'est passé le 8 décembre

Selon un compte rendu de presse (News Minimalist, qui cite le quotidien suédois DN), la réunion s'est terminée sans accord sur des règles permanentes, les mesures temporaires restant en place. L'eurodéputé Patrick Breyer, opposant déclaré au texte, a annoncé le 9 décembre une absence d'accord et attribue le blocage au refus des États de renoncer à un scan permanent des messages privés. Il faut le dire clairement : c'est une source militante. Nous n'avons pas consulté de communiqué officiel du Conseil ou du Parlement sur l'issue de cette réunion, et le contenu exact du mandat du Conseil, adopté d'après la presse début décembre, n'est pas public. Le lecteur doit donc retenir le fait (pas d'accord), non les explications que chaque camp en donne.

Ce que l'on sait par ailleurs : au sixième trilogue, le 29 septembre 2026, le rapporteur du Parlement, Javier Zarzalejos, avait annoncé un accord sur les missions du futur Centre européen (réception et vérification des signalements, base d'indicateurs, recherche sur les contenus publics). La détection dans les messages et fichiers privés restait ouverte selon tous les comptes rendus. Le Parlement défend une détection limitée à des personnes ou groupes suspectés, sur ordre d'un juge. Le Conseil, dans sa position de 2025, admet une détection volontaire généralisée avec des obligations d'atténuation des risques, d'après les sources militantes consultées. Les deux côtés disent aujourd'hui exclure l'analyse de contenus chiffrés de bout en bout, mais la question du scan côté client, effectué sur l'appareil avant chiffrement, reste au cœur de la controverse.

## Que dit le droit quand il n'y a pas d'accord

Sans accord, rien n'est adopté. Mais cela ne signifie pas un vide juridique. Depuis les années 2020, une dérogation temporaire à la directive 2002/58/CE, dite ePrivacy, permet à certains services de détecter volontairement des contenus d'abus sexuels sur mineurs. Elle a été reconduite par le règlement (UE) 2026/1881 du 24 juillet 2026. D'après les métadonnées d'EUR-Lex, sa fin de validité est fixée au 3 avril 2028. Autrement dit, un régime de détection volontaire existe déjà : c'est le « Chat Control 1.0 ». Le texte en discussion est le « 2.0 », permanent, qui irait plus loin selon ses opposants, notamment en prévoyant des injonctions de détection. Précision utile : la détection volontaire n'est pas une obligation. Un service qui ne la pratique pas n'enfreint pas ce règlement.

Le cadre de fond vient de la Charte des droits fondamentaux de l'Union. L'article 7 protège la vie privée et les communications, l'article 8 les données personnelles, et l'article 52 §1 exige que toute limitation soit prévue par la loi, respecte le contenu essentiel du droit et soit nécessaire et proportionnée. La Cour de justice a, dans sa jurisprudence sur la conservation des données, refusé les analyses généralisées et indifférenciées de communications. La Cour européenne des droits de l'homme a jugé dans l'arrêt Podchasov c. Russie du 13 février 2024 (requête n° 33696/19) qu'imposer l'affaiblissement du chiffrement pour tous est disproportionné.

## Les enjeux

Le premier enjeu est la protection des enfants. Personne ne conteste l'objectif, et les partisans du texte soulignent le volume de contenus d'abus signalés. Le second est la sécurité des communications : de nombreux chercheurs, dont 594 signataires d'une lettre ouverte du 1er décembre selon la presse, estiment que l'analyse des messages sur l'appareil crée des vulnérabilités et des risques de faux positifs. Le troisième est institutionnel : qui ordonne une détection, un juge ou une autorité administrative, et pour quelle durée. Le quatrième est calendaire : le régime provisoire court jusqu'au 3 avril 2028, ce qui laisse du temps mais crée une échéance. La présidence tournante du Conseil change au 1er janvier 2027, ce qui peut modifier la dynamique des négociations ; aucune date de reprise n'est confirmée dans nos sources.

## Ce qu'il faut retenir

Le fait nouveau est l'absence d'accord au septième trilogue. Il ne crée aucune obligation nouvelle et n'en supprime aucune. Il maintient le statu quo : détection volontaire autorisée à titre provisoire, pas d'obligation de scan des messages privés, pas de texte permanent. Les débats juridiques à suivre portent sur la proportionnalité des injonctions, le rôle du juge, la place du chiffrement de bout en bout et le sort du scan côté client.

Références : procédure 2022/0155(COD) ; règlement (UE) 2026/1881 ; directive 2002/58/CE ; Charte, art. 7, 8, 52 §1 ; CEDH, Podchasov c. Russie, 13 février 2024, req. 33696/19. Ce contenu est pédagogique et ne constitue pas un conseil juridique personnalisé.

## Angles de lecture pour NotebookLM (à coller dans « Personnaliser » de l'Audio Overview)

Choisissez un seul angle et collez-le tel quel dans le champ de personnalisation.

**Angle 1 — Audit offensif de la messagerie chiffrée.** Concentre-toi sur ce que le scan côté client changerait pour un pentester : nouvelles surfaces d'attaque, base de hachages ou d'indicateurs embarquée, risques de faux positifs exploitables, contournements possibles. Distingue clairement ce qui est établi de ce qui relève des craintes des chercheurs.

**Angle 2 — Architecture et API concernées.** Explique où se situerait techniquement une détection (appareil, serveur, service d'hébergement public) et ce que cela implique pour le chiffrement de bout en bout. Compare scan côté client, scan côté serveur et signalement par l'utilisateur, avec leurs conséquences sur l'architecture d'une messagerie.

**Angle 3 — Comparaison avec les autres régimes déjà traités.** Compare le dispositif CSAR avec les modules précédents du dépôt sur le chiffrement et la sécurité des communications (ANSSI, obligation de sécurité RGPD art. 32 et NIS2 art. 21). Cherche les tensions entre obligation de détecter et obligation de sécuriser.

**Angle 4 — Veille réglementaire automatisée.** Propose une méthode pour suivre automatiquement ce dossier : sources officielles à interroger (EUR-Lex, Observatoire législatif du Parlement, documents du Conseil), signaux à surveiller (nouveau trilogue, changement de présidence, échéance du 3 avril 2028) et distinction entre sources officielles et militantes.

**Angle 5 — Prospective contentieuse.** Envisage les scénarios si un texte permanent est un jour adopté : recours en annulation devant la CJUE, questions préjudicielles, rôle de la Charte (art. 7, 8, 52 §1) et de la jurisprudence sur l'analyse généralisée des communications. Reste prudent : il s'agit d'hypothèses, pas de décisions.
