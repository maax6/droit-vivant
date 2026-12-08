# Fuite d'IBAN à la BRED : qui rembourse si un faux conseiller vide votre compte ?

## Le contexte

Le 1er décembre 2026, dans la soirée, la BRED Banque Populaire, établissement du groupe BPCE, a subi une cyberattaque. La banque a suspendu l'accès à son portail et à son application et gelé une partie des opérations, puis rouvert les services à partir du 3 décembre. Cartes, salaires et prélèvements ont continué de fonctionner selon la presse. Dans ses communiqués des 2 et 3 décembre et dans sa foire aux questions, la BRED indique que l'attaque a engendré une fuite de données, que moins de 3 % de ses clients sont concernés, que les données touchées sont des données d'identité et, pour une partie de ces clients, l'IBAN. Elle affirme n'avoir identifié ni opération frauduleuse ni conséquence financière à ce stade, avoir informé la CNIL et déposé une plainte pénale. Les clients concernés seraient identifiés, informés par les canaux officiels et placés sous surveillance renforcée.

Ce qui n'est pas connu : l'origine de l'attaque, le nombre exact de personnes concernées, la part de clients professionnels. La presse a rapporté que la banque compterait environ 1,7 million de clients, ce qui placerait « moins de 3 % » autour de 51 000 personnes ; ce chiffre est un calcul de presse, non confirmé par la banque. Aucune revendication n'avait été observée au 5 décembre sur le site de suivi ransomware.live, selon un article de presse spécialisée. Il faut donc rester prudent : ce document explique des règles de droit à partir d'un incident, il n'établit aucun manquement de la banque.

## Pourquoi l'IBAN, et pourquoi c'est un sujet juridique

Un IBAN n'est pas un secret. Il figure sur les factures, les contrats, les relevés remis à un employeur ou un bailleur. En lui-même, il ne permet pas de vider un compte. Mais il reste une donnée à caractère personnel au sens du RGPD, et surtout il change la qualité d'une attaque : un fraudeur qui appelle un client en citant son nom, sa banque et son IBAN paraît légitime. C'est le terrain de l'ingénierie sociale, en particulier de la fraude dite au « faux conseiller », où l'appelant, souvent grâce à l'usurpation du numéro de téléphone de la banque (spoofing), convainc la victime de valider elle-même des opérations ou d'ajouter des bénéficiaires de virement.

Sur le plan technique, la fuite d'un identifiant bancaire ne casse aucun mécanisme cryptographique ; elle réduit le coût de la phase de reconnaissance. L'authentification forte du client, imposée par la réglementation européenne sur les services de paiement, protège l'opération, mais elle est contournée quand la victime la valide elle-même sous la pression d'un interlocuteur de confiance. Le droit de la responsabilité vient alors trancher la question : qui supporte la perte ?

## Les règles de remboursement

Le Code monétaire et financier organise la responsabilité en cas d'opération de paiement non autorisée. L'article L. 133-18 pose que la banque rembourse au payeur le montant de l'opération non autorisée immédiatement, et au plus tard à la fin du premier jour ouvrable suivant. L'article L. 133-19 prévoit l'exception : le payeur supporte toutes les pertes s'il a agi de manière frauduleuse ou s'il n'a pas satisfait, intentionnellement ou par négligence grave, à ses obligations de sécurité, notamment la protection de ses dispositifs de sécurité personnalisés. L'article L. 133-24 impose au client de signaler sans tarder l'opération contestée, au plus tard dans les treize mois suivant le débit. Deux de ces articles, L. 133-18 et L. 133-19, ont été confirmés par la Direction des affaires juridiques de Bercy ; L. 133-24 et le détail du délai de L. 133-18 sont cités ici de notre connaissance du texte et n'ont pu être relus sur Légifrance lors de la rédaction.

La clé est la charge de la preuve. C'est à la banque d'établir la négligence grave du client, et la simple utilisation de l'authentification forte ne suffit pas à la prouver.

## Le cas de référence : la Cour de cassation, 23 octobre 2024

Dans un arrêt de la chambre commerciale du 23 octobre 2024 (pourvoi n° 23-16.267), la Cour de cassation a rejeté le pourvoi d'une banque, BNP Paribas, et confirmé sa condamnation à rembourser 54 500 euros. Les faits : un client reçoit l'appel d'une personne se présentant comme conseiller bancaire, qui l'alerte d'une attaque informatique et lui demande d'utiliser son code confidentiel pour supprimer puis réenregistrer des bénéficiaires de virements. Des virements frauduleux suivent. La banque refusait le remboursement pour négligence grave. La Cour retient que le numéro affiché était celui de la conseillère habituelle du client, que celui-ci croyait parler à une salariée de la banque, que l'application indiquait l'opération comme sécurisée, et que le spoofing a diminué sa vigilance, plus qu'un courriel de phishing ne l'aurait fait. La négligence grave n'était donc pas caractérisée et la banque, qui doit la prouver, n'y est pas parvenue. Selon la présentation de la DAJ, l'enseignement est que les victimes d'une arnaque au faux conseiller ne peuvent pas se voir opposer automatiquement une négligence grave.

