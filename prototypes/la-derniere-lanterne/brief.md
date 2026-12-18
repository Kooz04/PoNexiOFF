# Game Brief: La Dernière Lanterne

## In your words
Survivors-like
1. Sensation : Pitch 1
2. Look : Choisit mais beau
3. Difficulté : habituel
4. Tranche ou test : Habituel
After play: Je veux que se soit beaucoup plus réaliste vrai herbe vrai homme vrai bête et hud plus esthétique
After play: Je suis sur ipad (jouer au doigt)

**Pitch:** Seul avec ta lanterne au cœur d'une nuit qui grouille de créatures, tu tiens jusqu'à l'aube pendant que ta lumière devient une arme de plus en plus redoutable.

**Genre:** survivors-like

**Controls:** ZQSD / WASD ou flèches pour se déplacer ; les armes tirent seules ; clic ou 1-2-3 pour choisir une amélioration ; Échap pour la pause. Sur tablette : un doigt glissé n'importe où fait un joystick, on touche les cartes, boutons pause et muet en haut à droite. *(guessed)*

**Question:** Est-ce que se faufiler dans une horde qui grossit, en assemblant sa propre build, tient en haleine pendant une partie de 8 minutes ? *(guessed)*

**Hooks:** La lanterne : sa lumière repousse et blesse les ombres, et chaque amélioration agrandit ou transforme ce halo. Le monde n'existe que là où tu éclaires. *(inferred (strong))*

**Intent:** payoff builds *(provisional)*

## Look and references
- Look : réaliste et peint, en 2D vue de dessus trois-quarts. Une vraie prairie : des milliers de brins d'herbe, terre, trèfle, fleurs sauvages, rochers moussus, fougères, buissons, champignons, troncs couchés, herbes hautes qui ondulent. Un vrai homme (barbe, chapeau de feutre, long manteau de laine, lanterne de laiton tenue à bout de bras) et de vraies bêtes peintes de profil avec pelage, écailles et marche animée. La nuit est d'un bleu de lune ; seul le halo chaud (ambre, or) de la lanterne rend les couleurs, et les yeux des bêtes brillent dans le noir. Les gemmes d'XP brillent en cyan. Signature : le halo vacille et grandit à chaque niveau, et la nuit pâlit vers l'aube. Chaque figure est dessinée : pas d'emoji, pas de simples cercles.
- HUD : laque sombre et filets d'or, typographie à empattements ; médaillon de niveau, barres de vie et d'expérience vitrées, arc de la nuit de la lune au soleil, cartes d'amélioration ornées.
- References : 20 Minutes Till Dawn (le clair-obscur et la lisibilité), Vampire Survivors (la boucle de montée en puissance). *(provisional)*
- View : 2D · Camera : vue de dessus, centrée sur le joueur, sur un champ qui défile. *(provisional)*

## First minute
Le gardien apparaît dans son halo, et deux ou trois rats noirs approchent depuis le noir. Il suffit de bouger : la lanterne lance d'elle-même des éclats sur l'ennemi le plus proche. Les bêtes tombent et lâchent des gemmes cyan qui filent vers toi. Vers 30 à 40 secondes, premier niveau : la horde se fige et trois cartes s'affichent (nouvelle arme ou amélioration). Ton choix apparaît aussitôt à l'écran, avec une lame de lumière en plus ou un halo plus large. *(guessed)*

## Challenge
Vers 1 minute arrivent les premiers loups (rapides, ils prennent à revers), puis vers 3 minutes les ours (coriaces), puis vers 4:30 les cobras cracheurs (venin à distance). La foule s'épaissit chaque minute. À 8 minutes, l'aube arrive avec la Bête du Gévaudan, qui charge et appelle des loups. Si ta vie tombe à zéro, la partie est perdue et tu relances aussitôt. L'or ramassé reste acquis pour les améliorations permanentes. *(provisional)*

## Core loop
- Se déplacer pour esquiver pendant que les armes frappent seules
- Ramasser les gemmes, monter de niveau, choisir une arme ou une amélioration
- La horde grossit pour suivre ta build, et tu deviens plus fort qu'elle… ou tu tombes
- Mort ou victoire : dépenser l'or en bonus permanents, puis relancer

## Goal & fail state
- Survivre 8 minutes jusqu'à l'aube et vaincre le boss *(provisional)*
- La partie s'arrête quand la vie tombe à zéro *(provisional)*

## Features
- [x] Un champ nocturne qui défile et le halo de lumière
- [x] Des armes automatiques : éclats de lanterne, lames orbitales, onde de choc, chaînes de flammes *(guessed)*
- [x] Le choix d'amélioration à chaque niveau : 1 parmi 3, quelques emplacements, des armes qui montent de niveau
- [x] Une évolution : une arme au niveau max plus le bon objet passif donnent une arme plus forte, avec la recette affichée
- [x] 4 bêtes, chacune avec un comportement différent : rat noir (lent), loup gris (rapide), ours brun (coriace), cobra cracheur (venin), plus la Bête du Gévaudan à l'aube
- [x] Des gemmes aimantées et une horde qui grossit minute par minute
- [x] Le chrono de la nuit vers l'aube, le niveau et la vie toujours à l'écran
- [x] De l'or pour de petites améliorations permanentes, sauvegardées

## Keep
-

## Avoid
-

## Out of scope
- Plusieurs personnages et plusieurs cartes : grow it
- Un livre d'évolutions et de déblocages : grow it
- Un coffre à récompenses multiples : change it after play
- Deux joueurs sur un écran : change it after play
- Des parties quotidiennes et des classements en ligne : needs a server

## Build order
1. La tranche : une nuit complète de 8 minutes, avec les armes auto, les montées de niveau, 4 ennemis, le boss à l'aube et la mort qui relance
2. L'évolution d'arme et la boutique d'or permanente

---
**Kill condition:** si se déplacer dans la horde reste ennuyeux après deux réglages. *(guessed)*

**Who it's for / what they feel:** les joueurs solo qui veulent la montée de puissance d'un « bullet heaven » dans une partie courte et belle. *(guessed)*

**Games you love / don't:** —
