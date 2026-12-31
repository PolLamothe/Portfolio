<template>
    <section id="compétences">
        <h2>{{ ui.title }}</h2>
        <p class="skillsHint">{{ ui.hint }}</p>

        <div class="skillsViewRail" role="group" :aria-label="ui.viewLabel">
            <button
                type="button"
                class="skillsViewBtn"
                :class="{ active: viewMode === 'capsules' }"
                :aria-pressed="viewMode === 'capsules'"
                @click="viewMode = 'capsules'"
            >
                {{ ui.viewCapsules }}
            </button>
            <button
                type="button"
                class="skillsViewBtn"
                :class="{ active: viewMode === 'graph' }"
                :aria-pressed="viewMode === 'graph'"
                @click="viewMode = 'graph'"
            >
                {{ ui.viewGraph }}
            </button>
        </div>

        <div v-if="viewMode === 'graph'" class="graphContainer">
            <SkillGraph
                :selected-skill="selectedSkill"
                :language="props.language"
                @select-skill="selectSkill"
            />
            <div
                v-if="activeProof"
                class="proofBanner proofBanner--graph"
                aria-live="polite"
            >
                <span class="proofWatermark" aria-hidden="true">{{ selectedSkill }}</span>
                <div class="proofHeader">
                    <img :src="'./img/tech/' + selectedSkill + '.png'" :alt="selectedSkill" class="proofIcon">
                    <div class="proofMeta">
                        <p class="proofTitle">{{ activeProof.label }}</p>
                        <p class="proofSummary">{{ activeProof.summary }}</p>
                    </div>
                </div>
                <div class="proofLinks">
                    <a
                        v-for="link in activeProof.proofs"
                        :key="link.label"
                        :href="link.href"
                        :target="link.external ? '_blank' : undefined"
                        :rel="link.external ? 'noopener noreferrer' : undefined"
                        class="proofLink"
                    >
                        <span>{{ link.label }}</span>
                        <svg class="proofArrow" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                <path v-if="getProofDirection(link) === 'ext'" d="M3 9L9 3M4 3h5v5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                                <path v-else-if="getProofDirection(link) === 'down'" d="M6 2.5v7M3 6.5l3 3 3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                                <path v-else d="M6 9.5v-7M3 5.5l3-3 3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                    </a>
                </div>
            </div>
        </div>

        <div v-else id="globalWrapper">
            <div
                v-for="row in rows"
                :key="row.id"
                class="skillsRow"
                :class="{ 'skillsRow--split': row.categories.length > 1 }"
            >
                <div class="rowCategories">
                    <div
                        v-for="categorie in row.categories"
                        :key="categorie"
                        class="categoryBlock"
                    >
                        <div class="categoryHeading">
                            <h3 class="categorieTitle">{{ translateCategory(categorie) }}</h3>
                            <span class="titleDecoration" aria-hidden="true"></span>
                        </div>
                        <div class="categorieWrapper">
                            <div class="elementDecoration" aria-hidden="true"></div>
                            <div class="elementsContainer">
                                <button
                                    v-for="element in skills[categorie]"
                                    :key="element"
                                    type="button"
                                    class="elementWrapper"
                                    :class="{ active: selectedSkill === element }"
                                    :aria-pressed="selectedSkill === element"
                                    @click="selectSkill(element)"
                                >
                                    <img :src="'./img/tech/' + element + '.png'" :alt="element" loading="lazy">
                                    <span>{{ element }}</span>
                                </button>
                            </div>
                        </div>

                        <!-- Mobile proof banner directly beneath the active category -->
                        <div
                            v-if="activeCategory === categorie && activeProof"
                            class="proofBanner proofBanner--mobile"
                            aria-live="polite"
                        >
                            <span class="proofWatermark" aria-hidden="true">{{ selectedSkill }}</span>
                            <div class="proofHeader">
                                <img :src="'./img/tech/' + selectedSkill + '.png'" :alt="selectedSkill" class="proofIcon">
                                <div class="proofMeta">
                                    <p class="proofTitle">{{ activeProof.label }}</p>
                                    <p class="proofSummary">{{ activeProof.summary }}</p>
                                </div>
                            </div>
                            <div class="proofLinks">
                                <a
                                    v-for="link in activeProof.proofs"
                                    :key="link.label"
                                    :href="link.href"
                                    :target="link.external ? '_blank' : undefined"
                                    :rel="link.external ? 'noopener noreferrer' : undefined"
                                    class="proofLink"
                                >
                                    <span>{{ link.label }}</span>
                                    <svg class="proofArrow" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                <path v-if="getProofDirection(link) === 'ext'" d="M3 9L9 3M4 3h5v5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                                <path v-else-if="getProofDirection(link) === 'down'" d="M6 2.5v7M3 6.5l3 3 3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                                <path v-else d="M6 9.5v-7M3 5.5l3-3 3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Desktop color-blocked proof banner directly beneath the active row -->
                <div
                    v-if="row.categories.includes(activeCategory) && activeProof"
                    class="proofBanner proofBanner--desktop"
                    aria-live="polite"
                >
                    <span class="proofWatermark" aria-hidden="true">{{ selectedSkill }}</span>
                    <div class="proofHeader">
                        <img :src="'./img/tech/' + selectedSkill + '.png'" :alt="selectedSkill" class="proofIcon">
                        <div class="proofMeta">
                            <p class="proofTitle">{{ activeProof.label }}</p>
                            <p class="proofSummary">{{ activeProof.summary }}</p>
                        </div>
                    </div>
                    <div class="proofLinks">
                        <a
                            v-for="link in activeProof.proofs"
                            :key="link.label"
                            :href="link.href"
                            :target="link.external ? '_blank' : undefined"
                            :rel="link.external ? 'noopener noreferrer' : undefined"
                            class="proofLink"
                        >
                            <span>{{ link.label }}</span>
                            <svg class="proofArrow" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                <path v-if="getProofDirection(link) === 'ext'" d="M3 9L9 3M4 3h5v5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                                <path v-else-if="getProofDirection(link) === 'down'" d="M6 2.5v7M3 6.5l3 3 3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                                <path v-else d="M6 9.5v-7M3 5.5l3-3 3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div id="circle1" aria-hidden="true"></div>
    </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import SkillGraph from './SkillGraph.vue';

