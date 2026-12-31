# DESIGN.md — Contrat de Direction Artistique (Portfolio Pol Lamothe)

Ce fichier est la source de vérité visuelle et éditoriale du projet. Tout skill de conception ou d'audit doit le lire **avant** de proposer ou juger une modification.

---

## 1. Objectif du site (réalité métier)
- **Propriétaire** : Pol Lamothe, étudiant ingénieur informatique à Polytech Nantes (options Réseaux & Parallélisme).
- **Cible prioritaire** : décrocher un **stage ingénieur de 13+ semaines entre le 30 avril et début octobre 2027** dans trois domaines :
  1. Backend / Systèmes distribués & Cloud
  2. Systèmes / Parallélisme / Bas niveau
  3. IA / Data
- **Règles de contenu non négociables** :
  - **Véracité stricte** : uniquement des faits issus du CV (`public/CV.pdf`), du code ou fournis par Pol. Zéro métrique inventée.
  - **Stages NDA-safe** : valoriser l'architecture et les défis techniques à haut niveau sans exposer d'éléments confidentiels.
  - **Pas de mini-démos gadgets embarquées** : les projets interactifs ont déjà leurs sites dédiés (`pollamothe.fr/IA`, `Collision-Simulator`, `polyride`, `Laurelin`). Distinguer clairement démos live vs dépôts GitHub.
  - **Photo personnelle** : reste masquée (`me_transparent.png` non affichée).
  - **Crédit designer** : toujours conserver le lien vers **Théo Friant** dans le footer.

---

## 2. Signatures humaines protégées (DA de Théo Friant — NE PAS APLATIR)
L'identité du site repose sur une DA chaleureuse, graphique et expressive créée par Théo Friant. Toute évolution doit **s'inscrire dans ce langage** et ne jamais le remplacer par un template SaaS sombre/minimaliste générique :

- **Fond actif (validé)** :
  - Dégradé fixe bordeaux → terracotta (`rgba(88, 31, 37, 1)` → `rgba(149, 57, 32, 1)` avec voile bleu subtil à gauche) dans `public/css/background.css`.
- **Palette signature** :
  - Crème display : `#FFE2AA` (titres `Climate Crisis`, accents, repères).
  - Color-blocking chaud : corail `#FF8C6C`, saumon `#FF7C77`, rose `#FF6E7B`.
  - Panneaux chauds dans `Parcours` : terracotta `rgba(199, 107, 82, 0.4)` (`Formation`) et bordeaux `rgb(117, 41, 49)` (`Experience`) dans un conteneur sombre arrondi (`rgba(0,0,0,.4)`).
- **Typographie signature** :
  - Display : `Climate Crisis` (nom `LAMOTHE` en dégradé `#FFE2AA`, titres de sections `h1`).
  - Prénom Hero : `HelveticaNeue` UltraLight (`POL`).
  - Corps & UI : `Sansation` (ne pas remplacer par `Inter`/`Roboto` ni ajouter une 3e police monospace décorative).
- **Silhouettes graphiques emblématiques à respecter** :
  - `Header` : pilule flottante sombre avec bulle coulissante blanche translucide (`.bubble`).
  - `Landing` : composition `POL` / `LAMOTHE` + double bouton encapsulé `#buttonWrapper` + bloc social `#linkWrapper` + orbes crème.
  - `Activities` : 3 blocs color-blocked (`#FF8C6C`, `#FF7C77`, `#FF6E7B`) traversés par le bandeau sombre `#activitesDeco` + reflet diagonal au survol.
  - `Compétences` : barre horizontale corail `#FF7C77` (`.elementDecoration`) qui traverse derrière les pastilles sombres translucides + tiret `#FFE2AA` à côté des titres de catégorie.
  - `Projects` & `BeyondCode` : pastilles corail chaleureuses et cartes visuelles riches.

---

## 3. Direction retenue : Option 1 — Instrument Analogique & Schémas Vivants
- **Touche tech subtile et authentique** : exprimer la profondeur d'ingénierie (Réseaux, Parallélisme, Systèmes distribués, IA) par une matérialité **analogique, optique et chaude** intégrée aux formes organiques et à la palette de Théo Friant (`#FFE2AA`, `#FF8C6C`, `#FF7C77`, `#FF6E7B`, bordeaux/terracotta), sans jamais basculer dans le thème « terminal cyberpunk » ou « SaaS IA ».
- **Hero (`Landing`)** : remplacer l'espace laissé vacant par la photo masquée par un instrument algorithmique circulaire chaud (`src/components/QuadtreeInstrument.vue` : simulation 2D temps réel de partitionnement spatial Quadtree et collisions élastiques amorties) posé sur les orbes crème de Théo.
- **Passes suivantes** : schémas d'architecture SVG chauds dépliables sur les stages clés (`KodeMed AG`, `Mieres IT`), hiérarchisation des projets phares vs dépôts/démos live, et couplage compétences ↔ réalisations.
- **Qualité technique & lisibilité** : contrastes WCAG AA (`>= 4.5:1`), mobile `390px` sans overflow, images optimisées, accessibilité clavier/reduced-motion.

---

## 4. Liste noire absolue (AI Slop interdit sur ce projet)
- Refaire tout le site d'un coup (toujours **une section à la fois**).
- Aplatir les blocs colorés de Théo (`Parcours`, `Compétences`, `Activities`) en listes plates à filets gris ou en cartes dark-glass uniformes `1px solid rgba(255,255,255,0.1)`.
- Pastilles `LIVE` pulsantes, kickers `ALL CAPS` au-dessus des `h2`, numérotation décorative `01 / 02 / 03`, flèches SVG animées en boucle, cartes « Engineering Snapshot » style SaaS.
- Prose marketing artificielle (*« solutions innovantes et scalables »*, répétition mécanique *Problème / Solution / Impact* sur chaque carte).
- Dégradés violet/indigo/cyan ou texte secondaire gris neutre délavé (`#888` non harmonisé aux tons chauds).
