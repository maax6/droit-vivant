# IA, cryptographie post-quantique et obligation de sécurité : ce que dit l'avis de l'ANSSI du 4 décembre 2026

## Contexte

Le 1er décembre 2026, Anthropic a publié quatre articles consacrés à la cryptographie fondée sur les réseaux euclidiens (lattices). Cette famille de problèmes mathématiques est au cœur des standards post-quantiques du NIST : ML-KEM (FIPS 203) pour l'échange de clés, ML-DSA (FIPS 204) et FN-DSA (Falcon) pour les signatures. Trois jours plus tard, le vendredi 4 décembre 2026, l'Agence nationale de la sécurité des systèmes d'information (ANSSI) a publié un avis intitulé « Avis de l'ANSSI sur les publications récentes concernant les avancées permises par l'IA et leur impact sur la cryptographie ». Le même jour, le ministère de l'Économie diffusait un communiqué annonçant 200 millions d'euros supplémentaires au titre de France 2030 pour la cybersécurité. Précision de transparence : Anthropic édite le modèle qui a rédigé ce module ; le lecteur gardera cette réserve en tête et se reportera aux sources primaires. Par ailleurs, le contenu de l'avis est repris ici de la page de l'ANSSI telle que restituée par nos outils de lecture ; le texte intégral et les articles d'Anthropic n'ont pas été relus en entier.

## Ce que dit l'avis

Sur la menace, l'ANSSI estime que les résultats publiés n'auraient pas d'implication pratique immédiate en l'état actuel des connaissances. L'attaque théorique décrite sur des réseaux euclidiens structurés exige un nombre d'opérations quantiques considérable et n'améliore pas les meilleures attaques connues de la littérature sur les paramètres des standards du NIST. L'agence la qualifie néanmoins d'avancée théorique dont des travaux ultérieurs pourraient s'inspirer. À l'inverse, d'autres travaux sur les réseaux non structurés, sur lesquels repose FrodoKEM, renforcent la confiance dans la difficulté des problèmes sous-jacents. L'ANSSI ajoute qu'il est probable que certains mécanismes actuels perdent en sécurité, du fait d'un ordinateur quantique suffisamment puissant, de progrès de l'intelligence artificielle, de travaux académiques, ou d'une combinaison des trois. C'est la phrase la plus structurante de l'avis : l'IA est désormais citée comme facteur de risque à part entière pour la cryptanalyse, à côté du quantique.

Sur les recommandations, trois idées reviennent. La première est l'hybridation : combiner des mécanismes cryptographiques éprouvés avec des mécanismes post-quantiques standardisés, afin d'éviter qu'une régression de sécurité sur une famille d'algorithmes ne compromette l'ensemble et de diversifier les hypothèses de sécurité. La deuxième est la crypto-agilité, que l'agence juge plus importante que jamais : la capacité de modifier les mécanismes cryptographiques d'un équipement ou d'un système pendant sa durée de vie, sans le reconstruire. La troisième est de prioriser la transition, de choisir les paramètres au plus haut niveau de sécurité et de privilégier des standards reposant sur des problèmes difficiles variés.

Sur le calendrier, l'ANSSI indique que la prise en compte de la menace quantique sera exigée dans ses exigences de qualification à partir de fin 2027 pour les produits les plus critiques, puis en 2028 pour les autres. Elle recommande la migration de l'ensemble des systèmes sensibles vers la cryptographie post-quantique d'ici fin 2030 et estime qu'au-delà, aucun système ou produit dépourvu de mécanismes post-quantiques ne devrait plus être déployé.

## Quel est le statut juridique de cet avis ?

C'est la question que se pose tout juriste ou auditeur. L'avis de l'ANSSI n'est pas une loi et ne crée pas, à lui seul, une obligation générale applicable à toute entreprise. Ses dates de qualification concernent le processus de qualification des produits par l'agence, distinct de la recommandation générale de migration pour 2030. En revanche, il éclaire l'interprétation de textes qui, eux, sont contraignants.

Le premier est l'article 32 du RGPD. Il impose au responsable de traitement et au sous-traitant de mettre en œuvre des mesures techniques et organisationnelles appropriées pour garantir un niveau de sécurité adapté au risque, en tenant compte de l'état des connaissances, des coûts de mise en œuvre et de la nature du traitement. Le texte cite expressément, parmi les mesures possibles, la pseudonymisation et le chiffrement des données à caractère personnel, ainsi que l'évaluation régulière de l'efficacité des mesures. Il ne prescrit aucun algorithme : c'est précisément pourquoi les référentiels techniques des autorités nationales deviennent des repères pour apprécier ce qui est « approprié ». La notion d'état des connaissances est dynamique : un chiffrement jugé suffisant hier peut ne plus l'être demain.

Le second est la directive NIS2 (UE) 2022/2555, dont l'article 21 impose aux entités essentielles et importantes des mesures de gestion des risques de cybersécurité, parmi lesquelles des politiques et procédures relatives à l'utilisation de la cryptographie et, le cas échéant, du chiffrement. Là encore, le texte fixe une obligation de moyens proportionnée au risque, non une technologie. Un avis de l'ANSSI sur la cryptographie est donc un élément concret de preuve de ce qu'est une politique cryptographique raisonnable en 2026.

