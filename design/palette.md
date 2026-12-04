# Palette de l'app

## Version actuelle — structure « Sobre » + couleurs « Chaleureuses »

Après les premiers essais, l'app en gris ardoise paraissait trop neutre et froide. J'ai gardé la **structure** du design Sobre (liste lisible, prix alignés à droite, 4 destinations visibles sur téléphone) et repris les **couleurs et les polices** de la maquette [`02-chaleureuse.png`](maquettes/02-chaleureuse.png) : fond ivoire, accent terracotta. Le brief demande « une seule couleur d'accent » et « pas de couleurs fluo » : c'est respecté.

Ces valeurs sont copiées telles quelles dans le `:root` de [`style.css`](../style.css). Contrastes calculés avec la formule WCAG (la même que WebAIM).

| Rôle | Hex | Contraste | Variable CSS |
|---|---|---|---|
| Fond (ivoire) | `#FBF6EE` | — | `--fond` |
| Texte | `#2B211A` | 14,62:1 sur le fond | `--encre` |
| Texte atténué | `#6B5B4D` | 6,05:1 sur le fond | `--attenue` |
| Accent terracotta (boutons, prix) | `#B0462A` | 5,20:1 sur le fond · texte blanc dessus 5,59:1 | `--accent` |
| Accent doux (puces, bandeau) | `#F6E4D6` | texte foncé dessus 12,72:1 | `--accent-doux` |
| Bordure des champs | `#9C8B7C` | 3,05:1 (seuil UI 3:1) | `--bordure-champ` |
| Succès | `#2F6B4F` | 6,29:1 sur blanc | `--succes` |
| Erreur | `#9A3324` | 7,31:1 sur blanc | `--erreur` |
| Filet | `#EADFD2` | décoratif | `--filet` |

### Couleurs « photo » par type de voyage

Il n'y a pas de vraies photos : chaque destination a un bloc coloré en dégradé, avec l'icône SVG de son type en blanc. Le texte blanc est posé sur la partie foncée du dégradé.

| Type | Dégradé | Texte blanc sur la partie foncée |
|---|---|---|
| Plage | `#F2C98B` → `#1E7F8C` | 4,70:1 |
| Montagne | `#B9D2D4` → `#3F5E6E` | 6,91:1 |
| Ville | `#F2A65A` → `#A9452B` | 5,88:1 |
| Nature | `#CFE0A4` → `#3D7048` | 5,82:1 |

## Polices (Google Fonts, 2 maximum)

- **Titres et noms de destination :** Fraunces — serif chaleureux de la maquette Chaleureuse.
- **Texte, boutons, prix :** Karla — lisible en petit sur téléphone.

## Première version (Sobre, abandonnée)

Fond `#FAFAF8`, texte `#1B1B1A`, atténué `#5C5C56`, accent ardoise `#3B4A57`, polices Instrument Serif + Inter. Voir [`contraste.md`](contraste.md).
