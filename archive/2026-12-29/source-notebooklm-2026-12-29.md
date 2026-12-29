# Suez, 27 sites d'eau suspendus et la loi NIS2 : deux horloges juridiques après une cyberattaque

## Contexte : un Noël sous tension cyber

Fin décembre 2026, la France enchaîne les incidents. Le 24 décembre, le ministère de l'Intérieur suspend Hesperis, son système de gestion de téléphones professionnels. Le même jour, un autre acteur de l'actualité cyber apparaît : Suez, grand exploitant de services d'eau et d'assainissement, ferme son portail national « Tout sur mon eau », où les abonnés consultent leurs factures et leur consommation. Le message affiché explique qu'à la suite d'une cyberattaque, l'accès au site a été suspendu temporairement par mesure de sécurité. Ce module traite de cet épisode, non encore abordé dans la série, et de la question juridique qu'il pose : quelles obligations de signalement s'appliquent, et à qui ?

## Ce que l'on sait, et ce que l'on ne sait pas

Selon la presse spécialisée et régionale, le portail national est fermé depuis le jeudi 24 décembre 2026 et l'était encore le 26 au soir. Le site FrenchBreaches, qui surveille ces portails, en a recensé 30 examinés le 25 décembre dont 24 affichant le même communiqué de sécurité, puis 27 indisponibles le 26 décembre, dont 26 avec le message de suspension. Des territoires comme Calais, Dunkerque, Orléans, Dijon, Auxerre, Toulouse et le Grand Avignon sont cités. Il faut lire ces chiffres avec prudence : un portail fermé n'est pas une intrusion distincte ; plusieurs sites locaux reposent vraisemblablement sur une même plateforme, et fermer vingt-six pages ne signifie pas vingt-six piratages.

Ce que la presse ne rapporte pas à ce stade est tout aussi important. Aucune exfiltration de données personnelles n'est confirmée. Aucune perturbation de la distribution d'eau potable n'est signalée. Et aucune notification publique à la CNIL, à l'ANSSI ou aucun dépôt de plainte n'est mentionné dans les articles consultés. Absence d'information publique ne veut pas dire absence de démarche : une entreprise peut avoir notifié sans l'annoncer. Nous n'avons pas pu ouvrir le communiqué d'origine de Suez ; les faits viennent de la presse, et aucune faute n'est imputée à l'entreprise.

## Première horloge : le RGPD et les 72 heures

Le règlement général sur la protection des données (règlement (UE) 2016/679) définit la violation de données personnelles comme une atteinte à la sécurité entraînant, de façon accidentelle ou illicite, la destruction, la perte, l'altération, la divulgation ou l'accès non autorisé à des données. L'article 33 impose au responsable de traitement de la notifier à l'autorité de contrôle, en France la CNIL, dans les 72 heures après en avoir pris connaissance, sauf si la violation n'est pas susceptible d'engendrer un risque pour les droits et libertés des personnes. L'article 34 ajoute que, si le risque est élevé, les personnes concernées doivent elles-mêmes être informées.

Le point décisif est la qualification. Si un portail client est coupé sans qu'aucune donnée ait été consultée ou extraite, il s'agit d'un incident de disponibilité qui peut, ou non, constituer une violation de données selon ce que révèlent les journaux. Tout dépend donc de ce que l'enquête interne établira : accès à une base d'abonnés, exfiltration, ou simple indisponibilité. C'est précisément pourquoi la qualité de la journalisation est un enjeu juridique avant d'être un enjeu technique.

## Seconde horloge : NIS2 et les 24 heures

La directive (UE) 2022/2555, dite NIS2, impose aux entités essentielles et importantes de secteurs listés par ses annexes des mesures de gestion des risques (article 21) et une notification des incidents significatifs en trois temps (article 23) : une alerte précoce sous 24 heures, une notification d'incident sous 72 heures, puis un rapport final au plus tard un mois après. L'annexe I vise des secteurs hautement critiques, parmi lesquels, à notre connaissance, l'eau potable et les eaux usées. Nous n'avons pas pu rouvrir ce texte sur EUR-Lex aujourd'hui : cette inclusion est à vérifier avant tout usage professionnel.

La France a transposé la directive avec plus de deux ans de retard par la loi n° 2026-1234 du 23 décembre 2026, relative à la résilience des infrastructures critiques et au renforcement de la cybersécurité, publiée au Journal officiel du 24 décembre, soit le jour même de la suspension du portail de Suez. Selon un commentaire de cabinet d'avocats, son titre II, qui transpose NIS2, ne prévoit pas de période transitoire et s'applique dès le 25 décembre, certaines obligations n'étant toutefois opérationnelles qu'avec leurs décrets d'application ; le volet sur les activités d'importance vitale entrera en vigueur par décret, au plus tard le 23 décembre 2027. La notification se ferait à l'ANSSI, qui informerait la CNIL des incidents susceptibles de constituer une violation de données. Les sanctions peuvent atteindre 10 M€ ou 2 % du chiffre d'affaires mondial pour une entité essentielle et 7 M€ ou 1,4 % pour une entité importante, prononcées par une commission des sanctions saisie par l'ANSSI ; la CNIL peut avoir sanctionné les mêmes faits, auquel cas la commission ne cumule pas d'amende.