const props = defineProps(["language"]);

const langKey = computed(() => (props.language === 'English' ? 'English' : 'French'));
const viewMode = ref('capsules');

const translations = {
    French: {
        title: 'Mes Compétences',
        hint: 'Sélectionnez une technologie pour voir les stages et réalisations qui la prouvent.',
        viewLabel: 'Mode d’affichage des compétences',
        viewCapsules: 'Capsules',
        viewGraph: 'Graphe de relations',
        categories: {
            Langages: 'Langages',
            Backend: 'Backend & DevOps',
            Frontend: 'Frontend',
            Programmation: 'Architecture & Calcul'
        }
    },
    English: {
        title: 'My Skills',
        hint: 'Select any technology to inspect the internships and projects where I used it.',
        viewLabel: 'Skills display mode',
        viewCapsules: 'Capsules',
        viewGraph: 'Relationship graph',
        categories: {
            Langages: 'Languages',
            Backend: 'Backend & DevOps',
            Frontend: 'Frontend',
            Programmation: 'Architecture & Computing'
        }
    }
};

const ui = computed(() => translations[langKey.value]);

const translateCategory = (category) => ui.value.categories[category] || category;

const skills = {
    Langages: ['Java', 'Golang', 'Python', 'C', 'SQL', 'Kotlin', 'Javascript', 'PHP'],
    Backend: ['SpringBoot', 'Docker', 'Kubernetes', 'NodeJS', 'MongoDB', 'Jenkins', 'Git', 'Laravel'],
    Frontend: ['TypeScript', 'VueJS', 'React'],
    Programmation: ['Numpy', 'Design Pattern', 'OOP', 'MVC']
};

const rows = [
    { id: 'row-lang', categories: ['Langages'] },
    { id: 'row-back', categories: ['Backend'] },
    { id: 'row-front-arch', categories: ['Frontend', 'Programmation'] }
];

const selectedSkill = ref('Java');

const selectSkill = (skill) => {
    selectedSkill.value = skill;
};

const getProofDirection = (link) => {
    if (link.external) return 'ext';
    if (link.href === '#projects') return 'down';
    return 'up';
};

const activeCategory = computed(() => {
    for (const [cat, items] of Object.entries(skills)) {
        if (items.includes(selectedSkill.value)) return cat;
    }
    return 'Langages';
});

