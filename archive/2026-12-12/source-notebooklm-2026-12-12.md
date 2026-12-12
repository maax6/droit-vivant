# Droit Vivant — 12 décembre 2026 : la CNIL met publiquement en demeure la DGFiP

## Le contexte : une affaire en deux temps

À la mi-août 2026, la Direction générale des finances publiques (DGFiP) reconnaissait des accès illégitimes à son système d'information. Le communiqué du ministère de l'action et des comptes publics du 14 août évoquait alors 678 000 particuliers et professionnels. Le 18 août, la CNIL confirmait avoir été notifiée et annonçait des vérifications. Un précédent module de Droit Vivant, daté du 18 août 2026, avait présenté cette première étape et expliqué un point souvent mal compris : l'État, responsable de traitement comme les autres au regard du RGPD, bénéficie en droit français d'une exception en matière d'amende administrative.

Le deuxième temps est celui du 10 décembre 2026. Ce jour-là, la CNIL a rendu publique une mise en demeure du ministère de l'action et des comptes publics, dont relève la DGFiP. La décision porte le numéro MED-2026-199 et date du 26 novembre 2026. La publicité a été décidée par le bureau de la CNIL, par la délibération MEDP-2026-001 du 3 décembre 2026, au motif des inquiétudes des administrés sur la sécurité de leurs données.

## Ce que le texte de la décision rapporte

Selon la décision publiée sur le site de la CNIL, deux violations de données distinctes sont en cause.

La première touche l'application « e-contacts », accessible via le portail ADER. Des comptes d'agents compromis, dont certains infectés par des logiciels espions, ont permis d'y accéder entre juin et juillet 2026. Sont concernés 352 926 particuliers et 251 143 professionnels.

La seconde touche le service professionnel des données cadastrales, le SPDC. Un compte de géomètre expert usurpé a permis l'extraction des données de 430 975 particuliers et de 1 079 professionnels, du 2 au 8 août 2026 selon la décision. Au total, la CNIL parle de données fiscales et cadastrales de plus d'un million de personnes. Un site juridique spécialisé, Leto, rapporte une chronologie légèrement différente pour cette seconde intrusion ; la décision de la CNIL fait foi, et ce point reste à confirmer. Le même site ajoute que l'ANSSI aurait alerté la DGFiP le 12 août, que la CNIL aurait été notifiée le 14 août et qu'un contrôle sur place aurait eu lieu le 15 septembre : ces éléments proviennent d'une source secondaire.

## Les manquements relevés

La CNIL retient d'abord un manquement à l'article 5, paragraphe 1, point e) du RGPD, qui impose de ne pas conserver les données plus longtemps que nécessaire : pour e-contacts, aucun archivage intermédiaire ni purge n'aurait été réalisé depuis 2016, en contradiction avec les durées prévues par l'arrêté applicable et le registre de traitement.

Elle retient ensuite plusieurs manquements à l'article 32 du RGPD, l'obligation de sécurité, dont la lecture est éclairée par le considérant 75 sur les risques pour les personnes :

- l'accès distant se faisait par simple identifiant et mot de passe, sans VPN ni authentification multifacteur ; pour le SPDC, la vérification par un code envoyé par e-mail n'est pas, selon la CNIL, une authentification multifacteur ;
- des équipements personnels, non administrés par la DGFiP, étaient utilisés pour accéder aux applications métier ;
- les habilitations étaient trop larges : des agents en situation administrative courante pouvaient accéder au portail ADER, et les données d'e-contacts n'étaient pas cloisonnées par service local ;
- il n'existait pas de cartographie exhaustive du système d'information ;
- la traçabilité et la supervision étaient insuffisantes : pas de traces applicatives pour certaines requêtes, et pas d'alertes en temps réel malgré des volumes et des connexions anormaux.

La décision cite aussi la délibération de la CNIL n° 2025-019 relative à l'authentification multifacteur comme cadre de référence.

## Les mesures ordonnées et la suite de la procédure

La présidente de la CNIL donne au ministère six mois à compter de la notification pour appliquer des durées de conservation et purger e-contacts, mettre en place l'authentification multifacteur sur le SPDC, interdire les équipements personnels pour les applications métier, restreindre et cloisonner les habilitations d'e-contacts, réaliser une cartographie complète et à jour du système d'information, mettre en place une journalisation complète et un contrôle automatique et régulier des journaux, puis justifier de tout cela auprès de la CNIL. Pour l'accès distant à la messagerie via le PIGP, la décision se limite à un rappel aux obligations légales.

Il faut insister sur la nature juridique de l'acte. Une mise en demeure n'est pas une sanction. Si le ministère se conforme dans le délai, la procédure est close par une décision publique. Sinon, la présidente de la CNIL peut saisir la formation restreinte, ou un rapporteur peut être désigné pour lui demander de prononcer une sanction. Les pouvoirs de la formation restreinte sont énumérés à l'article 20 de la loi du 6 janvier 1978. Comme l'expliquait le module du 18 août, cet article exclut l'amende administrative lorsque le traitement est mis en œuvre par l'État ; d'autres mesures correctrices restent possibles. Aucune sanction n'est prononcée à ce jour, et la page de la CNIL ne traite pas elle-même de cette question.