## Le piège de la chronologie

Il serait tentant de conclure que Suez a manqué à la loi du 25 décembre. Ce serait aller trop loin pour quatre raisons. D'abord, l'attaque est annoncée le 24, la veille de l'application du titre II : la question de la loi applicable à un incident commencé avant son entrée en vigueur se poserait en droit transitoire, et nous n'avons aucune source qui la tranche. Ensuite, toutes les entités Suez ne relèvent pas nécessairement du champ : il faut examiner leur activité, leur taille et leur qualification. Aussi, les décrets d'application fixent des modalités, dont l'enregistrement auprès de l'ANSSI. Enfin, rien n'indique qu'une notification n'ait pas été faite. L'exercice est pédagogique : il montre comment deux régimes se superposent et pourquoi les équipes doivent savoir, dès les premières heures, qui il faut prévenir.

## Enjeux pour les praticiens

Premier enjeu : le tri initial. Dans les premières heures, l'équipe de réponse doit distinguer indisponibilité, accès non autorisé et exfiltration, car chacun déclenche des obligations différentes. Deuxième enjeu : la cohérence des déclarations. Une alerte à l'ANSSI, une notification à la CNIL et une communication aux abonnés doivent raconter la même histoire, sans promesses que les journaux ne permettent pas de tenir. Troisième enjeu : la chaîne de sous-traitance. Les portails clients sont souvent opérés par des prestataires, et la loi comme le RGPD font peser la responsabilité d'abord sur l'entité qui détermine les finalités et les moyens du traitement. Quatrième enjeu : la confiance du public. Des factures d'eau en ligne sont un vecteur de phishing idéal, et la période de fermeture est propice aux faux messages de paiement ; la prudence face aux liens non sollicités est le seul conseil robuste.

## Références à retenir

Règlement (UE) 2016/679, articles 4, 33 et 34. Directive (UE) 2022/2555, articles 21 et 23, et annexe I. Loi n° 2026-1234 du 23 décembre 2026, publiée au JORF n° 0300 du 24 décembre 2026. Les faits sur Suez proviennent de la presse (Le Monde Informatique, Mediaterranee, Slice42 citant FrenchBreaches et franceinfo) ; le commentaire sur l'entrée en vigueur provient du cabinet HLC. Ce contenu est pédagogique et ne constitue pas un conseil juridique personnalisé.

## Angles de lecture pour NotebookLM (à coller dans « Personnaliser » de l'Audio Overview)

Choisissez l'un des cinq angles ci-dessous et collez-le tel quel dans le champ de personnalisation.

**Angle 1 — Audit offensif : ce que révèle un portail client fermé.** Concentre-toi sur ce qu'un testeur d'intrusion chercherait sur un portail client d'un exploitant d'eau : authentification, API de facturation, comptes à privilèges, prestataires hébergeant le portail. Explique comment un audit aurait pu distinguer indisponibilité, accès non autorisé et exfiltration, et quelles traces de journalisation sont indispensables pour qualifier l'incident.

**Angle 2 — Architecture et dépendances.** Décris l'architecture typique d'un portail multi-collectivités regroupant des dizaines de sites locaux sur une plateforme commune, et pourquoi une seule compromission peut en suspendre vingt-six. Discute des segmentations possibles, du rôle du sous-traitant technique et de ce que cela change pour l'analyse de la responsabilité.

**Angle 3 — Deux régimes de notification comparés.** Compare la notification RGPD (CNIL, 72 heures, violation de données personnelles) et la notification NIS2 (ANSSI, 24 heures puis 72 heures, incident significatif). Montre sur le cas de Suez comment les deux horloges se superposent, ce qui les déclenche et ce qu'un RSSI doit préparer à l'avance, en rappelant les modules déjà publiés sur NIS2 et sur la mise en demeure de la DGFiP par la CNIL.

**Angle 4 — Veille réglementaire automatisée.** Propose une approche pour automatiser la veille sur les décrets d'application de la loi du 23 décembre 2026, les communiqués de l'ANSSI et de la CNIL et les incidents publics, afin qu'un consultant puisse savoir quelles obligations s'appliquent à un client à une date donnée. Insiste sur les sources officielles et la vérification humaine.

**Angle 5 — Prospective contentieuse.** Imagine, sans rien affirmer, les scénarios possibles : droit transitoire pour un incident commencé avant l'entrée en vigueur du titre II, premières décisions de la commission des sanctions, rôle de la CNIL, actions d'abonnés. Distingue clairement ce qui est établi, ce qui est incertain et ce qui relève de l'hypothèse.
