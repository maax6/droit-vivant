# Basware : une attaque chez le fournisseur, 6 500 clients dans la chaîne — qui doit prévenir qui ?

## Contexte

Fin décembre 2026, la France enchaîne les incidents cyber : intrusion dans le cadastre, fermeture préventive du site des impôts jusqu'au 4 janvier, et plusieurs attaques visant des prestataires. Parmi elles, une affaire illustre mieux que les autres un problème structurel : l'attaque contre Basware, un éditeur finlandais de logiciels de traitement des factures. Basware revendique plus de 6 500 clients dans le monde. Selon le site Cyberattaque.org, il figurerait parmi les plateformes agréées par l'administration fiscale française pour la facturation électronique, information que nous n'avons pas pu recouper sur une source officielle.

Ce module ne cherche pas à établir des responsabilités, qui ne sont pas établies. Il sert à comprendre un mécanisme juridique que tout professionnel de la sécurité rencontre un jour : quand le fournisseur est compromis, qui alerte qui, dans quels délais, et avec quelles conséquences pour les clients.

## Les faits, tels que la presse les rapporte

D'après la presse belge et finlandaise relayée par le site juridique Leto, l'intrusion chez Basware aurait commencé à partir du 15 décembre 2026 selon Europabank, le 18 décembre selon un autre client, et aurait été détectée le lundi 21 décembre au matin. Ramirent, filiale du groupe Loxam, dit avoir été informée tard le 21 décembre d'un accès non autorisé à des données clients, puis avoir précisé le 24 que seule une quantité très limitée d'informations la concernait. Europabank, filiale du groupe Crelan, a appris le 23 décembre que l'environnement où étaient traitées ses données était touché ; environ 20 000 de ses clients auraient vu leurs données consultées, sans confirmation d'exfiltration à ce stade. Bemove, filiale du groupe Figaro, a prévenu ses partenaires que leurs factures et coordonnées bancaires avaient pu être exposées. Europabank précise que ses propres systèmes n'ont pas été touchés, a coupé par précaution les connexions avec Basware, et recommande la vigilance face aux fausses factures, aux changements de numéros de compte et aux demandes de paiement frauduleuses. Nous n'avons relevé aucune déclaration publique de Basware.

Les dates divergent, ce qui est normal à ce stade : la date de début d'intrusion, la date de détection et la date à laquelle chaque client a été informé sont trois notions différentes, et ce sont elles qui déclenchent les délais juridiques.

## Le cadre juridique : responsable de traitement et sous-traitant

Le RGPD distingue deux rôles. Le responsable de traitement décide des finalités et des moyens : c'est l'entreprise cliente qui choisit de faire traiter ses factures. Le sous-traitant traite les données pour son compte : c'est l'éditeur, quand il les héberge et les traite dans sa plateforme. Cette qualification se juge au cas par cas, selon qui décide réellement de quoi ; nous ne la tranchons pas pour chaque client.

L'article 33 organise ensuite une chaîne de notification en trois temps.

Premier temps, l'article 33, paragraphe 2 : le sous-traitant notifie au responsable de traitement toute violation de données à caractère personnel, dans les meilleurs délais après en avoir pris connaissance. Le texte ne fixe pas de nombre d'heures pour ce maillon.

Deuxième temps, l'article 33, paragraphe 1 : le responsable de traitement notifie la violation à l'autorité de contrôle, en France la CNIL, si possible 72 heures au plus tard après en avoir pris connaissance, sauf si la violation n'est pas susceptible d'engendrer un risque pour les droits et libertés des personnes. Passé ce délai, il doit justifier le retard. Selon les lignes directrices 9/2022 du Comité européen de la protection des données, citées par Leto, le responsable est réputé informé dès que son sous-traitant l'a alerté : c'est l'alerte du prestataire qui fait partir l'horloge des 72 heures. Et selon le règlement 1182/71 également cité, week-ends et jours fériés comptent : une alerte reçue le 23 décembre conduit à un délai qui expire le 26.

Troisième temps, l'article 34 : si la violation est susceptible d'engendrer un risque élevé, le responsable informe aussi les personnes concernées, sans retard injustifié.

Deux souplesses existent. L'article 33, paragraphe 4 permet de notifier par étapes quand toutes les informations ne sont pas disponibles, ce qui est précieux dans une crise où l'on ne sait pas encore si les données ont été seulement consultées ou réellement exfiltrées. Et l'article 28, paragraphe 3, point f, oblige le sous-traitant à aider le responsable à respecter ses obligations des articles 32 à 36. La CNIL rappelle dans une fiche pédagogique que le sous-traitant peut notifier à la place de ses clients, mais seulement avec leur accord formel, et que cette option n'est pas une obligation du RGPD.

## Le piège de la chaîne