const skillProofs = {
    Java: {
        French: {
            label: 'Java 21',
            summary:
                'Langage principal en stage chez KodeMed AG (moteur de recherche Apache Lucene conçu en TDD, thread-safety, gestion mémoire) et sur des microservices Spring Boot chez Mieres IT.',
            proofs: [
                { label: 'Stage KodeMed AG', href: '#studyExperiences', external: false },
                { label: 'Stage Mieres IT', href: '#studyExperiences', external: false }
            ]
        },
        English: {
            label: 'Java 21',
            summary:
                'Primary language during my KodeMed AG internship (TDD Apache Lucene search server, thread-safety and memory hardening) and Spring Boot microservices at Mieres IT.',
            proofs: [
                { label: 'KodeMed AG Internship', href: '#studyExperiences', external: false },
                { label: 'Mieres IT Internship', href: '#studyExperiences', external: false }
            ]
        }
    },
    Golang: {
        French: {
            label: 'Golang',
            summary:
                'Conception d’un serveur TCP/GPRS persistant concurrent chez Mieres IT (Goroutines, sync.Mutex, channels, protocole binaire AVL et ordres MODBUS) ainsi qu’un jeu 2D réseau sous Ebiten.',
            proofs: [
                { label: 'Stage & CDD Mieres IT', href: '#studyExperiences', external: false },
                { label: 'Projet Quadtree (GitHub)', href: 'https://github.com/PolLamothe/Quadtree', external: true }
            ]
        },
        English: {
            label: 'Golang',
            summary:
                'Built a persistent concurrent TCP/GPRS server at Mieres IT (Goroutines, sync.Mutex, channels, binary AVL frames and MODBUS commands) plus a networked 2D game with Ebiten.',
            proofs: [
                { label: 'Mieres IT Internship', href: '#studyExperiences', external: false },
                { label: 'Quadtree Project (GitHub)', href: 'https://github.com/PolLamothe/Quadtree', external: true }
            ]
        }
    },
    Python: {
        French: {
            label: 'Python',
            summary:
                'Utilisé pour l’audit comparatif de pertinence chez KodeMed AG, la supervision des instances GPRS chez Mieres IT, mes réseaux de neurones from scratch et l’optimisation combinatoire.',
            proofs: [
                { label: 'IA from scratch (Démo live)', href: 'https://pollamothe.fr/IA', external: true },
                { label: 'PolyHash (GitHub)', href: 'https://github.com/PolLamothe/PolyHash', external: true },
                { label: 'PolyUno (GitHub)', href: 'https://github.com/PolLamothe/PolyUno', external: true }
            ]
        },
        English: {
            label: 'Python',
            summary:
                'Used for search relevance auditing at KodeMed AG, GPRS server supervision at Mieres IT, neural networks coded from scratch, and combinatorial optimization.',
            proofs: [
                { label: 'AI from scratch (Live demo)', href: 'https://pollamothe.fr/IA', external: true },
                { label: 'PolyHash (GitHub)', href: 'https://github.com/PolLamothe/PolyHash', external: true },
                { label: 'PolyUno (GitHub)', href: 'https://github.com/PolLamothe/PolyUno', external: true }
            ]
        }
    },
    C: {
        French: {
            label: 'C · Systèmes & Mémoire',
            summary:
                'Développement d’un moteur de base de données clé-valeur persistant complet (table de hachage, sérialisation binaire, interface REPL) et travaux de parallélisme à Polytech Nantes.',
            proofs: [
                { label: 'Mini-KVS (GitHub)', href: 'https://github.com/PolLamothe/Mini-KVS', external: true },
                { label: 'Formation Polytech', href: '#studyExperiences', external: false }
            ]
        },
        English: {
            label: 'C · Systems & Memory',
            summary:
                'Built a persistent key-value database engine from scratch (hash map, binary serialization, REPL) alongside low-level systems and parallelism coursework at Polytech Nantes.',
            proofs: [
                { label: 'Mini-KVS (GitHub)', href: 'https://github.com/PolLamothe/Mini-KVS', external: true },
                { label: 'Polytech Degree', href: '#studyExperiences', external: false }
            ]
        }
    },
    SQL: {
        French: {
            label: 'SQL · PostgreSQL & MariaDB',
            summary:
                'Fallback haute disponibilité par trigrammes PostgreSQL (pg_trgm) et lecture JDBC paginée chez KodeMed AG, évolution de schémas SQL chez Mieres IT et base e-commerce Laurelin.',
            proofs: [
                { label: 'Stage KodeMed AG', href: '#studyExperiences', external: false },
                { label: 'Laurelin (Démo live)', href: 'https://pollamothe.fr/Laurelin', external: true }
            ]
        },
        English: {
            label: 'SQL · PostgreSQL & MariaDB',
            summary:
                'PostgreSQL trigram (pg_trgm) failover and paginated JDBC loading at KodeMed AG, schema evolutions at Mieres IT, and relational modeling for Laurelin.',
            proofs: [
                { label: 'KodeMed AG Internship', href: '#studyExperiences', external: false },
                { label: 'Laurelin (Live demo)', href: 'https://pollamothe.fr/Laurelin', external: true }
            ]
        }
    },
    Kotlin: {
        French: {
            label: 'Kotlin · Android',
            summary:
                'Développement de l’application mobile Android Kiwi Movie exploitant l’API TMDB pour parcourir, filtrer et consulter le catalogue films et séries.',
            proofs: [
                { label: 'Kiwi Movie (GitHub)', href: 'https://github.com/PolLamothe/KiwiMovie', external: true }
            ]
        },
        English: {
            label: 'Kotlin · Android',
            summary:
                'Developed the Kiwi Movie Android application consuming the TMDB API for browsing and searching movies and series.',
            proofs: [
                { label: 'Kiwi Movie (GitHub)', href: 'https://github.com/PolLamothe/KiwiMovie', external: true }
            ]
        }
    },
    Javascript: {
        French: {
            label: 'JavaScript',
            summary:
                'Évolution de l’interface web temps réel de pilotage agricole chez Mieres IT, moteur physique 2D de collisions et applications web interactives.',
            proofs: [
                { label: 'Simulateur de collisions (Démo)', href: 'https://pollamothe.github.io/Collision-Simulator/', external: true },
                { label: 'Instinct-If (Démo)', href: 'https://pollamothe.github.io/Instinct-If/', external: true }
            ]
        },
        English: {
            label: 'JavaScript',
            summary:
                'Upgraded the real-time agricultural web interface at Mieres IT and built a 2D physics collision simulator alongside interactive web apps.',
            proofs: [
                { label: 'Collision Simulator (Live)', href: 'https://pollamothe.github.io/Collision-Simulator/', external: true },
                { label: 'Instinct-If (Live)', href: 'https://pollamothe.github.io/Instinct-If/', external: true }
            ]
        }
    },
    PHP: {
        French: {
            label: 'PHP · Prestashop & Laravel',
            summary:
                'Correctif d’une faille XSS, création de services et modules Prestashop 8 (Twig, i18n) chez Mieres IT, backend Laravel pour Laurelin et site vitrine Villa Loch Crenn.',
            proofs: [
                { label: 'Stage Mieres IT', href: '#studyExperiences', external: false },
                { label: 'Laurelin (Démo live)', href: 'https://pollamothe.fr/Laurelin', external: true },
                { label: 'Villa Loch Crenn', href: 'https://www.villalochcrenn.fr', external: true }
            ]
        },
        English: {
            label: 'PHP · Prestashop & Laravel',
            summary:
                'Fixed an XSS vulnerability and built PHP services and Prestashop 8 modules (Twig, i18n) at Mieres IT, plus the Laravel backend for Laurelin.',
            proofs: [
                { label: 'Mieres IT Internship', href: '#studyExperiences', external: false },
                { label: 'Laurelin (Live demo)', href: 'https://pollamothe.fr/Laurelin', external: true },
                { label: 'Villa Loch Crenn', href: 'https://www.villalochcrenn.fr', external: true }
            ]
        }
    },
    SpringBoot: {
        French: {
            label: 'Spring Boot',
            summary:
                'Architecture du Search Server multilingue Apache Lucene et du Data Server chez KodeMed AG, ainsi que des microservices distribués (Eureka, Feign, Keycloak) chez Mieres IT.',
            proofs: [
                { label: 'Stage KodeMed AG', href: '#studyExperiences', external: false },
                { label: 'Stage Mieres IT', href: '#studyExperiences', external: false }
            ]
        },
        English: {
            label: 'Spring Boot',
            summary:
                'Built the multilingual Apache Lucene Search Server and Data Server integration at KodeMed AG, plus distributed microservices (Eureka, Feign, Keycloak) at Mieres IT.',
            proofs: [
                { label: 'KodeMed AG Internship', href: '#studyExperiences', external: false },
                { label: 'Mieres IT Internship', href: '#studyExperiences', external: false }
            ]
        }
    },
    Docker: {
        French: {
            label: 'Docker & Docker Compose',
            summary:
                'Conteneurisation des services de recherche KodeMed AG (pods par langue et déploiement on-premise) et stack multi-conteneurs isolée (PHP, MariaDB, phpMyAdmin) chez Mieres IT.',
            proofs: [
                { label: 'Stage KodeMed AG', href: '#studyExperiences', external: false },
                { label: 'Stage Mieres IT', href: '#studyExperiences', external: false }
            ]
        },
        English: {
            label: 'Docker & Docker Compose',
            summary:
                'Containerized per-language search pods and on-premise deployments at KodeMed AG, plus an isolated multi-service Docker Compose stack at Mieres IT.',
            proofs: [
                { label: 'KodeMed AG Internship', href: '#studyExperiences', external: false },
                { label: 'Mieres IT Internship', href: '#studyExperiences', external: false }
            ]
        }
    },
    Kubernetes: {
        French: {
            label: 'Kubernetes',
            summary:
                'Déploiement orchestré des instances dédiées par langue (FR, DE, IT) du moteur de recherche médical KodeMed AG avec tolérance aux pannes et bascule automatique.',
            proofs: [
                { label: 'Architecture KodeMed AG', href: '#studyExperiences', external: false }
            ]
        },
        English: {
            label: 'Kubernetes',
            summary:
                'Orchestrated deployment of dedicated per-language medical search pods (FR, DE, IT) at KodeMed AG with fault tolerance and automatic failover.',
            proofs: [
                { label: 'KodeMed AG Architecture', href: '#studyExperiences', external: false }
            ]
        }
    },
    NodeJS: {
        French: {
            label: 'Node.js',
            summary:
                'Mission freelance de pilotage autonome d’un bot de trading à forte contrainte de résilience, backend de la plateforme PolyRide et service de notifications Note If.',
            proofs: [
                { label: 'Mission Freelance', href: '#studyExperiences', external: false },
                { label: 'PolyRide (Démo live)', href: 'https://pollamothe.fr/polyride/', external: true },
                { label: 'Note If (GitHub)', href: 'https://github.com/PolLamothe/NoteIf', external: true }
            ]
        },
        English: {
            label: 'Node.js',
            summary:
                'Freelance autonomous trading controller built for strict financial resilience, plus the backend for PolyRide carpooling and the Note If notification extension.',
            proofs: [
                { label: 'Freelance Project', href: '#studyExperiences', external: false },
                { label: 'PolyRide (Live demo)', href: 'https://pollamothe.fr/polyride/', external: true },
                { label: 'Note If (GitHub)', href: 'https://github.com/PolLamothe/NoteIf', external: true }
            ]
        }
    },
    MongoDB: {
        French: {
            label: 'MongoDB',
            summary:
                'Persistance orientée documents pour les articles et médias générés des microservices chez Mieres IT, ainsi que pour les projets PolyRide et Note If.',
            proofs: [
                { label: 'Stage Mieres IT', href: '#studyExperiences', external: false },
                { label: 'PolyRide (Démo live)', href: 'https://pollamothe.fr/polyride/', external: true }
            ]
        },
        English: {
            label: 'MongoDB',
            summary:
                'Document persistence for product catalogs and generated assets in Mieres IT microservices, as well as the PolyRide and Note If projects.',
            proofs: [
                { label: 'Mieres IT Internship', href: '#studyExperiences', external: false },
                { label: 'PolyRide (Live demo)', href: 'https://pollamothe.fr/polyride/', external: true }
            ]
        }
    },
    Jenkins: {
        French: {
            label: 'Jenkins · CI/CD',
            summary:
                'Intégration dans la chaîne de build et déploiement continu des services logiciels et web chez Mieres IT.',
            proofs: [
                { label: 'Stage Mieres IT', href: '#studyExperiences', external: false }
            ]
        },
        English: {
            label: 'Jenkins · CI/CD',
            summary:
                'Used in continuous integration and delivery pipelines for software and web services at Mieres IT.',
            proofs: [
                { label: 'Mieres IT Internship', href: '#studyExperiences', external: false }
            ]
        }
    },
    Git: {
        French: {
            label: 'Git & Revues de code',
            summary:
                'Pratique quotidienne en entreprise multi-dépôts (KodeMed AG, Mieres IT) avec branches, revues de code assistées et projets collaboratifs Scrum.',
            proofs: [
                { label: 'Profil GitHub', href: 'https://github.com/PolLamothe', external: true },
                { label: 'Expériences', href: '#studyExperiences', external: false }
            ]
        },
        English: {
            label: 'Git & Code Reviews',
            summary:
                'Daily multi-repository workflow across internships (KodeMed AG, Mieres IT) with feature branching, structured code reviews, and Scrum team projects.',
            proofs: [
                { label: 'GitHub Profile', href: 'https://github.com/PolLamothe', external: true },
                { label: 'Experiences', href: '#studyExperiences', external: false }
            ]
        }
    },
    Laravel: {
        French: {
            label: 'Laravel',
            summary:
                'Conception de l’API REST, de l’authentification et de la logique métier complète de la plateforme e-commerce Laurelin.',
            proofs: [
                { label: 'Laurelin (Démo live)', href: 'https://pollamothe.fr/Laurelin', external: true }
            ]
        },
        English: {
            label: 'Laravel',
            summary:
                'Designed the REST API, authentication, and core business logic for the Laurelin e-commerce platform.',
            proofs: [
                { label: 'Laurelin (Live demo)', href: 'https://pollamothe.fr/Laurelin', external: true }
            ]
        }
    },
    TypeScript: {
        French: {
            label: 'TypeScript',
            summary:
                'Typage strict de l’interface React (Zustand, pagination serveur) chez Mieres IT et fiabilisation du contrôleur autonome Node.js en mission freelance.',
            proofs: [
                { label: 'Stage Mieres IT', href: '#studyExperiences', external: false },
                { label: 'Mission Freelance', href: '#studyExperiences', external: false }
            ]
        },
        English: {
            label: 'TypeScript',
            summary:
                'Strict typing for the React frontend (Zustand, server pagination) at Mieres IT and the autonomous Node.js controller built during a freelance contract.',
            proofs: [
                { label: 'Mieres IT Internship', href: '#studyExperiences', external: false },
                { label: 'Freelance Project', href: '#studyExperiences', external: false }
            ]
        }
    },
    VueJS: {
        French: {
            label: 'Vue.js 3',
            summary:
                'Développement de l’interface réactive de Laurelin et de ce portfolio (Composition API, simulation Canvas 2D Quadtree et schémas d’architecture SVG).',
            proofs: [
                { label: 'Laurelin (Démo live)', href: 'https://pollamothe.fr/Laurelin', external: true },
                { label: 'Instrument Quadtree (Haut de page)', href: '#accueil', external: false }
            ]
        },
        English: {
            label: 'Vue.js 3',
            summary:
                'Built the reactive Laurelin storefront and this portfolio (Composition API, real-time 2D Canvas Quadtree simulation, and interactive SVG diagrams).',
            proofs: [
                { label: 'Laurelin (Live demo)', href: 'https://pollamothe.fr/Laurelin', external: true },
                { label: 'Quadtree Instrument (Top)', href: '#accueil', external: false }
            ]
        }
    },
    React: {
        French: {
            label: 'React',
            summary:
                'Interface TypeScript + Zustand consommant les microservices Spring Boot chez Mieres IT et application étudiante de covoiturage PolyRide.',
            proofs: [
                { label: 'Stage Mieres IT', href: '#studyExperiences', external: false },
                { label: 'PolyRide (Démo live)', href: 'https://pollamothe.fr/polyride/', external: true }
            ]
        },
        English: {
            label: 'React',
            summary:
                'TypeScript + Zustand frontend connected to Spring Boot microservices at Mieres IT, plus the PolyRide student carpooling platform.',
            proofs: [
                { label: 'Mieres IT Internship', href: '#studyExperiences', external: false },
                { label: 'PolyRide (Live demo)', href: 'https://pollamothe.fr/polyride/', external: true }
            ]
        }
    },
    Numpy: {
        French: {
            label: 'NumPy & Calcul matriciel',
            summary:
                'Implémentation complète de réseaux de neurones (MLP, CNN, rétropropagation et descente de gradient) sans bibliothèque de Deep Learning haut niveau.',
            proofs: [
                { label: 'IA from scratch (Démo live)', href: 'https://pollamothe.fr/IA', external: true }
            ]
        },
        English: {
            label: 'NumPy & Matrix Computing',
            summary:
                'Full implementation of neural networks (MLP, CNN, backpropagation, gradient descent) using low-level array primitives without high-level ML frameworks.',
            proofs: [
                { label: 'AI from scratch (Live demo)', href: 'https://pollamothe.fr/IA', external: true }
            ]
        }
    },
    'Design Pattern': {
        French: {
            label: 'Design Patterns',
            summary:
                'Mise en œuvre en production sous Java / Spring Boot (injection de dépendances IoC, Proxy / Fallback HA, Builder, Factory, Singleton).',
            proofs: [
                { label: 'Stage KodeMed AG', href: '#studyExperiences', external: false },
                { label: 'Stage Mieres IT', href: '#studyExperiences', external: false }
            ]
        },
        English: {
            label: 'Design Patterns',
            summary:
                'Applied in production Java / Spring Boot systems (IoC dependency injection, Proxy / HA failover, Builder, Factory, Singleton).',
            proofs: [
                { label: 'KodeMed AG Internship', href: '#studyExperiences', external: false },
                { label: 'Mieres IT Internship', href: '#studyExperiences', external: false }
            ]
        }
    },
    OOP: {
        French: {
            label: 'Programmation Orientée Objet',
            summary:
                'Modélisation métier rigoureuse en Java 21, Kotlin, TypeScript et PHP sur mes stages industriels et projets d’ingénierie.',
            proofs: [
                { label: 'Expériences', href: '#studyExperiences', external: false },
                { label: 'Projets', href: '#projects', external: false }
            ]
        },
        English: {
            label: 'Object-Oriented Programming',
            summary:
                'Structured domain modeling across Java 21, Kotlin, TypeScript, and PHP in production internships and engineering projects.',
            proofs: [
                { label: 'Experiences', href: '#studyExperiences', external: false },
                { label: 'Projects', href: '#projects', external: false }
            ]
        }
    },
    MVC: {
        French: {
            label: 'Architecture en couches & MVC',
            summary:
                'Séparation Contrôleur / Service / Repository sous Spring Boot (KodeMed AG, Mieres IT) et architecture MVC complète sur Laurelin (Laravel / Vue.js).',
            proofs: [
                { label: 'Stage KodeMed AG', href: '#studyExperiences', external: false },
                { label: 'Laurelin (Démo live)', href: 'https://pollamothe.fr/Laurelin', external: true }
            ]
        },
        English: {
            label: 'Layered Architecture & MVC',
            summary:
                'Controller / Service / Repository separation in Spring Boot (KodeMed AG, Mieres IT) and full MVC architecture for Laurelin (Laravel / Vue.js).',
            proofs: [
                { label: 'KodeMed AG Internship', href: '#studyExperiences', external: false },
                { label: 'Laurelin (Live demo)', href: 'https://pollamothe.fr/Laurelin', external: true }
            ]
        }
    }
};

