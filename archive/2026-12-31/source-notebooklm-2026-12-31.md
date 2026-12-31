# Cadastre.gouv.fr piraté, deux semaines après la mise en demeure de la CNIL

## Le contexte : une série d'incidents dans l'administration fiscale

Depuis le début de l'année 2026, la Direction générale des finances publiques (DGFiP), qui relève du ministère de l'action et des comptes publics, est au centre d'une série d'incidents de sécurité. Durant l'été 2026, deux violations de données ont touché l'application « e-contacts » et le serveur professionnel des données cadastrales. Selon la CNIL, les données fiscales et cadastrales de plus d'un million de particuliers et de professionnels ont été dérobées. À la suite d'un contrôle, la présidente de la CNIL a pris le 26 novembre 2026 la décision n° MED-2026-199, qui met le ministère en demeure de se conformer au règlement général sur la protection des données (RGPD) dans un délai de six mois. Le bureau de la CNIL a ensuite décidé de rendre cette mise en demeure publique, ce qui a été annoncé le 10 décembre 2026.

La CNIL relève notamment l'absence d'authentification multifacteur sur deux portails d'accès à distance, l'usage d'ordinateurs personnels par des agents, des droits d'accès trop étendus, l'absence de cloisonnement entre services, une traçabilité et des alertes insuffisantes, et une conservation illimitée de certaines données. Une mise en demeure n'est pas une sanction : si le ministère se conforme dans le délai, la procédure est close ; sinon, la présidente peut saisir la formation restreinte, qui peut prononcer l'une des mesures prévues à l'article 20 de la loi Informatique et Libertés.

## Le fait nouveau : l'intrusion sur cadastre.gouv.fr

Dans la nuit du 23 au 24 décembre 2026, soit 14 jours après l'annonce de la mise en demeure, une intrusion malveillante a été détectée sur cadastre.gouv.fr, le service de consultation du plan cadastral. D'après la presse qui relaie le communiqué de la DGFiP, les équipes ont mis en place des mesures de restriction pour arrêter l'extraction de données, puis fermé l'accès au portail dans l'après-midi du 24 décembre. Le ministère de l'Économie n'a officialisé l'incident que le lundi 28 décembre. Les premières investigations confirment des accès spécifiques au site et aux données de parcelles cadastrales ; les comptes utilisateurs du site, utilisés pour commander des plans, sont aussi évoqués. La DGFiP indique que les espaces personnels d'impots.gouv.fr n'ont pas été compromis. Le nombre de personnes touchées n'est pas connu, une plainte pénale doit être déposée et un appel à la vigilance face à l'hameçonnage a été lancé. Un site spécialisé, FrenchBreaches, avance de son côté plus de 35 millions d'identifiants de propriétaires : c'est une revendication non confirmée par l'administration.

Le 30 décembre, le Premier ministre Sébastien Lecornu a déclaré que la France faisait face à une vague de cyberattaques d'une ampleur et d'une intensité sans précédent. Il a annoncé vouloir accélérer l'application de la loi relative à la résilience des infrastructures critiques et au renforcement de la cybersécurité, promulguée le 23 décembre 2026, avec des décrets d'application pris en quelques semaines plutôt qu'en quelques mois, et il fixera en janvier les priorités de chaque ministre. Selon la presse, le site de l'Assemblée nationale et celui consacré aux élections ont de leur côté subi un défaçage, avec une enquête confiée à l'Ofac ; les fuites évoquées pour l'Assemblée ne sont pas confirmées.

## Deux régimes juridiques à ne pas confondre

Le premier régime vise l'attaquant. L'article 323-3 du code pénal punit le fait d'introduire frauduleusement des données dans un système de traitement automatisé de données (STAD), ou d'extraire, détenir, reproduire, transmettre, supprimer ou modifier frauduleusement les données qu'il contient : cinq ans d'emprisonnement et 150 000 € d'amende. Lorsque l'infraction est commise contre un STAD de données à caractère personnel mis en œuvre par l'État, la peine est portée à sept ans et 300 000 €. C'est la qualification qui correspond, sur le papier, à une extraction frauduleuse de données dans un traitement de l'État ; elle appartient toutefois au parquet et aux juges, et aucune qualification retenue dans cette affaire n'a été rapportée à ce stade.