Imaginez 6 500 clients. Chacun a sa propre horloge de 72 heures, qui démarre quand lui a été informé, pas quand l'attaque a commencé. Chacun doit évaluer le risque pour ses propres personnes concernées, rédiger sa notification, décider s'il informe ses fournisseurs, ses clients, ses salariés. Un seul incident chez un fournisseur commun se transforme en milliers de procédures parallèles, avec des informations initialement incomplètes et parfois contradictoires. C'est ce qu'on appelle une attaque sur la chaîne d'approvisionnement, ou supply chain.

Le risque le plus concret pour les victimes n'est d'ailleurs pas la fuite en elle-même, mais la fraude qui la suit. Un attaquant qui connaît les factures, les fournisseurs, les montants et les coordonnées bancaires peut envoyer de fausses factures crédibles ou demander un changement de RIB : c'est la fraude au président ou au faux fournisseur, dopée par des données authentiques. C'est pourquoi les conseils de vigilance d'Europabank portent sur ce point précis.

## Le volet NIS 2 et la loi Résilience

La loi Résilience, qui transpose la directive NIS 2, a été publiée au Journal officiel le 24 décembre 2026 selon la presse spécialisée, et vise environ 15 000 entités. La directive NIS 2 cite la sécurité de la chaîne d'approvisionnement parmi les mesures de gestion des risques que les entités doivent prendre (article 21, paragraphe 2, point d de la directive 2022/2555, à confirmer sur EUR-Lex). Le Premier ministre a demandé le 30 décembre des décrets d'application en quelques semaines. Le contenu opérationnel dépendra de ces décrets et du référentiel de l'ANSSI. Autrement dit, ce qui relevait de la bonne pratique contractuelle devient, pour les entités concernées, une obligation de sécurité à part entière.

## Enjeux

Trois enjeux se dégagent. Premier enjeu, la rapidité : sans alerte rapide du prestataire, les clients perdent un temps qu'ils ne récupèrent pas, et le texte n'impose pas de délai chiffré au sous-traitant, ce qui se règle donc par contrat. Deuxième enjeu, la qualité de l'information : une notification initiale incomplète mais rapide vaut mieux qu'une notification complète tardive, d'où l'intérêt de la notification échelonnée. Troisième enjeu, la protection des personnes : informer ne suffit pas, il faut dire quoi faire, par exemple vérifier tout changement de coordonnées bancaires par un second canal.

## Limites de ce module

Les faits proviennent de la presse ; les dates varient selon les clients ; le rôle exact de chaque entreprise n'est pas établi ; aucune sanction ni manquement n'est rapporté ; aucune faute n'est imputée à Basware ni à ses clients. Les textes des articles 28, 33 et 34 ont été lus sur le site de la CNIL.

## Références

- RGPD (règlement (UE) 2016/679), articles 28 § 3 f, 33 et 34.
- CEPD, lignes directrices 9/2022 sur la notification des violations, telles que citées par Leto.
- CNIL, fiche « Cyberattaque : le sous-traitant au centre de la crise » (27 mai 2026).
- Directive (UE) 2022/2555 (NIS 2), article 21.

## Angles de lecture pour NotebookLM (à coller dans « Personnaliser » de l'Audio Overview)

Choisissez un seul angle et collez-le tel quel dans le champ de personnalisation.

**Angle 1 — Audit offensif d'un fournisseur SaaS.** Concentre-toi sur ce qu'un pentester ou un red team vérifierait chez un éditeur de facturation : isolation entre locataires, gestion des secrets et des jetons d'API, journalisation permettant de dater l'intrusion. Relie chaque point de contrôle au délai de notification de l'article 33.

**Angle 2 — Architecture et API de la facturation électronique.** Explique comment circulent les factures entre client, plateforme et réseau Peppol, et quels flux de données personnelles et bancaires traversent le prestataire. Identifie où une compromission expose le plus de clients à la fois.

**Angle 3 — Comparaison avec les modules voisins du dépôt.** Compare ce cas à la mise en demeure de la CNIL à la DGFiP et à l'intrusion du cadastre : qui est responsable de traitement, qui est sous-traitant, qui notifie, et quelle horloge court dans chaque cas.

**Angle 4 — Veille réglementaire automatisée.** Propose comment automatiser la surveillance des alertes de prestataires, le calcul des 72 heures week-ends compris, et le suivi des décrets d'application de la loi Résilience. Insiste sur ce qui peut être scripté et ce qui exige un juriste.

**Angle 5 — Prospective contentieuse.** Discute des litiges possibles entre clients et éditeur : clauses contractuelles d'alerte, responsabilité en cas de notification tardive, articulation avec les obligations de NIS 2 sur la chaîne d'approvisionnement. Reste prudent : aucune faute n'est établie dans ce dossier.
