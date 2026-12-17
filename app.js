// Système de données pour l'application "Sur le chemin du Dev"

const STORAGE_KEY = 'surlchemin.progression';
const STORAGE_VERSION = 1;

// Base de données des ressources d'apprentissage
const ressources = {
    moocs: [
        {
            nom: "OpenClassrooms - Apprenez à coder avec JavaScript",
            url: "https://openclassrooms.com/fr/courses/7696886-apprenez-a-programmer-avec-javascript",
            niveau: "débutant",
            durée: "20h",
            prix: "gratuit/premium",
            description: "Formation complète pour débuter en JavaScript avec des projets pratiques",
            technologies: ["JavaScript", "HTML", "CSS"]
        },
        {
            nom: "FreeCodeCamp - Responsive Web Design",
            url: "https://www.freecodecamp.org/learn/responsive-web-design/",
            niveau: "débutant",
            durée: "300h",
            prix: "gratuit",
            description: "Certification complète en développement web responsive",
            technologies: ["HTML", "CSS", "Flexbox", "Grid"]
        },
        {
            nom: "Codecademy - Full-Stack Engineer",
            url: "https://www.codecademy.com/learn/paths/full-stack-engineer-career-path",
            niveau: "débutant à avancé",
            durée: "400h",
            prix: "premium",
            description: "Parcours complet pour devenir développeur full-stack",
            technologies: ["JavaScript", "Node.js", "React", "Express", "SQL"]
        },
        {
            nom: "edX - Introduction to Computer Science (CS50)",
            url: "https://www.edx.org/course/introduction-computer-science-harvardx-cs50x",
            niveau: "débutant",
            durée: "100h",
            prix: "gratuit",
            description: "Cours mythique d'Harvard pour comprendre les bases de l'informatique",
            technologies: ["C", "Python", "JavaScript", "Algorithmique"]
        },
        {
            nom: "Full Stack Open - Université d'Helsinki",
            url: "https://fullstackopen.com/fr",
            niveau: "intermédiaire",
            durée: "60h",
            prix: "gratuit",
            description: "Cours complet sur le développement web moderne avec React, Node.js, Express et MongoDB",
            technologies: ["JavaScript", "React", "Node.js", "Express", "MongoDB"]
        },
        {
            nom: "React - Le Guide Complet (Udemy)",
            url: "https://www.udemy.com/course/react-complet/",
            niveau: "intermédiaire",
            durée: "50h",
            prix: "premium",
            description: "Maîtrisez React, Redux, Next.js et l'écosystème React moderne",
            technologies: ["JavaScript", "React", "Redux", "Next.js"]
        },
        {
            nom: "You Don't Know JS - Kyle Simpson",
            url: "https://github.com/getify/You-Dont-Know-JS",
            niveau: "avancé",
            durée: "40h",
            prix: "gratuit",
            description: "Approfondissement des mécanismes internes de JavaScript (scope, closures, this, prototypes)",
            technologies: ["JavaScript", "Approfondissement"]
        },
        {
            nom: "Designing Data-Intensive Applications",
            url: "https://dataintensive.net/",
            niveau: "avancé",
            durée: "80h",
            prix: "premium/livre",
            description: "Référence sur l'architecture de systèmes distribués et les bases de données à grande échelle",
            technologies: ["Architecture", "Systèmes distribués", "Bases de données"]
        }
    ],

    documentation: [
        {
            nom: "MDN Web Docs",
            url: "https://developer.mozilla.org/fr/",
            description: "La référence ultime pour le développement web",
            technologies: ["HTML", "CSS", "JavaScript", "APIs Web"]
        },
        {
            nom: "W3Schools",
            url: "https://www.w3schools.com/",
            description: "Tutoriels et références pour les technologies web",
            technologies: ["HTML", "CSS", "JavaScript", "PHP", "Python"]
        }
    ],
    
    youtube: [
        {
            nom: "Grafikart",
            url: "https://www.youtube.com/user/grafikarttv",
            description: "Tutoriels français sur le développement web",
            spécialités: ["PHP", "JavaScript", "Vue.js", "Laravel"]
        },
        {
            nom: "The Net Ninja",
            url: "https://www.youtube.com/channel/UCW5YeuERMmlnqo4oq8vwUpg",
            description: "Tutoriels en anglais, très pédagogiques",
            spécialités: ["JavaScript", "React", "Vue.js", "Node.js"]
        }
    ],

    outils: [
        {
            nom: "Visual Studio Code",
            url: "https://code.visualstudio.com/",
            description: "Éditeur de code extensible avec un vaste écosystème d'extensions",
            technologies: ["Éditeur", "Windows", "macOS", "Linux"]
        },
        {
            nom: "Firefox Developer Tools",
            url: "https://developer.mozilla.org/fr/docs/Tools",
            description: "Outils de débogage et d'inspection intégrés au navigateur",
            technologies: ["Débogage", "Navigateur", "Performance"]
        },
        {
            nom: "Font Awesome",
            url: "https://fontawesome.com/",
            description: "Bibliothèque d'icônes pour enrichir les interfaces web",
            technologies: ["Icônes", "UI", "CSS"]
        },
        {
            nom: "Google Fonts",
            url: "https://fonts.google.com/",
            description: "Catalogue de polices gratuites pour le web",
            technologies: ["Typographie", "Polices", "Web"]
        }
    ]
};

