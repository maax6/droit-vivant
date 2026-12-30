# Marquer les contenus générés par IA : ce que l'AI Act exige depuis le 2 décembre 2026

## Le contexte : pourquoi marquer ?

Les images, voix et vidéos produites par l'intelligence artificielle sont devenues assez réalistes pour tromper un public non averti. Le règlement européen sur l'IA, l'AI Act (règlement (UE) 2024/1689), répond à ce risque par une logique de transparence plutôt que d'interdiction : on ne défend pas de générer un contenu, on exige que son origine puisse être reconnue. L'article 50 rassemble ces obligations. Il distingue quatre situations : informer une personne qu'elle dialogue avec une IA ; marquer les contenus synthétiques ; informer les personnes exposées à certains systèmes de reconnaissance des émotions ou de catégorisation biométrique ; et étiqueter les deepfakes ainsi que certains textes d'intérêt public générés par IA. Ce module se concentre sur le deuxième point, le marquage, prévu à l'article 50, paragraphe 2.

## Ce que dit la règle

Selon l'article 50, § 2, les fournisseurs de systèmes d'IA, y compris d'IA à usage général, qui génèrent du contenu synthétique audio, image, vidéo ou texte doivent veiller à ce que les sorties soient marquées dans un format lisible par machine et détectables comme générées ou manipulées artificiellement. Les solutions techniques doivent être, selon les termes repris par la Commission, efficaces, interopérables, robustes et fiables, dans la mesure où cela est techniquement possible. Deux exceptions sont prévues : les systèmes qui n'ont qu'une fonction d'assistance à l'édition standard ou ne modifient pas substantiellement les données fournies, et les systèmes autorisés par la loi à détecter ou poursuivre des infractions pénales.

Le point juridique important est la répartition des rôles. Le fournisseur, c'est-à-dire l'entreprise qui développe ou met sur le marché l'outil, porte l'obligation de marquage. Le déployeur, c'est-à-dire celui qui utilise l'outil pour produire et publier du contenu, porte l'obligation d'étiquetage visible des deepfakes (article 50, § 4). La marque lisible par machine est donc la brique technique qui rend possible les étiquettes que verront les utilisateurs.

## Le calendrier : du 2 août au 2 décembre 2026

L'article 50 s'applique depuis le 2 août 2026. Quelques jours avant cette date, le règlement (UE) 2026/1744 du 8 juillet 2026, dit « omnibus numérique sur l'IA », est entré en vigueur le 27 juillet. Il a surtout reporté les obligations des systèmes à haut risque au 2 décembre 2027, mais il a aussi créé une règle ciblée pour le marquage : les systèmes d'IA générative déjà mis sur le marché avant le 2 août 2026 disposent d'un délai de quatre mois, jusqu'au 2 décembre 2026, pour se mettre en conformité avec l'article 50, § 2. Les autres obligations de transparence, comme l'étiquetage des deepfakes, ne bénéficient pas de ce sursis. Les contenus générés avant le 2 août 2026 n'ont pas à être marqués rétroactivement, selon la Commission.

Depuis le 2 décembre 2026, plus aucun fournisseur ne peut donc invoquer le sursis. Le même jour est entrée en application l'interdiction des systèmes d'IA produisant des images intimes non consenties, sujet traité dans un module précédent du dépôt (11 décembre 2026).

## Les outils : code de bonnes pratiques et lignes directrices

La Commission a publié en juin 2026 un code de bonnes pratiques sur la transparence des contenus générés par IA, préparé par des experts indépendants avec l'Office de l'IA. Les fournisseurs qui le signent bénéficient d'une voie plus simple pour démontrer leur conformité ; la presse mentionne environ 180 signataires. Des lignes directrices, publiées à l'EUR-Lex (référence 52026XC06005), précisent le champ d'application. Parmi les techniques citées figurent les filigranes, l'identification par métadonnées, les méthodes cryptographiques de preuve d'origine, la journalisation et les empreintes.

## Le cas concret : ce qui s'est passé le 2 décembre