const activeProof = computed(() => {
    const entry = skillProofs[selectedSkill.value];
    return entry ? entry[langKey.value] : null;
});
</script>

<style scoped>
#compétences {
    position: relative;
    overflow-x: clip;
    width: 100%;
    margin-top: clamp(56px, 7vw, 96px);
    padding: 24px 0 12px 0;
    scroll-margin-top: 96px;
    box-sizing: border-box;
}

#circle1 {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(
        62.94% 62.94% at 18.75% 47.07%,
        rgba(255, 82, 111, 0.42) 0%,
        rgba(255, 82, 111, 0) 100%
    );
    width: min(46vw, 620px);
    height: min(46vw, 620px);
    top: 38%;
    left: 26%;
    transform: rotate(120deg);
    z-index: 0;
    pointer-events: none;
}

h2 {
    position: relative;
    z-index: 1;
    color: #FFE2AA;
    font-family: "HelveticaNeue", sans-serif;
    font-weight: 200;
    letter-spacing: 0.03em;
    text-align: center;
    font-size: var(--text-section);
    line-height: 1.06;
    margin: 0 0 12px 0;
    text-wrap: balance;
}

.skillsHint {
    position: relative;
    z-index: 1;
    margin: 0 auto 20px auto;
    padding: 0 20px;
    max-width: 58ch;
    text-align: center;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-body);
    line-height: 1.5;
    color: rgba(255, 238, 214, 0.84);
}