// Base de données des analogies pédagogiques
const analogies = {
    html: {
        titre: "HTML = La Structure d'une Maison",
        description: "Imaginez construire une maison...",
        analogie: "HTML, c'est comme construire la structure d'une maison. Les balises <div> sont comme les pièces, <h1> comme les panneaux indicateurs, et <p> comme les meubles dans chaque pièce.",
        exemple: `
&lt;html&gt; <!-- La maison entière -->
  &lt;head&gt; <!-- Le grenier (informations cachées) -->
  &lt;body&gt; <!-- L'espace habitable -->
    &lt;h1&gt;Salon&lt;/h1&gt; <!-- Panneau "Salon" -->
    &lt;p&gt;Voici le canapé&lt;/p&gt; <!-- Le mobilier -->
  &lt;/body&gt;
&lt;/html&gt;
        `,
        niveauDifficulte: 1
    },
    
    css: {
        titre: "CSS = La Décoration de la Maison",
        description: "Une fois la structure construite...",
        analogie: "CSS, c'est comme décorer votre maison. Vous choisissez les couleurs des murs (background-color), la taille des meubles (width, height), et où les placer (position, margin).",
        exemple: `
.salon {
  background-color: #f0f0f0; /* Peinture beige */
  width: 300px; /* Largeur de la pièce */
  padding: 20px; /* Espace autour des meubles */
}
        `,
        niveauDifficulte: 2
    },
    
    javascript: {
        titre: "JavaScript = L'Électricité de la Maison",
        description: "Maintenant, donnons vie à notre maison...",
        analogie: "JavaScript, c'est comme l'installation électrique. Il permet aux interrupteurs (boutons) d'allumer les lumières (animations), aux portes de s'ouvrir automatiquement (événements), et aux appareils de fonctionner (logique).",
        exemple: `
// Un interrupteur qui allume/éteint la lumière
function toggleLumiere() {
  const lumiere = document.getElementById('salon');
  if (lumiere.classList.contains('allumee')) {
    lumiere.classList.remove('allumee'); // Éteindre
  } else {
    lumiere.classList.add('allumee'); // Allumer
  }
}
        `,
        niveauDifficulte: 3
    },
    
    variables: {
        titre: "Variables = Boîtes Étiquetées",
        description: "En programmation, on a besoin de stocker des informations...",
        analogie: "Une variable, c'est comme une boîte avec une étiquette. L'étiquette, c'est le nom de la variable, et à l'intérieur vous mettez votre valeur (nombre, texte, etc.).",
        exemple: `
let boiteNom = "Alice"; // Boîte étiquetée "boiteNom" contenant "Alice"
let boiteAge = 25; // Boîte étiquetée "boiteAge" contenant 25
let boiteEstEtudiante = true; // Boîte contenant vrai/faux
        `,
        niveauDifficulte: 1
    },
    
    fonctions: {
        titre: "Fonctions = Recettes de Cuisine",
        description: "Parfois, on veut répéter les mêmes actions...",
        analogie: "Une fonction, c'est comme une recette de cuisine. Vous donnez les ingrédients (paramètres), suivez les étapes (code), et obtenez un plat (résultat).",
        exemple: `
function faireGateau(farine, sucre, oeufs) {
  // Étapes de la recette
  let melange = farine + sucre + oeufs;
  let gateau = cuire(melange);
  return gateau; // Le plat final
}

// Utiliser la recette
let monGateau = faireGateau("2 tasses", "1 tasse", "3 oeufs");
        `,
        niveauDifficulte: 2
    }
};

// Parcours d'apprentissage structurés
const parcours = {
    debutant: {
        titre: "Débutant Complet",
        description: "Vous n'avez jamais codé ? Parfait !",
        dureeEstimee: "6-12 mois",
        etapes: [
            {
                nom: "Comprendre l'informatique",
                duree: "2 semaines",
                ressources: ["CS50 Introduction", "Analogies de base"],
                competences: ["Logique informatique", "Algorithmes simples"]
            },
            {
                nom: "HTML - Votre première page web",
                duree: "3 semaines",
                ressources: ["OpenClassrooms HTML", "MDN HTML"],
                competences: ["Structure HTML", "Balises de base", "Formulaires"]
            },
            {
                nom: "CSS - Rendre ça beau",
                duree: "4 semaines", 
                ressources: ["OpenClassrooms CSS", "Flexbox Froggy"],
                competences: ["Styles CSS", "Mise en page", "Responsive design"]
            },
            {
                nom: "JavaScript - Donner vie aux pages",
                duree: "8 semaines",
                ressources: ["OpenClassrooms JavaScript", "FreeCodeCamp"],
                competences: ["Variables", "Fonctions", "Événements", "DOM"]
            }
        ]
    },
    
    reconversion: {
        titre: "Reconversion Professionnelle",
        description: "Changer de carrière vers la tech",
        dureeEstimee: "12-18 mois",
        etapes: [
            {
                nom: "Bases solides",
                duree: "3 mois",
                ressources: ["Formation intensive", "Bootcamp en ligne"],
                competences: ["HTML/CSS/JS", "Logique de programmation"]
            },
            {
                nom: "Spécialisation",
                duree: "6 mois", 
                ressources: ["Projets pratiques", "Framework moderne"],
                competences: ["React ou Vue.js", "Base de données", "APIs"]
            },
            {
                nom: "Portfolio et emploi",
                duree: "3 mois",
                ressources: ["Projets personnels", "Réseau professionnel"],
                competences: ["Portfolio", "Entretiens techniques", "Git"]
            }
        ]
    }
};