## Pourquoi cette affaire parle à un chercheur en sécurité

Sur le plan technique, la décision se lit comme une liste de contrôle d'audit. Un accès distant sans second facteur robuste. Un second facteur qui n'en est pas un, puisque le canal e-mail dépend de la sécurité de la boîte du même utilisateur. Des postes personnels hors du parc géré, parfois infectés. Des droits d'accès calés sur la fonction administrative plutôt que sur le besoin réel. Un système dont personne ne possède la cartographie complète. Des journaux absents sur certaines requêtes et aucune alerte sur les comportements atypiques. Ce sont les mêmes briques que l'on retrouve dans la plupart des intrusions par usurpation de comptes : le point d'entrée n'est pas une vulnérabilité exotique, c'est une chaîne d'identité faible.

Un site spécialisé rapporte que l'intrusion sur le SPDC aurait généré un volume très élevé de requêtes en une douzaine de jours sans déclencher d'alerte ; ce chiffre vient d'une source secondaire et n'a pas été confirmé dans la décision lue. Il illustre néanmoins le raisonnement de la CNIL : sans journalisation exploitable ni seuils d'alerte, une exfiltration lente ou massive reste invisible.

## Les enjeux juridiques

Premier enjeu : l'article 32 du RGPD est une obligation de moyens adaptés au risque et à l'état de l'art, pas une obligation de résultat. La CNIL ne reproche pas à la DGFiP d'avoir été attaquée, mais de n'avoir pas mis en œuvre des mesures que la CNIL juge proportionnées à la sensibilité des données fiscales, c'est-à-dire des données touchant à la vie privée et au patrimoine.

Second enjeu : la publicité de la décision. La CNIL rend publique une mise en demeure par décision de son bureau ; c'est un outil de transparence et de pression, distinct de la sanction.

Troisième enjeu : la conservation des données. Le manquement à l'article 5, paragraphe 1, point e) rappelle que la sécurité commence par la minimisation : une donnée purgée ne peut pas être exfiltrée.

Quatrième enjeu : l'articulation avec le droit de la cybersécurité en cours d'adoption. La commission mixte paritaire du 10 décembre 2026 sur le projet de loi de résilience, qui transpose NIS2, vise à étendre les obligations de cybersécurité ; le vote définitif est attendu la semaine du 14 décembre. Cette loi n'est pas encore adoptée et ne s'applique donc pas à ces faits, qui relèvent du RGPD.

## Références

- RGPD (règlement (UE) 2016/679), articles 5, paragraphe 1, point e), et 32, considérant 75.
- Loi n° 78-17 du 6 janvier 1978, article 20.
- CNIL, décision n° MED-2026-199 du 26 novembre 2026 et délibération n° MEDP-2026-001 du 3 décembre 2026.
- CNIL, page « Cybersécurité : la CNIL met en demeure la direction générale des finances publiques (DGFIP) », 10 décembre 2026.

## Angles de lecture pour NotebookLM (à coller dans « Personnaliser » de l'Audio Overview)

Choisis l'angle qui correspond à ton besoin du moment et colle-le tel quel dans le champ de personnalisation.

**Angle 1 — Audit offensif : rejouer la liste de la CNIL.** Traite la décision comme un cadrage de mission de test d'intrusion sur une administration. Pour chaque manquement (accès distant sans MFA, second facteur par e-mail, postes personnels, habilitations, absence de cartographie, journalisation), propose les tests concrets, les preuves à collecter et les scénarios d'usurpation de compte qui exploiteraient la faiblesse. Discute de ce qui distingue une MFA conforme d'une MFA de façade.

**Angle 2 — Architecture et flux concernés.** Reconstitue l'architecture évoquée dans la décision : portail ADER, application e-contacts, serveur SPDC, accès distant via le PIGP, comptes d'agents et comptes de tiers habilités comme les géomètres experts. Explique où se situent les frontières de confiance, ce que le cloisonnement par service local aurait changé, et où placer la journalisation et la détection d'anomalies.

**Angle 3 — Comparaison avec les autres régimes déjà traités.** Mets ce dossier en regard du module du 18 août 2026 sur la même DGFiP (immunité d'amende de l'État), de l'affaire BRED du 8 décembre (remboursement et notification) et de la loi de résilience du 10 décembre (NIS2). Explique pour chacun qui porte la responsabilité, quel texte s'applique, et quelle sanction est réellement possible.

**Angle 4 — Veille réglementaire automatisée.** Propose une méthode de veille continue : suivre les mises en demeure et sanctions publiées par la CNIL, les délibérations du bureau, les dates d'échéance de six mois, le dépôt du texte NIS2 au Journal officiel. Précise les sources, la fréquence, les mots-clés de filtrage et les déclencheurs d'alerte, comme la clôture de la procédure ou la saisine de la formation restreinte.

**Angle 5 — Prospective contentieuse.** Anticipe les suites possibles : clôture de la procédure, saisine de la formation restreinte, mesures correctrices autres que l'amende, actions de personnes concernées sur le fondement de l'article 82 du RGPD et rôle de la charge de la preuve. Discute de ce que la décision publique de la CNIL change pour d'éventuels recours, sans présumer d'une issue.
