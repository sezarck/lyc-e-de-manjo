# Lycée de Manjo - Site Web Institutionnel

Un site web moderne, responsive et fonctionnel pour le Lycée de Manjo, école d'enseignement générale, développé en HTML, CSS et JavaScript pur.

## Contexte
Le Lycée de Manjo est un établissement d'enseignement général offrant une éducation de qualité avec des infrastructures modernes et une équipe pédagogique expérimentée. Ce site web présente toutes les facettes de l'établissement : ses installations, son équipe, ses événements culturels et ses formations.

## Fonctionnalités

### Caractéristiques Principales
- **Design Responsive** : Adapté pour mobile, tablette et desktop
- **Navigation Interactive** : Menu hamburger pour mobile avec animations fluides
- **Slider d'Images** : Carousel automatique avec contrôles manuels dans la section hero
- **Animations Modernes** : Effets de scroll, transitions et micro-interactions
- **Formulaires Fonctionnels** : Contact et newsletter avec validation
- **Statistiques Animées** : Compteurs animés pour les chiffres clés
- **Accessibilité** : Support clavier et lecteurs d'écran

### Sections du Site
1. **Accueil** : Hero section avec slider d'images
2. **Statistiques** : Chiffres clés animés
3. **Présentation** : Cartes détaillées avec fonctionnalités
4. **Infrastructures** : Salles et équipements (informatique, permanence, professeurs, proviseur)
5. **Équipe Pédagogique** : Présentation des enseignants avec photos et expériences
6. **Événements** : Vie culturelle (fête de fin d'année, soirée culturelle, défilé du 11 février)
7. **Formations** : Système d'onglets pour différentes filières
8. **Actualités** : Cartes d'actualités avec images
9. **Vie Scolaire** : Activités et services
10. **Contact** : Formulaire de contact et coordonnées

## Structure des Fichiers

```
lycée de manjo/
|-- index.html          # Page principale
|-- styles.css          # Styles CSS avec design responsive
|-- script.js            # Fonctionnalités JavaScript
|-- images/              # Dossier des images
|   |-- logo-lycee.png
|   |-- lycee-exterieur.jpg
|   |-- salle-classe.jpg
|   |-- laboratoire.jpg
|   |-- foire-metiers.jpg
|   |-- resultats-examen.jpg
|   |-- nouveau-laboratoire.jpg
|   |-- salle-informatique.jpg    # Salle d'informatique
|   |-- salle-permanence.jpg     # Salle de permanence
|   |-- salle-professeurs.jpg     # Salle des professeurs
|   |-- bureau-proviseur.jpg      # Bureau du proviseur
|   |-- enseignant-1.jpg          # Professeur de Mathématiques
|   |-- enseignant-2.jpg          # Professeure de Français
|   |-- enseignant-3.jpg          # Professeur de Physique-Chimie
|   |-- enseignant-4.jpg          # Professeure d'Histoire-Géographie
|   |-- fete-fin-annee.jpg        # Fête de fin d'année
|   |-- soiree-culturelle.jpg     # Soirée culturelle
|   |-- defile-11-fevrier.jpg     # Défilé du 11 février
|-- README.md            # Documentation
```

## Technologies Utilisées

### Frontend
- **HTML5** : Sémantique moderne et accessibilité
- **CSS3** : 
  - Variables CSS pour thématisation
  - Flexbox et Grid pour layouts
  - Animations et transitions
  - Media queries pour responsive design
- **JavaScript Vanilla** :
  - ES6+ features
  - DOM manipulation
  - Event handling
  - Local Storage (optionnel)

### Design et UX
- **Typography** : Google Fonts (Roboto + Montserrat)
- **Color Scheme** : Palette moderne avec variables CSS
- **Micro-interactions** : Hover effects, animations de scroll
- **Performance** : Code optimisé et minifiable

## Personnalisation

### Images
Remplacez les images placeholder dans le dossier `images/` :

#### Images principales :
- `logo-lycee.png` : Logo du lycée (150x60px recommandé)
- `lycee-exterieur.jpg` : Photo extérieure du lycée
- `salle-classe.jpg` : Salle de classe moderne
- `laboratoire.jpg` : Laboratoire scientifique
- `foire-metiers.jpg` : Événement carrière
- `resultats-examen.jpg` : Cérémonie de remise des diplômes
- `nouveau-laboratoire.jpg` : Nouvelles installations

#### Infrastructures :
- `salle-informatique.jpg` : Salle d'informatique avec postes modernes
- `salle-permanence.jpg` : Espace d'étude et de travail personnel
- `salle-professeurs.jpg` : Salle de travail pour les enseignants
- `bureau-proviseur.jpg` : Bureau administratif principal

#### Équipe pédagogique :
- `enseignant-1.jpg` : Dr. Jean Pierre Mvondo (Mathématiques)
- `enseignant-2.jpg` : Mme Marie Claire Ngo (Français)
- `enseignant-3.jpg` : M. Albert Tchoumi (Physique-Chimie)
- `enseignant-4.jpg` : Mme Sophie Etoa (Histoire-Géographie)

#### Événements :
- `fete-fin-annee.jpg` : Célébration de fin d'année scolaire
- `soiree-culturelle.jpg` : Spectacle et exposition culturelle
- `defile-11-fevrier.jpg` : Défilé de la Journée de la Jeunesse

### Couleurs
Modifiez les variables CSS dans `styles.css` :
```css
:root {
    --primary-color: #2563eb;      /* Bleu principal */
    --secondary-color: #10b981;    /* Vert secondaire */
    --accent-color: #f59e0b;       /* Orange accent */
    /* ... autres variables */
}
```

### Contenu
- Modifiez le texte dans `index.html`
- Ajoutez/supprimez des actualités
- Personnalisez les informations de contact
- Adaptez les formations proposées

## Fonctionnalités JavaScript

### Slider Automatique
- Défilement toutes les 5 secondes
- Pause au survol
- Contrôles manuels

### Navigation
- Menu mobile animé
- Scroll smooth
- Navigation active selon la position

### Formulaires
- Validation côté client
- Messages d'erreur animés
- Notifications de succès

### Animations
- Compteurs animés pour statistiques
- Effet parallax sur hero
- Fade-in au scroll

## Performance et Optimisation

### Optimisations Implémentées
- Images avec lazy loading
- CSS optimisé avec variables
- JavaScript non-bloquant
- Animations hardware-accelerated

### Bonnes Pratiques
- Code sémantique HTML5
- Accessibilité WCAG
- SEO optimisé
- Mobile-first design

## Déploiement

### Développement Local
```bash
# Serveur de développement local
python -m http.server 8000
# Ou
npx serve .
```

### Production
1. Minifier CSS et JavaScript
2. Optimiser les images
3. Configurer le cache
4. Déployer sur serveur web

## Compatibilité

### Navigateurs Supportés
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Appareils
- Mobile : 320px - 768px
- Tablet : 768px - 1024px  
- Desktop : 1024px+

## Maintenance

### Mises à Jour Régulières
- Contenu des actualités
- Informations de contact
- Photos des événements
- Statistiques de l'établissement

### Sécurité
- Validation des formulaires
- Protection contre XSS
- HTTPS recommandé

## Support

Pour toute question ou modification :
- Vérifier la structure des fichiers
- Consulter les commentaires dans le code
- Tester sur différents navigateurs

---

**Développé avec HTML5, CSS3 et JavaScript Vanilla**
**Design Responsive et Moderne**