.skillsViewRail {
    position: relative;
    z-index: 1;
    display: flex;
    width: fit-content;
    margin: 0 auto 30px auto;
    padding: 5px;
    gap: 4px;
    border-radius: 999px;
    background: rgba(38, 12, 16, 0.56);
    backdrop-filter: blur(18px);
    box-shadow: 0 12px 28px rgba(28, 7, 11, 0.28);
}

.skillsViewBtn {
    appearance: none;
    border: none;
    background: transparent;
    color: rgba(255, 241, 224, 0.88);
    font-family: "Sansation", sans-serif;
    font-size: var(--text-ui);
    font-weight: 700;
    padding: 8px 18px;
    border-radius: 999px;
    cursor: pointer;
    transition:
        background-color 115ms ease,
        color 115ms ease;
}

.skillsViewBtn:hover {
    color: #FFFFFF;
    background: rgba(255, 226, 170, 0.14);
}

.skillsViewBtn.active {
    background: #FFE2AA;
    color: #3D1118;
    box-shadow: 0 6px 16px rgba(34, 8, 12, 0.24);
}

.skillsViewBtn:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 2px;
}

.graphContainer {
    position: relative;
    z-index: 1;
    width: min(90vw, 960px);
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 20px;
    box-sizing: border-box;
}