## Un cas d'école : le risque « harvest now, decrypt later »

La logique du calendrier est celle du risque de capture différée : un attaquant peut collecter aujourd'hui des communications chiffrées et les déchiffrer plus tard, lorsque les capacités quantiques ou cryptanalytiques auront progressé. Pour des données dont la confidentialité doit durer dix ou vingt ans (santé, identité, secrets industriels, données d'État), l'échéance pertinente n'est donc pas la date de l'attaque, mais la date de la collecte. C'est ce qui justifie une migration anticipée et l'hybridation : si le composant post-quantique se révélait faible, le composant classique continue de protéger contre les attaques actuelles, et inversement.

## L'angle des financements publics

Le 4 décembre 2026, un communiqué du ministère de l'Économie, publié sous le nom d'Anne Le Hénanff, annonce 200 M€ supplémentaires au titre de France 2030 : 130 M€ pour l'intelligence artificielle appliquée à la cybersécurité (centres d'opérations de cyberdéfense largement automatisés, recherche de vulnérabilités logicielles par IA, sécurisation des chaînes de développement à l'ère de l'IA) et 70 M€ pour la filière française, les technologies souveraines et la résilience. Le plan inclut aussi la recherche sur la cryptographie post-quantique et avancée, et deux appels à projets publiés le jour même, dont l'un sur la sécurisation des chaînes de développement logiciel et la cryptographie avancée. Le communiqué se présente comme la continuité de la Stratégie nationale de cybersécurité 2026-2030 et ne cite ni NIS2 ni la loi résilience.

## Enjeux

Premier enjeu : la preuve. En cas d'incident ou de contrôle, une organisation qui ignore une recommandation publique de l'autorité nationale de cybersécurité aura plus de mal à démontrer le caractère approprié de ses mesures. Deuxième enjeu : l'inventaire. On ne migre pas ce qu'on ne connaît pas : bibliothèques TLS, PKI, VPN, IPsec, signatures de code, firmwares, équipements industriels à longue durée de vie. Troisième enjeu : la crypto-agilité comme exigence d'architecture, qui touche les API, les formats de certificats, la taille des clés et des signatures et les limites de latence. Quatrième enjeu : la place de l'IA, désormais outil à la fois offensif (cryptanalyse, recherche de vulnérabilités) et défensif (SOC automatisés), ce qui intéresse directement le consultant en automatisation. Cinquième enjeu : la sobriété de l'interprétation. L'avis ne dit pas que les standards actuels sont cassés ; il dit le contraire à court terme et recommande de se préparer.

## Références

Avis de l'ANSSI du 4 décembre 2026 (cyber.gouv.fr) ; communiqué du ministère de l'Économie du 4 décembre 2026 (n° 1286) ; règlement (UE) 2016/679, article 32 ; directive (UE) 2022/2555, article 21 ; standards FIPS 203, FIPS 204, Falcon (FN-DSA) et ISO/IEC 18033-2 (FrodoKEM), cités par l'avis.

## Angles de lecture pour NotebookLM (à coller dans « Personnaliser » de l'Audio Overview)

Choisissez un seul angle selon ce que vous voulez approfondir.

**Angle 1 — Audit offensif de la crypto-agilité.** Concentre-toi sur les points de contrôle techniques qu'un auditeur offensif vérifierait : inventaire des algorithmes (TLS, PKI, VPN, IPsec, signatures), possibilité de changer d'algorithme sans refonte, négociation de suites hybrides, risques de downgrade. Explique comment transformer l'avis de l'ANSSI en checklist d'audit.

**Angle 2 — Architecture et API.** Explique l'impact de la migration post-quantique sur l'architecture des plateformes web : taille des certificats et signatures, handshake TLS hybride, gestion des clés, API de KMS et HSM, compatibilité des clients. Discute les compromis de latence et de déploiement progressif.

**Angle 3 — Comparaison avec les autres régimes.** Compare la logique « mesures appropriées à l'état des connaissances » du RGPD art. 32 avec NIS2 art. 21 et avec les obligations bancaires de DORA déjà traitées dans le dépôt (module du 3 décembre) : qui apprécie le niveau, quelles preuves, quels risques de sanction.

**Angle 4 — Veille réglementaire automatisée.** Imagine comment automatiser la veille sur les avis ANSSI, les standards NIST et les appels à projets France 2030 : sources à surveiller, extraction de dates et d'exigences, alertes et tableau de suivi des échéances 2027, 2028 et 2030 pour un cabinet de conseil.

**Angle 5 — Prospective sur l'IA et la cryptanalyse.** Discute les scénarios à cinq ans : IA comme outil de cryptanalyse, évolution des exigences de qualification, éventuelle traduction en obligations légales, contentieux sur la notion d'état de l'art, et opportunités de marché pour les consultants en cybersécurité offensive et en automatisation.