Selon la Banque des Territoires (4 décembre 2026), les grands acteurs ont tenu l'échéance : Google et Anthropic marquaient déjà leurs contenus, OpenAI a généralisé le marquage le 2 décembre, et Mistral l'a annoncé le même jour. Ces informations viennent de la presse et n'ont pas été vérifiées sur les annonces d'origine. Le même article note une limite essentielle : le marquage de texte, fondé sur une empreinte liée au vocabulaire, résiste au copier-coller, alors que les métadonnées indiquant qu'une image est issue d'une IA sont souvent effacées lors de la publication sur les réseaux sociaux. Autrement dit, la marque existe, mais sa survie dépend du support.

Cette tension est le cœur du sujet pour un chercheur en sécurité. Une marque lisible par machine est un contrôle de sécurité, et comme tout contrôle, elle a un modèle d'adversaire. Un attaquant peut supprimer les métadonnées, recompresser ou recadrer une image, passer une vidéo par un transcodage, paraphraser un texte, ou à l'inverse apposer une fausse marque sur un contenu authentique pour le discréditer. Le texte de l'AI Act reconnaît cette difficulté en demandant des solutions robustes « dans la mesure du techniquement possible » : l'obligation est une obligation de moyens exigeants, non une garantie d'infalsifiabilité.

## Sanctions et contrôle

Les obligations de transparence du fournisseur relèvent, selon mon rappel de l'article 99, § 4, du palier d'amende de 15 millions d'euros ou 3 % du chiffre d'affaires mondial annuel ; ce plafond est à confirmer sur le texte consolidé. Le contrôle de l'article 50 revient en principe aux autorités nationales de surveillance du marché ; l'autorité française compétente n'a pas été confirmée lors de la rédaction. Aucun manquement ni sanction n'a été rapporté à ce jour.

## Les enjeux

Trois enjeux se dégagent. D'abord l'interopérabilité : une marque propriétaire que seul son émetteur sait lire protège peu l'utilisateur final ; d'où l'intérêt de standards communs et de détecteurs capables de lire plusieurs marques. Ensuite la robustesse : plus la marque est discrète, moins elle perturbe l'usage, mais plus elle est fragile. Enfin la responsabilité en cascade : un fournisseur peut marquer correctement et un déployeur oublier d'étiqueter un deepfake, ou l'inverse ; la détection automatisée devient alors un prérequis pour les plateformes qui diffusent des contenus tiers.

Ce module est pédagogique et ne constitue pas un conseil juridique personnalisé. Références principales : règlement (UE) 2024/1689, art. 50 et 99 ; règlement (UE) 2026/1744 ; page de la Commission « Transparency obligations under Article 50 of the AI Act » ; code de bonnes pratiques sur la transparence des contenus générés par IA ; Banque des Territoires, 4 décembre 2026.

## Angles de lecture pour NotebookLM (à coller dans « Personnaliser » de l'Audio Overview)

Choisissez l'angle qui correspond à votre besoin et collez-le tel quel dans le champ de personnalisation.

**Angle 1 — Modèle d'adversaire du marquage.** Traitez le marquage comme un contrôle de sécurité : listez les attaques de suppression, de falsification et de contournement (métadonnées effacées, recompression, paraphrase, fausse marque) et ce que « robuste dans la mesure du techniquement possible » signifie concrètement. Discutez comment un auditeur offensif testerait la résilience d'une marque.

**Angle 2 — Audit de conformité technique.** Construisez une grille de points de contrôle pour auditer un fournisseur d'IA générative au titre de l'article 50, § 2 : formats de marque, détection publique, interopérabilité, documentation, exceptions. Indiquez quelles preuves un consultant pourrait demander et automatiser.

**Angle 3 — Architecture et chaîne de diffusion.** Décrivez où la marque est insérée et perdue dans la chaîne (génération, API, export, réseau social, CDN, capture d'écran) et quelles API ou outils de détection existent. Expliquez la différence entre marquer, détecter et étiqueter, et qui en est responsable.

**Angle 4 — Comparaison avec les autres régimes du dépôt.** Comparez cette obligation de transparence avec l'interdiction de la nudification (module du 11 décembre), les sanctions NIS2 (module du 26 décembre) et le régime de sanctions du RGPD : paliers d'amendes, autorités, logique préventive ou répressive.

**Angle 5 — Prospective et veille automatisée.** Projetez les prochaines étapes (haut risque au 2 décembre 2027, éventuelles premières décisions de contrôle, évolutions du code de bonnes pratiques) et proposez un pipeline de veille automatisée pour suivre les publications de la Commission, de l'Office de l'IA et des autorités nationales.