.proofBanner--graph {
    margin: 0;
}

#globalWrapper {
    position: relative;
    z-index: 1;
    width: min(90vw, 846px);
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 30px;
    box-sizing: border-box;
}

.skillsRow {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.rowCategories {
    display: flex;
    flex-direction: column;
    gap: 28px;
}

.skillsRow--split .rowCategories {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: clamp(24px, 3vw, 48px);
    flex-wrap: wrap;
}

.categoryBlock {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
}

.categoryHeading {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 12px;
}

.categorieTitle {
    font-family: "Sansation", sans-serif;
    font-size: var(--text-sub);
    font-weight: 700;
    color: #FFE2AA;
    margin: 0;
}

.titleDecoration {
    width: 32px;
    height: 3.5px;
    border-radius: 999px;
    background-color: #FFE2AA;
    flex-shrink: 0;
}

.categorieWrapper {
    position: relative;
    width: fit-content;
    max-width: 100%;
    padding: 0 18px;
    box-sizing: border-box;
}

.elementDecoration {
    position: absolute;
    background-color: #FF7C77;
    left: 0;
    right: 0;
    top: 24%;
    height: 52%;
    border-radius: 999px;
    z-index: 0;
    pointer-events: none;
}

.elementsContainer {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 10px;
}

.elementWrapper {
    appearance: none;
    border: none;
    color: #FFF8F0;
    text-align: center;
    backdrop-filter: blur(22px);
    background: rgba(38, 12, 16, 0.48);
    border-radius: 999px;
    padding: 12px 8px 24px 8px;
    width: 92px;
    min-height: 126px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 11px;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-xs);
    line-height: 1.15;
    cursor: pointer;
    box-sizing: border-box;
    transition:
        transform 170ms cubic-bezier(0.22, 1, 0.36, 1),
        background-color 170ms ease,
        color 170ms ease,
        box-shadow 170ms ease;
}