Le second régime vise le responsable de traitement, ici l'administration. L'article 32 du RGPD exige des mesures techniques et organisationnelles appropriées au risque. L'article 33 impose de notifier la violation à la CNIL dans les 72 heures après en avoir pris connaissance, lorsqu'elle est susceptible d'engendrer un risque pour les personnes ; l'article 34 impose d'en informer les personnes concernées lorsque le risque est élevé. Les autorités sont différentes (juge pénal d'un côté, CNIL de l'autre) et les calendriers aussi : l'enquête pénale cherche à identifier les auteurs, la procédure de la CNIL évalue si l'organisation était suffisamment protégée.

## Ce que l'on ne sait pas — et ce qu'il faut éviter de conclure

Premièrement, on ne sait pas combien de personnes sont touchées. Deuxièmement, rien n'établit que l'intrusion de décembre exploite l'un des défauts relevés par la CNIL : le service concerné, cadastre.gouv.fr, n'est pas celui de l'été (serveur professionnel des données cadastrales, e-contacts). Troisièmement, les données cadastrales présentent une particularité : les plans sont publics, mais la combinaison de parcelles, de propriétaires et de comptes utilisateurs peut être sensible. Il serait donc faux de conclure à une faute ou à un manquement de la DGFiP sur la seule base du calendrier. En revanche, il est exact que tout nouvel incident intervient pendant le délai de six mois de la mise en demeure et sera forcément lu avec elle.

## Les enjeux

Pour les personnes concernées, le risque principal est l'hameçonnage ciblé, qui s'appuie sur des informations vraies pour gagner en crédibilité. Pour l'administration, l'enjeu est la crédibilité de sa trajectoire de mise en conformité, d'autant que la loi Résilience, qui transpose la directive NIS2, élargit les obligations de milliers d'entités et dont les décrets d'application sont attendus. Pour les professionnels de la cybersécurité, l'affaire illustre la nécessité de distinguer qualification pénale de l'attaque, obligations de sécurité et de notification, et communication de crise : la confirmation officielle est intervenue quatre jours après la détection, ce qui nourrit la question des délais de notification.

## Références

Code pénal, article 323-3 ; règlement (UE) 2016/679, articles 32, 33 et 34 ; loi n° 78-17 du 6 janvier 1978, article 20 ; décision CNIL n° MED-2026-199 du 26 novembre 2026 ; loi n° 2026-1234 du 23 décembre 2026.

## Angles de lecture pour NotebookLM (à coller dans « Personnaliser » de l'Audio Overview)

Choisissez l'angle qui correspond à votre usage ; chacun peut être collé tel quel.

**Angle 1 — Audit offensif et points de contrôle.** Concentre-toi sur les contrôles techniques que la CNIL a relevés comme absents (authentification multifacteur, cloisonnement, journalisation et alertes, habilitations, postes personnels) et explique comment un test d'intrusion les vérifierait concrètement. Distingue ce qui est établi par la CNIL de ce qui relève d'hypothèses sur l'incident de décembre.

**Angle 2 — Architecture et comptes utilisateurs d'un portail public.** Analyse l'architecture type d'un portail de consultation avec comptes utilisateurs et API de données cadastrales : points d'extraction massive, limitation de débit, détection de scraping, séparation des données publiques et personnelles. Précise clairement ce qui est supposé et ce qui est confirmé.

**Angle 3 — Comparaison des régimes de sanction.** Compare l'article 323-3 du code pénal (attaquant), la mise en demeure et l'article 20 de la loi Informatique et Libertés (administration) et la loi Résilience (NIS2) : qui sanctionne quoi, avec quels délais et quels plafonds. Rapproche-toi des cas d'amendes.gouv.fr et de Suez traités dans les modules précédents.

**Angle 4 — Veille réglementaire automatisée.** Propose comment automatiser la veille sur ce dossier : sources officielles à surveiller (CNIL, Légifrance, JORF, ANSSI), signaux à détecter (décrets d'application, clôture de la mise en demeure, saisine de la formation restreinte) et format d'alerte exploitable par un consultant.

**Angle 5 — Prospective contentieuse et réglementaire.** Imagine les scénarios à six mois : clôture de la mise en demeure, saisine de la formation restreinte, actions de personnes concernées, contrôle par l'ANSSI sous la loi Résilience. Pour chaque scénario, indique les indicateurs à surveiller et les incertitudes.