// Système de progression et badges
const badges = {
    "premiere-balise": {
        nom: "Première Balise",
        description: "Créé votre première page HTML",
        icone: '<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
        condition: "Compléter l'exercice HTML de base"
    },

    "artiste-css": {
        nom: "Artiste CSS",
        description: "Maîtrisé les styles CSS",
        icone: '<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
        condition: "Styliser 5 pages différentes"
    },

    "ninja-javascript": {
        nom: "Ninja JavaScript",
        description: "Créé votre première fonction interactive",
        icone: '<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/></svg>',
        condition: "Créer une fonction avec événements"
    },

    "responsive-master": {
        nom: "Responsive Master",
        description: "Adapter un site en responsive (mobile + desktop)",
        icone: '<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
        condition: "Adapter un site en responsive (mobile + desktop)"
    },

    "maitre-apis": {
        nom: "Maître des APIs",
        description: "Intégrer une API externe dans un projet",
        icone: '<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.51 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/><path d="M12 12c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>',
        condition: "Intégrer une API externe dans un projet"
    },

    "deployeur-pro": {
        nom: "Déployeur Pro",
        description: "Déployer un projet en ligne",
        icone: '<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/></svg>',
        condition: "Déployer un projet en ligne"
    }
};

function migrerAnciennesCles() {
    try {
        ['badges', 'progression'].forEach(function (key) {
            if (localStorage.getItem(key) !== null) {
                localStorage.removeItem(key);
                console.log('Ancienne clé localStorage supprimée :', key);
            }
        });
    } catch (error) {
        console.warn('Impossible de supprimer les anciennes clés localStorage.', error);
    }
}

function loadProgression() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return {
                version: STORAGE_VERSION,
                checkboxes: {},
                badges: {},
                lastVisit: null
            };
        }

        const data = JSON.parse(raw);
        if (
            !data ||
            typeof data.version !== 'number' ||
            typeof data.checkboxes !== 'object' ||
            data.checkboxes === null ||
            Array.isArray(data.checkboxes) ||
            typeof data.badges !== 'object' ||
            data.badges === null ||
            Array.isArray(data.badges)
        ) {
            throw new Error('Structure de progression invalide');
        }

        return data;
    } catch (error) {
        console.warn('Progression invalide ou stockage inaccessible.', error);
        return {
            version: STORAGE_VERSION,
            checkboxes: {},
            badges: {},
            lastVisit: null
        };
    }
}

function saveProgression(data) {
    try {
        data.lastVisit = new Date().toISOString();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
        console.warn('Impossible de sauvegarder la progression.', error);
    }
}

function toggleCheckbox(id, checked) {
    const data = loadProgression();
    data.checkboxes[id] = Boolean(checked);
    saveProgression(data);
}

function unlockBadge(id) {
    const data = loadProgression();
    data.badges[id] = {
        unlocked: true,
        unlockedAt: new Date().toISOString()
    };
    saveProgression(data);
}

function isBadgeUnlocked(id) {
    const data = loadProgression();
    return Boolean(data.badges[id] && data.badges[id].unlocked);
}

// CONVENTION IDs de checkbox : "<parcoursId>-<etape>"
// Exemple : "debutant-fetch-api", "reconversion-promesses"
function calculerProgressionParcours(parcoursId, etapesCompletes) {
    const parcourData = parcours[parcoursId];
    if (!parcourData) return 0;
    return Math.round((etapesCompletes / parcourData.etapes.length) * 100);
}

function calculerProgressionDepuisStorage(parcoursId) {
    if (!parcours[parcoursId]) return 0;

    const data = loadProgression();
    const etapesCompletes = Object.entries(data.checkboxes)
        .filter(function (entry) {
            return entry[1] === true && entry[0].startsWith(parcoursId + '-');
        })
        .length;

    return calculerProgressionParcours(parcoursId, etapesCompletes);
}

function resetProgression() {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.warn('Impossible de réinitialiser la progression.', error);
    }
}

// Export pour utilisation dans l'HTML
migrerAnciennesCles();

window.AppData = {
    ressources,
    analogies,
    parcours,
    badges,
    calculerProgressionParcours,
    calculerProgressionDepuisStorage,
    loadProgression,
    saveProgression,
    toggleCheckbox,
    unlockBadge,
    isBadgeUnlocked,
    resetProgression,
    migrerAnciennesCles,
    STORAGE_KEY,
    STORAGE_VERSION
};