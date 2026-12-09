# Portfolio — Enzo Morelli

Portfolio professionnel d'Enzo Morelli, étudiant en 3e année de **BUT GEII** (parcours *Électricité et Maîtrise de l'Énergie*) à l'IUT de Tarbes et alternant chez **RTE** (Toulouse).

## Déploiement sur GitHub & Vercel

1. Créer un dépôt GitHub (ou pousser les modifications sur votre dépôt existant) :
   ```bash
   git init
   git add .
   git commit -m "Mise à jour portfolio BUT3 avec alternance RTE et animations"
   git push -u origin main
   ```
2. Importer le dépôt sur [vercel.com](https://vercel.com)
3. **Framework Preset** : `Other` (site statique HTML/CSS/JS)
4. **Root Directory** : `./`
5. Cliquer sur **Deploy**.

## Structure du projet

```text
portfolio-main/
├── index.html             # Accueil, Parcours, Projets, Compétences, Activités (avec Médiathèques), Contact
├── alternance-stage.html  # Page dédiée Alternance (RTE) & Stage (Enedis) avec Médiathèques
├── projet-robot.html      # Fiche détaillée du projet Robot Mobile S2 (avec liens vidéos)
├── style.css              # Charte graphique bleu électrique / émeraude, responsive & animations
├── script.js              # Réseau électrique animé (Canvas), Médiathèques, Lightbox, modales, carrousel
├── vercel.json            # Configuration Vercel (cleanUrls, cache des images, en-têtes sécurité)
└── images/                # Photos personnelles et vidéos
```
