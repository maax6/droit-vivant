# Banques attaquées : qui doit prévenir qui, et en combien d'heures ? (RGPD et DORA)

## Contexte : une série d'incidents dans le secteur bancaire français

En l'espace d'un mois, trois établissements bancaires français ont communiqué sur des incidents de cybersécurité. Le 4 novembre 2026, Crédit Mutuel Arkéa a indiqué que des malfaiteurs avaient réalisé des opérations frauduleuses depuis le compte propre du groupe, sans utiliser directement les comptes des clients selon l'établissement, avec un impact attendu sur les résultats d'environ une centaine de millions d'euros. La banque Delubac et Cie a détecté une intrusion le 20 novembre 2026 et publié un communiqué le 23 novembre : une tentative de fraude financière a été déjouée, des informations d'une partie de la clientèle ont été compromises, la CNIL et l'ACPR ont été informées et une plainte a été déposée. Enfin, la BRED Banque Populaire a confirmé le 2 décembre 2026, par communiqué, avoir été victime d'une cyberattaque survenue le 1er décembre, avec une fuite de données. Elle a suspendu temporairement son portail en ligne et son application, ainsi que certaines opérations, pour éviter des virements frauduleux, et indique qu'aucun impact financier ni opération frauduleuse n'a été identifié à ce stade.

Il faut être précis sur ce que l'on sait et ne sait pas. À la date du 3 décembre 2026, le périmètre des données concernées chez la BRED (identité, coordonnées, IBAN, identifiants de connexion), le nombre de clients touchés, l'origine de l'attaque et l'éventuelle notification à la CNIL ou à l'ACPR ne sont pas publiquement confirmés dans les sources consultées. Ces informations viennent de la presse relayant les communiqués des banques, pas d'une décision d'une autorité. Ce document n'accuse aucune banque d'un manquement : il explique le cadre juridique qui s'applique à ce type de situation.

## Premier régime : le RGPD et la violation de données personnelles

Le règlement général sur la protection des données, règlement (UE) 2016/679, définit la violation de données à caractère personnel comme une violation de la sécurité entraînant, de manière accidentelle ou illicite, la destruction, la perte, l'altération, la divulgation non autorisée de données personnelles, ou l'accès non autorisé à celles-ci. Une exfiltration de fichiers clients après une intrusion en est l'exemple typique.

L'article 33 impose au responsable de traitement, ici la banque, de notifier la violation à l'autorité de contrôle, en France la CNIL, « au plus tôt et dans un délai maximal de 72 heures » après en avoir pris connaissance, sauf si la violation n'est pas susceptible d'engendrer un risque pour les droits et libertés des personnes. Selon la CNIL, le délai court à partir du moment où le responsable de traitement a une certitude raisonnable qu'un incident a touché des données personnelles. Toute violation, même non notifiée, doit être documentée dans un registre interne.

L'article 34 prévoit un second niveau : lorsque la violation est susceptible d'engendrer un risque élevé, les personnes concernées doivent être informées « au plus tôt ». Des exceptions existent, notamment lorsque les données étaient chiffrées de façon à être incompréhensibles pour toute personne non autorisée, ou lorsque l'information exigerait des efforts disproportionnés, auquel cas une communication publique est requise. Pour un client de banque, l'enjeu pratique est concret : être averti pour se méfier des messages d'hameçonnage qui exploitent souvent les fuites récentes.

## Second régime : DORA et les incidents TIC majeurs

Le règlement (UE) 2022/2554, dit DORA (Digital Operational Resilience Act), vise la résilience opérationnelle numérique du secteur financier : banques, assurances, entreprises d'investissement, prestataires de paiement, mais aussi prestataires de services TIC critiques. Il est applicable depuis le 17 janvier 2025. Son article 19 organise la notification des incidents majeurs liés aux TIC à l'autorité compétente — pour une banque française, la supervision relève de l'ACPR et, pour les établissements significatifs, de la Banque centrale européenne selon les cas.

Les délais précis sont fixés par un règlement délégué : le règlement délégué (UE) 2025/301 de la Commission du 23 octobre 2024, en vigueur depuis le 12 mars 2025. Son article 5 prévoit une notification initiale « dès que possible » et en tout cas dans les quatre heures suivant la classification de l'incident comme majeur, et au plus tard vingt-quatre heures après que l'entité a eu connaissance de l'incident ; un rapport intermédiaire au plus tard 72 heures après la notification initiale ; et un rapport final au plus tard un mois après le rapport intermédiaire. La classification elle-même repose sur des critères (nombre de clients affectés, durée, étendue géographique, pertes de données, criticité des services touchés, impact économique), définis par un autre acte délégué. Précision : nous avons vérifié les délais via une source secondaire reprenant le texte de l'article 5 ; la lecture directe du texte sur EUR-Lex reste recommandée pour un usage professionnel.