.elementWrapper:hover {
    transform: translateY(-4px);
    background: rgba(46, 14, 18, 0.7);
}

.elementWrapper.active {
    transform: translateY(-6px);
    background: #FFE2AA;
    color: #3D1118;
    font-weight: 700;
    box-shadow: 0 14px 28px rgba(32, 7, 11, 0.34);
}

.elementWrapper:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 3px;
}

.elementWrapper img {
    width: 52px;
    height: 52px;
    object-fit: contain;
    background-color: #FFFFFF;
    padding: 7px;
    border-radius: 50%;
    box-sizing: border-box;
    flex-shrink: 0;
}

.elementWrapper span {
    max-width: 78px;
    white-space: normal;
    line-height: 1.15;
}

.proofBanner {
    position: relative;
    overflow: hidden;
    background: linear-gradient(125deg, #FFE2AA 0%, #F7C99E 100%);
    border: none;
    box-shadow: 0 18px 36px rgba(42, 10, 14, 0.28);
    border-radius: 24px;
    padding: 20px 26px;
    margin: 0 -14px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    box-sizing: border-box;
}

.proofWatermark {
    position: absolute;
    right: -10px;
    bottom: -16px;
    font-family: "Climate Crisis", sans-serif;
    font-size: clamp(46px, 5.4vw, 76px);
    line-height: 0.9;
    color: rgba(149, 57, 32, 0.11);
    pointer-events: none;
    user-select: none;
    white-space: nowrap;
}

.proofBanner--mobile {
    display: none;
}

.proofHeader {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: flex-start;
    gap: 16px;
}

.proofIcon {
    width: 44px;
    height: 44px;
    object-fit: contain;
    background-color: #FFFFFF;
    border-radius: 50%;
    padding: 7px;
    box-sizing: border-box;
    flex-shrink: 0;
    box-shadow: 0 6px 14px rgba(88, 31, 37, 0.14);
}

.proofMeta {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
}

.proofTitle {
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-weight: 700;
    font-size: var(--text-sub);
    line-height: 1.2;
    color: #581F25;
}

.proofSummary {
    margin: 2px 0 0 0;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-body);
    line-height: 1.52;
    color: #3D1118;
    max-width: 72ch;
    text-wrap: pretty;
}

