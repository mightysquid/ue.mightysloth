#!/usr/bin/env python3
"""
Script pour populer la base de données avec des données de test réalistes
"""

import asyncio
import sys
import os
from datetime import datetime, timedelta
import random

# Ajouter le chemin du backend au sys.path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from motor.motor_asyncio import AsyncIOMotorClient
import uuid

# Configuration de la base de données
MONGO_URL = "mongodb://localhost:27017/ue_showcase"

async def populate_demo_data():
    client = AsyncIOMotorClient(MONGO_URL)
    db = client.ue_showcase
    
    print("🚀 Population de la base de données avec des données de test...")
    
    # Vider les collections existantes
    await db.blog_posts.delete_many({})
    await db.fab_plugins.delete_many({})
    await db.games.delete_many({})
    
    # === POSTS DE BLOG ===
    blog_posts = [
        {
            "id": str(uuid.uuid4()),
            "title": "Les nouveautés d'Unreal Engine 5.3",
            "excerpt": "Découvrez les dernières fonctionnalités d'UE5.3 : améliorations de Nanite, nouvelles features de Lumen et outils de développement optimisés.",
            "content": """# Les nouveautés d'Unreal Engine 5.3

Unreal Engine 5.3 apporte des améliorations significatives qui révolutionnent le développement de jeux. Voici un aperçu des principales nouveautés.

## Améliorations de Nanite

Le système de géométrie virtualisée Nanite bénéficie de nouvelles optimisations :

- **Support amélioré des animations** : Nanite supporte maintenant les mesh animés avec de meilleures performances
- **Optimisations mémoire** : Réduction de 30% de l'utilisation mémoire sur les scènes complexes
- **Support des matériaux avancés** : Meilleure compatibilité avec les shaders personnalisés

## Lumen : Éclairage global révolutionnaire

Les mises à jour de Lumen incluent :

- **Ray Tracing hybride** : Combinaison intelligente entre ray tracing hardware et software
- **Réflections améliorées** : Qualité des réflections indirectes grandement améliorée
- **Performance mobile** : Optimisations pour les plateformes mobiles haut de gamme

## Nouveaux outils de développement

### Blueprint Improvements

- **Visual Scripting amélioré** : Interface plus intuitive avec suggestions automatiques
- **Debugging tools** : Nouveaux outils de débogage pour les Blueprints complexes
- **Performance profiling** : Analyse des performances intégrée

### World Partition 2.0

- **Streaming optimisé** : Chargement des niveaux plus fluide
- **Collaboration améliorée** : Meilleurs outils pour le travail en équipe
- **Support des mondes proceduraux** : Génération de contenu à la volée

## Conclusion

UE5.3 confirme la position d'Unreal Engine comme leader dans la création de mondes virtuels. Ces améliorations ouvrent de nouvelles possibilités créatives tout en simplifiant le processus de développement.""",
            "featured_image": None,
            "tags": ["UE5", "Nanite", "Lumen", "News"],
            "published": True,
            "created_at": datetime.utcnow() - timedelta(days=2),
            "updated_at": datetime.utcnow() - timedelta(days=2)
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Créer des matériaux PBR réalistes dans UE5",
            "excerpt": "Guide complet pour maîtriser la création de matériaux PBR (Physically Based Rendering) dans Unreal Engine 5 avec des exemples pratiques.",
            "content": """# Créer des matériaux PBR réalistes dans UE5

Le Physically Based Rendering (PBR) est la clé pour obtenir des matériaux photoréalistes dans Unreal Engine 5. Ce guide vous explique tout.

## Comprendre les bases du PBR

Le PBR simule la façon dont la lumière interagit avec les surfaces dans le monde réel.

### Les textures essentielles

- **Albedo (Base Color)** : La couleur de base du matériau
- **Normal** : Les détails de surface et micro-reliefs
- **Roughness** : Contrôle la rugosité/brillance
- **Metallic** : Détermine si c'est un métal ou un diélectrique
- **AO (Ambient Occlusion)** : Les ombres dans les creux

## Création d'un matériau métallique

```cpp
// Exemple de paramètres pour l'acier
Base Color: RGB(0.7, 0.7, 0.8)
Metallic: 1.0
Roughness: 0.2
```

### Techniques avancées

- **Layered Materials** : Superposition de plusieurs matériaux
- **Material Functions** : Réutilisation de composants
- **Dynamic Materials** : Changement de paramètres à l'exécution

## Optimisations performance

- **Texture Streaming** : Chargement adaptatif des textures
- **LOD Materials** : Simplification selon la distance
- **Mobile Optimization** : Adaptations pour les plateformes mobiles

La maîtrise des matériaux PBR est essentielle pour créer des expériences visuelles convaincantes.""",
            "featured_image": None,
            "tags": ["UE5", "Materials", "PBR", "Graphics", "Tutorial"],
            "published": True,
            "created_at": datetime.utcnow() - timedelta(days=5),
            "updated_at": datetime.utcnow() - timedelta(days=5)
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Optimisation des performances en VR avec UE5",
            "excerpt": "Techniques essentielles pour maintenir 90 FPS en réalité virtuelle avec Unreal Engine 5 : de l'occlusion culling aux optimisations de rendu.",
            "content": """# Optimisation des performances en VR avec UE5

La VR demande des performances constantes de 90 FPS minimum. Voici comment y parvenir avec UE5.

## Défis spécifiques à la VR

### Frame Rate critique
- **90 FPS minimum** pour éviter le motion sickness
- **Rendu stéréoscopique** : double le coût de rendu
- **Latence minimale** : < 20ms motion-to-photon

## Techniques d'optimisation

### Occlusion Culling
```cpp
// Configuration pour VR
r.DefaultFeature.OcclusionCulling = 1
r.OcclusionCulling.MinScreenRadiusForEarlyZPass = 0.01
```

### Forward Rendering
- **Meilleure performance VR** que le deferred rendering
- **Support natif des multi-samples**
- **Éclairage limité mais optimisé**

### Foveated Rendering
- **Réduction de résolution** en périphérie
- **Gain de performance** jusqu'à 40%
- **Support natif** avec les casques compatibles

## Optimisations spécifiques

### Geometry
- **LOD agressif** : simplification précoce
- **Mesh merging** : réduction des draw calls
- **Nanite en VR** : utilisation modérée

### Lighting
- **Lightmaps statiques** privilégiées
- **Lumen avec précaution** : coût élevé en VR
- **Point lights limités** : maximum 4-6 par zone

### Post-processing
- **Minimal PP stack** pour VR
- **MSAA** plutôt que TAA
- **Tone mapping optimisé**

Les optimisations VR demandent des compromis créatifs, mais le résultat en vaut la peine !""",
            "featured_image": None,
            "tags": ["UE5", "VR", "Performance", "Optimization"],
            "published": True,
            "created_at": datetime.utcnow() - timedelta(days=8),
            "updated_at": datetime.utcnow() - timedelta(days=8)
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Intégration de l'IA dans les jeux UE5",
            "excerpt": "Découvrez comment intégrer des systèmes d'intelligence artificielle modernes dans vos jeux Unreal Engine 5 avec les derniers outils.",
            "content": """# Intégration de l'IA dans les jeux UE5

L'intelligence artificielle révolutionne le game design. Voici comment l'intégrer dans UE5.

## Types d'IA en jeu vidéo

### IA comportementale
- **Behavior Trees** : Logique de décision des NPCs
- **State Machines** : Gestion des états des personnages
- **Crowd Simulation** : Comportement de masse

### IA générative
- **Procédural Content** : Génération automatique de contenu
- **Narrative AI** : Dialogues dynamiques
- **Level Generation** : Création de niveaux procéduraux

## Outils UE5 pour l'IA

### Behavior Trees
```cpp
// Exemple de structure Behavior Tree
Root
├── Selector
│   ├── Sequence (Combat)
│   │   ├── CanSeePlayer
│   │   └── AttackPlayer
│   └── Sequence (Patrol)
│       ├── MoveToWaypoint
│       └── WaitAtPoint
```

### Mass Entity
- **Simulation de masse** : milliers d'entités
- **Performance optimisée** : système ECS
- **Behaviors complexes** : comportements émergents

### ML-Agents Integration
- **Machine Learning** : apprentissage par renforcement
- **Training en jeu** : amélioration continue
- **Adaptation au joueur** : difficulté dynamique

## Cas d'usage avancés

### NPCs adaptatifs
- **Apprentissage des patterns** du joueur
- **Personnalité évolutive**
- **Réactions contextuelles**

### Génération procédurale
- **Quêtes dynamiques**
- **Environnements uniques**
- **Balancing automatique**

L'IA ouvre des possibilités infinies pour créer des expériences de jeu uniques et personnalisées.""",
            "featured_image": None,
            "tags": ["UE5", "AI", "Machine Learning", "Game Design"],
            "published": True,
            "created_at": datetime.utcnow() - timedelta(days=12),
            "updated_at": datetime.utcnow() - timedelta(days=12)
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Blueprint vs C++ : Quand utiliser quoi ?",
            "excerpt": "Comparaison détaillée entre Blueprint et C++ dans UE5 : avantages, inconvénients et meilleures pratiques pour chaque approche.",
            "content": """# Blueprint vs C++ : Quand utiliser quoi ?

Le choix entre Blueprint et C++ dans UE5 dépend du contexte. Analysons les deux approches.

## Blueprint : Visual Scripting

### Avantages
- **Accessibilité** : Pas besoin de connaître la programmation
- **Rapidité de prototypage** : Tests d'idées ultra-rapides
- **Visualisation** : Logique visible et compréhensible
- **Integration native** : Parfaite intégration avec l'éditeur

### Inconvénients
- **Performance** : Plus lent que C++ natif
- **Complexité limitée** : Difficile pour la logique très complexe
- **Versioning** : Plus difficile avec les outils de contrôle de version
- **Debugging** : Outils de debug moins avancés

## C++ : Performance native

### Avantages
- **Performance maximale** : Vitesse d'exécution optimale
- **Flexibilité totale** : Accès à toutes les fonctionnalités du moteur
- **Debugging avancé** : Outils professionnels
- **Scalabilité** : Idéal pour les gros projets

### Inconvénients
- **Courbe d'apprentissage** : Expertise technique requise
- **Temps de compilation** : Cycles de développement plus longs
- **Complexité** : Setup et maintenance plus complexes

## Approche hybride recommandée

### C++ pour :
- **Core systems** : Gameplay fondamental
- **Performance-critical** : Calculs intensifs
- **Engine extensions** : Nouvelles fonctionnalités
- **Third-party integration** : Librairies externes

### Blueprint pour :
- **UI/UX** : Interfaces utilisateur
- **Level scripting** : Événements de niveau
- **Prototyping** : Tests rapides d'idées
- **Designer tools** : Outils pour les non-programmeurs

## Workflow optimal

1. **Prototypage en Blueprint** : Test rapide des concepts
2. **Identification des bottlenecks** : Profiling des performances
3. **Conversion selective en C++** : Optimisation ciblée
4. **Interface Blueprint** : Exposition des paramètres

## Exemple pratique

```cpp
// C++ - Système de base
UCLASS(BlueprintType)
class MYGAME_API AWeapon : public AActor
{
    GENERATED_BODY()
    
    UPROPERTY(BlueprintReadWrite)
    float Damage = 100.0f;
    
    UFUNCTION(BlueprintCallable)
    void Fire();
};
```

Le Blueprint hérite et personnalise sans toucher au code C++.

La clé est de jouer sur les forces de chaque approche !""",
            "featured_image": None,
            "tags": ["UE5", "Blueprint", "C++", "Programming", "Best Practices"],
            "published": False,  # Draft
            "created_at": datetime.utcnow() - timedelta(days=1),
            "updated_at": datetime.utcnow() - timedelta(days=1)
        }
    ]
    
    # === PLUGINS FAB ===
    fab_plugins = [
        {
            "id": str(uuid.uuid4()),
            "name": "Advanced Material Toolkit Pro",
            "description": "Collection complète d'outils pour créer des matériaux PBR réalistes avec plus de 200 presets prêts à l'emploi et des shaders personnalisés.",
            "fab_url": "https://www.fab.com/listings/advanced-material-toolkit-pro",
            "version": "3.2.1",
            "price": "$49.99",
            "images": [],
            "category": "Materials",
            "tags": ["Materials", "PBR", "Shaders", "Tools", "Artist-Friendly"],
            "created_at": datetime.utcnow() - timedelta(days=30)
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Procedural City Generator",
            "description": "Générez des villes entières procéduralement avec des routes intelligentes, bâtiments modulaires et système de traffic intégré pour vos jeux open-world.",
            "fab_url": "https://www.fab.com/listings/procedural-city-generator",
            "version": "2.8.0",
            "price": "$79.99",
            "images": [],
            "category": "Environment",
            "tags": ["Procedural", "Cities", "Open World", "Architecture", "Roads"],
            "created_at": datetime.utcnow() - timedelta(days=45)
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Cinematic Camera Suite",
            "description": "Système de caméras cinématographiques avec dolly tracks, grue virtuelle, focus pulling automatique et 50+ presets de mouvements professionnels.",
            "fab_url": "https://www.fab.com/listings/cinematic-camera-suite",
            "version": "1.9.5",
            "price": "$34.99",
            "images": [],
            "category": "Animation",
            "tags": ["Camera", "Cinematography", "Animation", "Film", "Sequencer"],
            "created_at": datetime.utcnow() - timedelta(days=20)
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Multiplayer Framework Advanced",
            "description": "Framework complet pour jeux multijoueurs avec anti-cheat intégré, synchronisation optimisée et support jusqu'à 100 joueurs simultanés.",
            "fab_url": "https://www.fab.com/listings/multiplayer-framework-advanced",
            "version": "4.1.2",
            "price": "$129.99",
            "images": [],
            "category": "Networking",
            "tags": ["Multiplayer", "Networking", "Anti-Cheat", "Server", "MMO"],
            "created_at": datetime.utcnow() - timedelta(days=60)
        },
        {
            "id": str(uuid.uuid4()),
            "name": "VFX Particle Library Ultimate",
            "description": "Plus de 500 effets de particules haute qualité : explosions, magie, feu, eau, fumée avec système de customisation avancé et support Niagara.",
            "fab_url": "https://www.fab.com/listings/vfx-particle-library-ultimate",
            "version": "2.3.7",
            "price": "$59.99",
            "images": [],
            "category": "VFX",
            "tags": ["Particles", "VFX", "Niagara", "Magic", "Explosions"],
            "created_at": datetime.utcnow() - timedelta(days=15)
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Smart AI Behavior Trees",
            "description": "Collection d'arbres de comportement IA prêts à l'emploi avec patterns avancés : combat tactique, exploration, sociale, survie et plus encore.",
            "fab_url": "https://www.fab.com/listings/smart-ai-behavior-trees",
            "version": "1.5.3",
            "price": "Free",
            "images": [],
            "category": "AI",
            "tags": ["AI", "Behavior Trees", "NPCs", "Game Logic", "Free"],
            "created_at": datetime.utcnow() - timedelta(days=10)
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Blueprint Utility Library",
            "description": "Plus de 200 fonctions Blueprint utilitaires pour accélérer votre développement : math avancées, string manipulation, file I/O, et debugging tools.",
            "fab_url": "https://www.fab.com/listings/blueprint-utility-library",
            "version": "3.0.1",
            "price": "$24.99",
            "images": [],
            "category": "Development Tools",
            "tags": ["Blueprint", "Utilities", "Development", "Productivity", "Tools"],
            "created_at": datetime.utcnow() - timedelta(days=25)
        }
    ]
    
    # === JEUX ===
    games = [
        {
            "id": str(uuid.uuid4()),
            "title": "Neon Depths",
            "description": "Plongez dans un monde cyberpunk sous-marin où la technologie et la nature se mélangent dans une aventure narrative immersive.",
            "long_description": """# Neon Depths - Cyberpunk Aquatique

**Neon Depths** est un jeu d'aventure narratif qui se déroule dans un futur dystopique où l'humanité a colonisé les fonds marins après une catastrophe écologique.

## Histoire

L'année 2087. Les océans ont monté, engloutissant la plupart des terres émergées. L'humanité survit dans des cités sous-marines éclairées au néon, où les corporations contrôlent chaque bulle d'air.

Vous incarnez **Maya Chen**, une plongeuse récupératrice qui découvre un secret enfoui dans les ruines de l'ancien monde. Cette découverte va déclencher une chaîne d'événements qui pourrait changer le sort de l'humanité.

## Gameplay

### Exploration sous-marine
- **Plongée libre** dans des environnements vastes et détaillés
- **Gestion de l'oxygène** : planifiez vos explorations
- **Découverte de secrets** cachés dans les épaves

### Système de dialogue avancé
- **Choix narratifs** qui impactent l'histoire
- **Relations dynamiques** avec les PNJs
- **Multiples fins** basées sur vos décisions

### Technologie hybride
- **Augmentations cybernétiques** pour améliorer vos capacités
- **Hacking sous-marin** : piratez les systèmes anciens
- **Bio-technologie** : symbiose avec la faune marine

## Univers visuel

### Direction artistique
- **Esthétique cyberpunk** mélangée à l'organique
- **Éclairage néon** contrastant avec les profondeurs sombres
- **Faune mutante** : créatures hybrides technologie/nature

### Environnements
- **Cités sous-marines** : architecture verticale impressionnante
- **Ruines englouties** : vestiges de l'ancien monde
- **Abysses mystérieuses** : zones inexplorées pleines de dangers

## Développement technique

### Moteur UE5
- **Nanite** pour les détails géométriques des environnements
- **Lumen** pour l'éclairage dynamique sous l'eau
- **Niagara** pour les effets de bulles et particules aquatiques

### Innovations
- **Physique des fluides** : simulation réaliste de l'eau
- **Audio spatial 3D** : immersion sonore totale
- **Ray Tracing** : réflections et caustiques réalistes

Le jeu sortira en Early Access en 2024, avec la version complète prévue pour 2025.""",
            "genre": "Cyberpunk Adventure",
            "status": "In Development",
            "featured_image": None,
            "screenshots": [],
            "videos": [],
            "assets_3d": [],
            "development_images": [],
            "technologies": ["UE5", "Nanite", "Lumen", "Niagara", "Ray Tracing", "C++", "Blueprint"],
            "created_at": datetime.utcnow() - timedelta(days=180),
            "updated_at": datetime.utcnow() - timedelta(days=5)
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Crystal Guardians",
            "description": "RPG fantastique où vous collectez et fusionnez des cristaux magiques pour protéger un monde en péril contre les forces des ténèbres.",
            "long_description": """# Crystal Guardians - RPG Fantastique

Un RPG d'action-aventure où la magie des cristaux rencontre un système de combat tactique innovant.

## Concept de base

Dans le monde d'**Aethermoor**, les cristaux magiques sont la source de toute vie et magie. Quand les **Ombres du Néant** commencent à corrompre ces cristaux, vous devez devenir un Gardien pour sauver le monde.

## Système de cristaux unique

### Collection et fusion
- **150+ types de cristaux** différents à découvrir
- **Système de fusion** : combinez les cristaux pour créer de nouveaux pouvoirs
- **Évolution** : les cristaux gagnent en puissance avec l'utilisation

### Magie dynamique
- **Combinaisons infinies** : mélangez feu, glace, foudre, terre, etc.
- **Effets environnementaux** : vos sorts affectent le monde
- **Crafting magique** : créez vos propres sorts uniques

## Monde ouvert à explorer

### Régions diverses
- **Forêts cristallines** : arbres de gemme et créatures lumineuses
- **Déserts de sable magique** : tempêtes de cristaux et oasis enchantées
- **Montagnes flottantes** : îles suspendues par la magie
- **Abysses corrompues** : terres désolées infectées par les Ombres

### Écosystème vivant
- **Cycle jour/nuit** magique affectant les cristaux
- **Saisons magiques** : quatre saisons aux effets uniques
- **Faune cristalline** : créatures symbiotiques avec les gemmes

## Combat tactique

### Système hybride temps réel/tour par tour
- **Positionnement stratégique** sur un grid hexagonal
- **Combos élémentaires** : chaînez les attaques pour plus de dégâts
- **Transformation de terrain** : modifiez l'environnement avec vos sorts

### Boss épiques
- **Gardiens corrompus** : anciens protecteurs devenus ennemis
- **Élémentaires géants** : créatures de cristal pur
- **Seigneurs des Ombres** : antagonistes principaux avec mécaniques uniques

## Développement et release

**Status actuel :** Version Alpha disponible pour les testeurs
**Release prévue :** T2 2024
**Plateformes :** PC, PlayStation 5, Xbox Series X/S""",
            "genre": "Fantasy RPG",
            "status": "In Development",
            "featured_image": None,
            "screenshots": [],
            "videos": [],
            "assets_3d": [],
            "development_images": [],
            "technologies": ["UE5", "World Partition", "Mass Entity", "Chaos Physics", "MetaSounds"],
            "created_at": datetime.utcnow() - timedelta(days=120),
            "updated_at": datetime.utcnow() - timedelta(days=3)
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Velocity Racers",
            "description": "Course futuriste anti-gravité avec des véhicules customisables, des pistes verticales défiant la gravité et un mode multijoueur jusqu'à 20 joueurs.",
            "long_description": """# Velocity Racers - Racing Anti-Gravité

L'évolution ultime du racing game avec des véhicules qui défient les lois de la physique !

## Vision du jeu

**Velocity Racers** repousse les limites du genre racing en proposant des courses dans des environnements impossibles où les véhicules anti-gravité peuvent rouler sur n'importe quelle surface.

## Mécaniques de course révolutionnaires

### Système anti-gravité
- **360° de liberté** : roulez sur les murs et plafonds
- **Boosts gravitationnels** : utilisez la gravité comme accélérateur
- **Transitions fluides** : passages automatiques entre les surfaces

### Customisation avancée
- **Chassis modulaires** : 50+ composants à mélanger
- **Moteurs anti-grav** : 8 technologies différentes
- **Skins procéduraux** : générateur de livrées unique
- **Performance tuning** : ajustez chaque paramètre

## Modes de jeu

### Carrière Solo
- **World Tour** : 15 planètes, 60 circuits uniques
- **Histoire immersive** : devenez champion galactique
- **Défis techniques** : maîtrisez toutes les mécaniques

### Multijoueur compétitif
- **Matchmaking ranked** : grimpez les leagues
- **Tournois communautaires** : événements réguliers
- **Team Racing** : courses 3v3 tactiques

### Mode Créateur
- **Éditeur de pistes** : créez vos circuits impossibles
- **Workshop intégré** : partagez avec la communauté
- **Outils pro** : système de scripting pour événements

## Environnements spectaculaires

### Planètes uniques
- **Neo Tokyo 2087** : mégalopole cyberpunk verticale
- **Crystal Caves** : grottes de cristal aux reflets hypnotiques
- **Solar Station** : plateforme spatiale avec gravité variable
- **Jungle Mech** : forêt robotique aux pièges mécaniques

### Effets visuels
- **Particules Niagara** : traînées et effets de vitesse
- **Ray Tracing** : réflections parfaites sur les véhicules
- **HDR lighting** : éclairage cinématographique

## Status de développement

**Phase actuelle :** Beta fermée en cours
**Sortie prévue :** Q4 2024
**Plateformes :** PC (Steam), PS5, Xbox Series X/S
**Cross-play :** Oui, entre toutes les plateformes""",
            "genre": "Futuristic Racing",
            "status": "Released",
            "featured_image": None,
            "screenshots": [],
            "videos": [],
            "assets_3d": [],
            "development_images": [],
            "technologies": ["UE5", "Chaos Physics", "Niagara", "Ray Tracing", "Online Subsystem"],
            "created_at": datetime.utcnow() - timedelta(days=300),
            "updated_at": datetime.utcnow() - timedelta(days=30)
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Mystic Forge",
            "description": "Simulateur d'alchimie et de crafting où vous découvrez des recettes secrètes, gérez votre atelier magique et commercez avec des créatures fantastiques.",
            "long_description": """# Mystic Forge - L'Art de l'Alchimie

Devenez maître alchimiste dans ce simulateur de crafting magique unique !

## Le concept

Dans **Mystic Forge**, vous héritez de l'atelier d'alchimie de votre grand-père. Découvrez les secrets de la transmutation, créez des potions miraculeuses et bâtissez un empire commercial magique.

## Système d'alchimie profond

### Découverte expérimentale
- **1000+ ingrédients** aux propriétés uniques
- **Expérimentation libre** : mélangez tout pour découvrir
- **Journal d'alchimie** : notez vos découvertes
- **Accidents magiques** : les échecs ont des conséquences amusantes

### Processus complexes
- **Distillation** : purifiez vos essences
- **Fermentation** : laissez le temps agir
- **Transmutation** : changez la nature des matériaux
- **Enchantement** : insufflez de la magie

## Gestion d'atelier

### Upgrade et expansion
- **Équipements magiques** : alambics, fourneaux, cristaux
- **Automatisation** : golems assistants pour les tâches répétitives
- **Sécurité** : protégez vos secrets des concurrents
- **Décoration** : personnalisez votre espace

### Commerce et relations
- **NPCs uniques** : chaque client a ses préférences
- **Quêtes de commande** : réalisez des potions sur mesure
- **Marché fluctuant** : prix qui évoluent selon l'offre/demande
- **Réputation** : votre renommée influence vos opportunités

## Monde magique vivant

### Exploration d'ingrédients
- **Forêt enchantée** : champignons luminescents et herbes rares
- **Mines magiques** : métaux précieux et cristaux de mana
- **Marécages mystiques** : ingrédients dangereux mais puissants
- **Ruines anciennes** : artéfacts d'alchimistes légendaires

### Créatures fantastiques
- **Dragons** : écailles et souffle pour potions puissantes  
- **Fées** : poudre magique et bénédictions
- **Élémentaires** : essences pures des éléments
- **Licornes** : cornes pour potions de guérison ultime

## Mécaniques innovantes

### Saisons magiques
- **Ingrédients saisonniers** : certaines plantes n'apparaissent qu'en période spécifique
- **Potions temporaires** : effets qui changent selon l'heure
- **Événements magiques** : éclipses et alignements planétaires

### Système de guildes
- **Guilde des Alchimistes** : partagez vos découvertes
- **Compétitions** : concours de création de potions
- **Collaborations** : recherches en groupe sur des formules légendaires

**État :** Concept avancé, pré-production en cours
**Date prévue :** 2025
**Public :** Fans de crafting et simulation""",
            "genre": "Crafting Simulation",
            "status": "Concept",
            "featured_image": None,
            "screenshots": [],
            "videos": [],
            "assets_3d": [],
            "development_images": [],
            "technologies": ["UE5", "Blueprint", "Procedural Generation", "UI/UMG"],
            "created_at": datetime.utcnow() - timedelta(days=60),
            "updated_at": datetime.utcnow() - timedelta(days=10)
        }
    ]
    
    # Insérer les données
    await db.blog_posts.insert_many(blog_posts)
    await db.fab_plugins.insert_many(fab_plugins)
    await db.games.insert_many(games)
    
    print(f"✅ {len(blog_posts)} posts de blog ajoutés")
    print(f"✅ {len(fab_plugins)} plugins FAB ajoutés")
    print(f"✅ {len(games)} jeux ajoutés")
    
    # Statistiques
    print("\n📊 Statistiques des données :")
    print(f"- Blog posts publiés : {len([p for p in blog_posts if p['published']])}")
    print(f"- Blog posts en draft : {len([p for p in blog_posts if not p['published']])}")
    print(f"- Plugins gratuits : {len([p for p in fab_plugins if p['price'] == 'Free'])}")
    print(f"- Jeux released : {len([g for g in games if g['status'] == 'Released'])}")
    print(f"- Jeux en développement : {len([g for g in games if g['status'] == 'In Development'])}")
    
    print("\n🎉 Base de données populée avec succès !")

if __name__ == "__main__":
    asyncio.run(populate_demo_data())