Cette solution ne rend pas la banque responsable de tout. Elle dit que le simple fait d'avoir cédé à une manipulation sophistiquée n'est pas, en soi, une négligence grave. Chaque affaire reste jugée sur ses circonstances : un client qui communique son code à un inconnu sans aucun indice crédible n'est pas dans la même situation.

## Le versant protection des données

Le RGPD pose trois obligations pertinentes pour l'établissement. L'article 33 impose de notifier la violation à l'autorité de contrôle, la CNIL, dans un délai maximal de 72 heures après en avoir pris connaissance, sauf risque improbable pour les personnes. L'article 34 impose d'informer les personnes concernées sans retard injustifié lorsque la violation est susceptible d'engendrer un risque élevé pour leurs droits et libertés. L'article 82 ouvre un droit à réparation du dommage matériel ou moral causé par une violation du règlement. La CNIL peut aussi sanctionner un manquement à l'obligation de sécurité de l'article 32 ; elle a prononcé en 2026 une sanction de 42 millions d'euros contre Free Mobile et Free après une violation de données. Il ne s'ensuit rien pour la BRED à ce stade : aucune procédure ou décision la concernant n'a été publiée.

Pour les clients professionnels, un point utile : la banque est responsable de traitement de ses fichiers clients ; l'entreprise cliente n'a pas, a priori, de notification CNIL à faire pour cet incident, mais doit prévenir son comptable et ses salariés dont l'IBAN a pu fuiter, selon l'analyse d'un site spécialisé, qui n'est pas une source officielle.

## Les enjeux

Trois questions structurent le débat. D'abord, l'équilibre entre vigilance du client et responsabilité de la banque : la jurisprudence de 2024 place la barre de la négligence grave haut. Ensuite, la responsabilité de la chaîne : une fuite chez un établissement alimente des fraudes qui toucheront aussi d'autres banques, d'où l'importance de la coopération entre CNIL, autorités financières et plateformes de téléphonie. Enfin, la prévention : l'usurpation de numéros par les opérateurs, la détection de comportements atypiques sur les virements nouveaux bénéficiaires, et l'information des clients touchés.

Pour la personne concernée, les réflexes sont connus : ne jamais valider une opération à la demande d'un appelant, raccrocher et rappeler la banque au numéro figurant sur sa carte ou son site, changer son mot de passe, contester sans tarder toute opération non reconnue, conserver les preuves, et déposer plainte.

## Références

- Code monétaire et financier, art. L. 133-18, L. 133-19, L. 133-24.
- Règlement (UE) 2016/679 (RGPD), art. 32, 33, 34 et 82.
- Cour de cassation, chambre commerciale, 23 octobre 2024, n° 23-16.267.
- Communiqués et FAQ de la BRED des 2 et 3 décembre 2026, tels que rapportés par la presse.

## Angles de lecture pour NotebookLM (à coller dans « Personnaliser » de l'Audio Overview)

Choisissez l'un des cinq angles suivants et collez-le tel quel dans le champ de personnalisation.

**Angle 1 — Audit offensif : de la fuite à la fraude.** Concentre-toi sur la chaîne d'attaque côté ingénierie sociale : comment une fuite d'identité et d'IBAN réduit le coût de reconnaissance d'un appel de faux conseiller, quelles étapes (spoofing, pretexting, contournement de l'authentification forte par validation de la victime) sont exploitées, et quels points de contrôle un test d'intrusion humaine devrait vérifier chez un établissement bancaire.

**Angle 2 — Architecture et API concernées.** Explique l'architecture des paiements SEPA et de l'authentification forte : où l'IBAN intervient, ce que permet ou ne permet pas sa connaissance, comment les bénéficiaires de virement sont ajoutés et validés dans une application bancaire, et quelles protections techniques (délai sur nouveau bénéficiaire, détection d'anomalies) limitent la fraude. Reste factuel sur ce qui est public.

**Angle 3 — Comparaison avec les autres régimes.** Compare le régime de remboursement du Code monétaire et financier (charge de la preuve sur la banque) avec le régime RGPD (articles 33, 34, 82 et sanction de l'article 32, y compris la sanction Free de 42 millions d'euros) et avec les obligations DORA de notification d'incident traitées le 3 décembre 2026 dans ce dépôt. Montre comment ces trois régimes se superposent après une même attaque.

**Angle 4 — Veille réglementaire automatisée.** Propose une méthode pour suivre automatiquement ce dossier : quelles sources surveiller (communiqués de la banque, CNIL, ACPR, décisions de la Cour de cassation, textes européens sur les services de paiement), quels signaux déclencheurs, et comment distinguer un fait confirmé, une reprise de presse et un calcul de journaliste, comme pour le chiffre de 51 000 personnes.

**Angle 5 — Prospective contentieuse.** Anticipe les contentieux possibles : demandes de remboursement fondées sur les articles L. 133-18 et L. 133-19, actions en réparation au titre de l'article 82 du RGPD, éventuelle action de groupe, rôle de la CNIL. Précise ce qui dépendra de faits non encore publiés, notamment l'ampleur réelle de la fuite et l'existence de fraudes avérées, et ne présente aucune hypothèse comme un fait.