.proofLinks {
    position: relative;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    gap: 8px 10px;
    padding-left: 60px;
}

.proofLink {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    text-decoration: none;
    border: none;
    background: #581F25;
    color: #FFF4DF;
    font-family: "Sansation", sans-serif;
    font-size: 13.5px;
    font-weight: 700;
    padding: 7px 16px;
    border-radius: 999px;
    transition:
        background-color 150ms ease,
        transform 150ms cubic-bezier(0.22, 1, 0.36, 1);
}

.proofLink:hover {
    background: #3D1118;
    transform: translateY(-2px);
}

.proofLink:focus-visible {
    outline: 2px solid #581F25;
    outline-offset: 2px;
}

.proofArrow {
    width: 11px;
    height: 11px;
    flex-shrink: 0;
}

@media screen and (max-width: 960px) and (min-width: 861px) {
    .elementWrapper {
        width: 84px;
        min-height: 118px;
        padding: 10px 6px 20px 6px;
        font-size: 13px;
    }

    .elementWrapper img {
        width: 44px;
        height: 44px;
        padding: 6px;
    }
}

@media screen and (max-width: 860px) {
    #compétences {
        margin-top: 44px;
    }

    h2 {
        font-size: var(--text-section);
    }

    .skillsHint {
        font-size: var(--text-body);
        margin-bottom: 16px;
    }

    .skillsViewRail {
        margin-bottom: 22px;
    }

    .graphContainer {
        width: 90vw;
        max-width: 560px;
    }

    .proofBanner--graph {
        padding: 16px;
        border-radius: 20px;
    }

    #globalWrapper {
        width: 90vw;
        max-width: 560px;
        gap: 24px;
    }

    .skillsRow--split .rowCategories {
        flex-direction: column;
        gap: 24px;
    }

    .categoryBlock {
        width: 100%;
    }

    .categorieTitle {
        font-size: 19px;
    }

    .categorieWrapper {
        width: 100%;
        padding: 0;
    }

    .elementDecoration {
        top: 0;
        height: 4px;
        border-radius: 999px;
        opacity: 0.85;
    }

    .elementsContainer {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
        width: 100%;
        padding-top: 12px;
    }

    .elementWrapper {
        width: 100%;
        min-width: 0;
        min-height: auto;
        border-radius: 18px;
        padding: 13px 6px;
        gap: 8px;
        font-size: 13px;
        background: rgba(46, 13, 18, 0.52);
        border: none;
    }

    .elementWrapper.active {
        transform: none;
        background: #FFE2AA;
        color: #3D1118;
    }

    .elementWrapper img {
        width: 38px;
        height: 38px;
        padding: 6px;
    }

    .elementWrapper span {
        max-width: 100%;
        white-space: normal;
        overflow-wrap: anywhere;
    }

    .proofBanner--desktop {
        display: none;
    }

    .proofBanner--mobile {
        display: flex;
        margin: 4px 0 0 0;
        padding: 16px 16px;
        border-radius: 20px;
    }

    .proofWatermark {
        font-size: 42px;
        bottom: -10px;
        right: -6px;
    }

    .proofLinks {
        padding-left: 0;
    }

    #circle1 {
        width: 100vw;
        height: 100vw;
        left: 0;
        top: 30%;
    }
}

@media (prefers-reduced-motion: reduce) {
    .skillsViewBtn,
    .elementWrapper,
    .proofLink {
        transition: none;
    }

    .elementWrapper:hover,
    .elementWrapper.active,
    .proofLink:hover {
        transform: none;
    }
}
</style>