La logique est celle d'un double flux. L'autorité financière reçoit une information technique et prudentielle (l'incident met-il en danger la stabilité ou la continuité du service ?), tandis que la CNIL reçoit une information sur le risque pour les personnes. Les deux régimes ne se substituent pas : une banque dont une intrusion entraîne à la fois une indisponibilité de services et une exfiltration de données personnelles peut devoir notifier aux deux autorités, avec des délais, des formulaires et des critères différents.

## Où se situe la loi Résilience (NIS2) ?

On pourrait penser que la loi française de transposition de NIS2 change tout. Ce n'est pas le cas à ce stade. Le projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité a été adopté en première lecture à l'Assemblée nationale le 17 novembre 2026 (464 voix contre 64). Une commission mixte paritaire était convoquée pour le 24 novembre 2026, mais les sources consultées ne publient pas son résultat : il n'y a donc pas de développement confirmé depuis le 18 novembre. Pour le secteur financier, DORA est de toute façon le régime spécial : le titre consacré aux entités financières du projet de loi concerne surtout des ajustements (proportionnalité pour de petites sociétés financières, charge de la preuve de l'assureur en cas de cyberattaque).

## Que peut-on en tirer ?

Premièrement, la communication publique d'une banque n'est pas une notification réglementaire : un communiqué ne dit rien du respect des délais envers la CNIL ou l'ACPR. Deuxièmement, le point de départ des délais est un sujet d'interprétation : « prise de connaissance » pour le RGPD, « classification comme majeur » pour DORA, avec une limite absolue de 24 heures après détection. Troisièmement, la transparence envers les clients (article 34) dépend de l'évaluation du risque élevé, qui peut être contestée a posteriori par l'autorité de contrôle. Quatrièmement, un incident peut déclencher plusieurs responsabilités : sanctions administratives de la CNIL (jusqu'à 10 millions d'euros ou 2 % du chiffre d'affaires mondial pour le défaut de sécurité ou de notification, art. 83 RGPD), sanctions prévues par le régime financier, et actions de clients devant les juridictions civiles.

Pour un chercheur en cybersécurité, ces textes fournissent aussi un vocabulaire d'audit : registre des violations, procédure de classification des incidents, chaîne de décision, gestion des prestataires TIC, tests de résilience. Ce sont autant de points de contrôle vérifiables lors d'une mission.

## Références

- RGPD (UE) 2016/679, articles 4, 33, 34 et 83.
- Règlement (UE) 2022/2554 (DORA), article 19.
- Règlement délégué (UE) 2025/301 de la Commission du 23 octobre 2024, article 5.
- CNIL, « Violations de données personnelles : les règles à suivre ».
- Presse : Presse-citron (2 décembre 2026), FranceTransactions.

Contenu pédagogique ; ne constitue pas un conseil juridique personnalisé.

## Angles de lecture pour NotebookLM (à coller dans « Personnaliser » de l'Audio Overview)

Choisissez l'un des cinq angles ci-dessous selon ce que vous voulez approfondir.

**Angle 1 — Audit offensif et points de contrôle.** Concentre-toi sur ce qu'un auditeur ou un red teamer peut vérifier dans une banque : registre des violations, procédure de classification des incidents majeurs, capacité réelle à notifier en moins de 24 heures. Transforme les obligations juridiques en checklist technique testable.

**Angle 2 — Chronologie et horloges réglementaires.** Reconstitue pas à pas une attaque type, de la détection à H+4, H+24, H+72 et un mois, en précisant à chaque étape quelle autorité (CNIL, ACPR) reçoit quoi. Insiste sur les différences de point de départ entre RGPD et DORA.

**Angle 3 — Comparaison avec les régimes de sanction déjà traités.** Compare le dispositif de notification bancaire avec les autres régimes évoqués dans le dépôt (sanctions CNIL, NIS2 et loi Résilience). Explique quel texte prime pour une banque et pourquoi DORA est un régime spécial.

**Angle 4 — Automatisation de la veille et de la conformité.** Imagine un workflow automatisé qui surveille les communiqués d'incidents, les décisions de la CNIL et les actes délégués DORA, et alerte quand un seuil de notification pourrait être atteint. Discute des limites : un communiqué n'est pas une notification.

**Angle 5 — Prospective contentieuse.** Analyse comment les clients, la CNIL ou l'ACPR pourraient contester la qualification de « risque élevé » ou le retard de notification, et quelles preuves compteraient. Distingue clairement ce qui est établi de ce qui reste hypothétique à ce jour.
