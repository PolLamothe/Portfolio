<template>
    <section id="projects" ref="sectionRef">
        <h2>{{ ui.title }}</h2>

        <div class="projFilterRail" role="group" :aria-label="ui.filterLabel">
            <button
                v-for="tab in filterTabs"
                :key="tab.id"
                type="button"
                class="projFilterBtn"
                :class="{ active: activeFilter === tab.id }"
                :aria-pressed="activeFilter === tab.id"
                @click="setFilter(tab.id)"
            >
                {{ tab.label }}
            </button>
        </div>

        <div class="projectsStage">
            <!-- Tier 1: Lead Editorial 2-Panel Showcase -->
            <a
                v-if="leadProject"
                :href="leadProject.link"
                target="_blank"
                rel="noopener noreferrer"
                class="leadProject"
            >
                <div class="leadMedia">
                    <img
                        :src="'./img/project/' + leadProject.img + '.png'"
                        :alt="leadProject.name"
                        class="leadImg"
                    >
                </div>
                <div class="leadBody" :class="{ 'leadBody--withSynapse': leadProject.img === 'IADetecteurDeNombre' }">
                    <svg
                        v-if="leadProject.img === 'IADetecteurDeNombre'"
                        class="synapseNet"
                        viewBox="0 0 156 106"
                        fill="none"
                        aria-hidden="true"
                    >
                        <!-- Base schematic edges (Layer 1 -> Layer 2 -> Layer 3) -->
                        <g class="synEdgesBase">
                            <path
                                v-for="(edge, idx) in mlpEdges"
                                :key="'b-' + idx"
                                :d="edge.d"
                            />
                        </g>
                        <!-- Forward-propagation pulse edges (hover / focus) -->
                        <g class="synEdgesPulse">
                            <path
                                v-for="(edge, idx) in mlpActiveEdges"
                                :key="'p-' + idx"
                                :d="edge.d"
                                pathLength="1"
                                :class="edge.layer === 1 ? 'synEdgePulse--l1' : 'synEdgePulse--l2'"
                                :style="{ '--syn-delay': edge.delay }"
                            />
                        </g>
                        <!-- Nodes -->
                        <g class="synNodes">
                            <circle
                                v-for="(n, idx) in mlpNodes"
                                :key="'n-' + idx"
                                :cx="n.x"
                                :cy="n.y"
                                :r="n.r"
                                :class="['synNode', `synNode--l${n.layer}`, { 'synNode--winner': n.winner }]"
                            />
                            <circle cx="140" cy="36" r="10.5" class="synWinnerHalo" />
                        </g>
                    </svg>
                    <span class="leadWatermark" aria-hidden="true">{{ leadProject.watermark }}</span>
                    <p class="leadMeta">
                        <span>{{ formatDate(leadProject.startDate, leadProject.endDate) }}</span>
                        <span class="metaSep" aria-hidden="true">·</span>
                        <span>{{ leadProject.context }}</span>
                    </p>
                    <h3 class="leadTitle">{{ leadProject.name }}</h3>
                    <p class="leadDescription">{{ leadProject.description }}</p>
                    <p class="leadStack">{{ leadProject.stack.join(' · ') }}</p>
                    <span class="leadCta">
                        <span>{{ leadProject.isLive ? ui.liveCta : ui.repoCta }}</span>
                        <svg class="ctaArrow" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 9L9 3M4 3h5v5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
                    </span>
                </div>
            </a>

            <!-- Tier 2: Featured Asymmetric Duo -->
            <div v-if="featuredDuo.length" class="featuredDuo">
                <a
                    v-for="project in featuredDuo"
                    :key="project.img"
                    :href="project.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="projectCard projectCard--featured"
                >
                    <img
                        :src="'./img/project/' + project.img + '.png'"
                        :alt="project.name"
                        class="cardBg"
                        loading="lazy"
                    >
                    <div class="cardScrim" aria-hidden="true"></div>
                    <div class="cardTop">
                        <span class="stackPill">{{ project.stack.join(' · ') }}</span>
                    </div>
                    <div class="cardContent">
                        <h3 class="projectName">{{ project.name }}</h3>
                        <p class="projectDescription">{{ project.description }}</p>
                        <div class="cardFooter">
                            <span class="cardAction" :class="project.isLive ? 'cardAction--live' : 'cardAction--repo'">
                                <span>{{ project.isLive ? ui.liveCta : ui.repoCta }}</span>
                                <svg class="ctaArrow" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 9L9 3M4 3h5v5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
                            </span>
                            <span class="cardDate">{{ formatDate(project.startDate, project.endDate) }}</span>
                        </div>
                    </div>
                </a>
            </div>

            <!-- Tier 3: Structured 3-Column Grid -->
            <div v-if="gridProjects.length" class="projectsGrid">
                <a
                    v-for="project in gridProjects"
                    :key="project.img"
                    :href="project.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="projectCard"
                >
                    <img
                        :src="'./img/project/' + project.img + '.png'"
                        :alt="project.name"
                        class="cardBg"
                        loading="lazy"
                    >
                    <div class="cardScrim" aria-hidden="true"></div>
                    <div class="cardTop">
                        <span class="stackPill">{{ project.stack.join(' · ') }}</span>
                    </div>
                    <div class="cardContent">
                        <h3 class="projectName">{{ project.name }}</h3>
                        <p class="projectDescription">{{ project.description }}</p>
                        <div class="cardFooter">
                            <span class="cardAction" :class="project.isLive ? 'cardAction--live' : 'cardAction--repo'">
                                <span>{{ project.isLive ? ui.liveCta : ui.repoCta }}</span>
                                <svg class="ctaArrow" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 9L9 3M4 3h5v5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
                            </span>
                            <span class="cardDate">{{ formatDate(project.startDate, project.endDate) }}</span>
                        </div>
                    </div>
                </a>
            </div>
        </div>

        <div v-if="showArchiveToggle" class="archiveToggleWrap">
            <button
                type="button"
                class="archiveToggleBtn"
                :aria-expanded="showArchive"
                @click="toggleArchive"
            >
                <span>{{ showArchive ? ui.hideArchive : ui.showArchive(hiddenCount) }}</span>
                <svg class="toggleArrow" :class="{ open: showArchive }" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 2.5v7M3 6.5l3 3 3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
        </div>
    </section>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps(["language"]);

const sectionRef = ref(null);
const activeFilter = ref('all');
const showArchive = ref(false);

const langKey = computed(() => (props.language === 'English' ? 'English' : 'French'));

const content = {
    French: {
        title: 'Projets',
        filterLabel: 'Filtrer les projets par domaine',
        filters: {
            all: 'Tous',
            systemsAi: 'Systèmes & IA',
            webMobile: 'Web & Mobile',
            live: 'Démos live'
        },
        liveCta: 'Tester la démo live',
        repoCta: 'Voir le code sur GitHub',
        showArchive: (n) => `Afficher les ${n} autres projets`,
        hideArchive: 'Masquer les archives'
    },
    English: {
        title: 'Projects',
        filterLabel: 'Filter projects by domain',
        filters: {
            all: 'All',
            systemsAi: 'Systems & AI',
            webMobile: 'Web & Mobile',
            live: 'Live demos'
        },
        liveCta: 'Open live demo',
        repoCta: 'View code on GitHub',
        showArchive: (n) => `Show ${n} more projects`,
        hideArchive: 'Hide archive'
    }
};

const ui = computed(() => content[langKey.value]);

const filterTabs = computed(() => [
    { id: 'all', label: ui.value.filters.all },
    { id: 'systems-ai', label: ui.value.filters.systemsAi },
    { id: 'web-mobile', label: ui.value.filters.webMobile },
    { id: 'live', label: ui.value.filters.live }
]);

const setFilter = (id) => {
    activeFilter.value = id;
    if (id !== 'all') {
        showArchive.value = false;
    }
};

const capitalize = (str) => (str ? str.charAt(0).toUpperCase() + str.slice(1) : '');

const formatDate = (start, end) => {
    if (!start || !end) return '';
    const options = { month: 'short', year: 'numeric' };
    const locale = langKey.value === 'French' ? 'fr-FR' : 'en-US';

    const startStr = capitalize(start.toLocaleDateString(locale, options));

    const now = new Date();
    const isNow = end.getFullYear() === now.getFullYear() && end.getMonth() === now.getMonth();

    const endStr = isNow
        ? (langKey.value === 'French' ? "Aujourd'hui" : 'Present')
        : capitalize(end.toLocaleDateString(locale, options));

    if (startStr === endStr && !isNow) return startStr;
    return `${startStr} - ${endStr}`;
};

const projectsData = {
    French: [
        {
            name: 'Réseaux de neurones artificiels',
            img: 'IADetecteurDeNombre',
            watermark: 'IA',
            context: 'Projet personnel',
            description:
                'Conception et entraînement de réseaux de neurones (MLP, CNN) sans bibliothèque de Deep Learning haut niveau, avec rétropropagation et descente de gradient codées depuis les primitives mathématiques.',
            stack: ['Python', 'NumPy', 'SciPy', 'MLP / CNN'],
            link: 'https://pollamothe.fr/IA',
            isLive: true,
            domain: 'systems-ai',
            startDate: new Date(2024, 8),
            endDate: new Date()
        },
        {
            name: 'Mini-KVS',
            img: 'MiniKVS',
            watermark: 'KVS',
            context: 'Projet personnel',
            description:
                'Moteur de base de données clé-valeur léger et persistant entièrement codé en C, avec table de hachage, sérialisation binaire sur disque et interface REPL.',
            stack: ['C', 'Système', 'Base de données'],
            link: 'https://github.com/PolLamothe/Mini-KVS',
            isLive: false,
            domain: 'systems-ai',
            startDate: new Date(2026, 1),
            endDate: new Date(2026, 3)
        },
        {
            name: 'PolyHash',
            img: 'PolyHash',
            watermark: 'HASH',
            context: 'Projet en équipe',
            description:
                'Résolution du problème « Traffic Signaling » du Google Hash Code 2021 : simulation de trafic et optimisation algorithmique des cycles de feux tricolores en Python.',
            stack: ['Python', 'Algorithmie', 'Équipe'],
            link: 'https://github.com/PolLamothe/PolyHash',
            isLive: false,
            domain: 'systems-ai',
            startDate: new Date(2025, 10),
            endDate: new Date(2026, 0)
        },
        {
            name: 'Laurelin',
            img: 'Laurelin',
            watermark: 'WEB',
            context: 'Projet en équipe',
            description:
                'Conception complète d’une boutique e-commerce pour une marque fictive : architecture backend avec API Laravel, base SQL et interface utilisateur réactive sous Vue.js.',
            stack: ['PHP / Laravel', 'Vue.js', 'SQL'],
            link: 'https://pollamothe.fr/Laurelin',
            isLive: true,
            domain: 'web-mobile',
            startDate: new Date(2024, 11),
            endDate: new Date(2025, 0)
        },
        {
            name: 'PolyRide',
            img: 'PolyRide',
            watermark: 'RIDE',
            context: 'Polytech Nantes',
            description:
                'Plateforme de covoiturage entre étudiants réalisée en méthode Scrum dans le cadre de mes études à Polytech Nantes.',
            stack: ['Node.js', 'React', 'MongoDB', 'Scrum'],
            link: 'https://pollamothe.fr/polyride/',
            isLive: true,
            domain: 'web-mobile',
            startDate: new Date(2025, 10),
            endDate: new Date(2025, 10)
        },
        {
            name: 'Simulateur de collisions',
            img: 'PhysicSimulator',
            watermark: 'SIM',
            context: 'Projet personnel',
            description:
                'Moteur de simulation de collisions élastiques 2D en JavaScript natif avec réglages interactifs de gravité, friction et vitesse.',
            stack: ['JavaScript', 'HTML / CSS', 'Math'],
            link: 'https://pollamothe.github.io/Collision-Simulator/',
            isLive: true,
            domain: 'systems-ai',
            startDate: new Date(2025, 8),
            endDate: new Date(2025, 8)
        },
        {
            name: 'Projet Quadtree',
            img: 'Quadtree',
            watermark: 'GO',
            context: 'Projet universitaire',
            description:
                'Jeu vidéo 2D codé en Golang avec la bibliothèque Ebiten, structuré autour d’un partitionnement spatial par arbre quaternaire et mode réseau.',
            stack: ['Golang', 'Réseaux', 'Ebiten'],
            link: 'https://github.com/PolLamothe/Quadtree',
            isLive: false,
            domain: 'systems-ai',
            startDate: new Date(2023, 9),
            endDate: new Date(2024, 0)
        },
        {
            name: 'PolyUno',
            img: 'PolyUno',
            watermark: 'NET',
            context: 'Projet en équipe',
            description:
                'Jeu Uno fonctionnant en réseau de façon décentralisée entre plusieurs postes sans serveur central.',
            stack: ['Python', 'Réseaux', 'Équipe'],
            link: 'https://github.com/PolLamothe/PolyUno',
            isLive: false,
            domain: 'systems-ai',
            startDate: new Date(2024, 4),
            endDate: new Date(2024, 5)
        },
        {
            name: 'Kiwi Movie',
            img: 'KiwiMovie',
            watermark: 'APP',
            context: 'Projet mobile',
            description:
                'Application mobile Android native en Kotlin permettant de parcourir et rechercher le catalogue films et séries via l’API TMDB.',
            stack: ['Kotlin', 'Android', 'API REST'],
            link: 'https://github.com/PolLamothe/KiwiMovie',
            isLive: false,
            domain: 'web-mobile',
            startDate: new Date(2025, 2),
            endDate: new Date(2025, 4)
        },
        {
            name: 'Note If',
            img: 'NoteIf',
            watermark: 'EXT',
            context: 'Projet en équipe',
            description:
                'Extension navigateur permettant aux étudiants nantais d’être avertis dès la publication de nouvelles notes.',
            stack: ['Node.js', 'MongoDB', 'HTML / CSS'],
            link: 'https://github.com/PolLamothe/NoteIf',
            isLive: false,
            domain: 'web-mobile',
            startDate: new Date(2024, 0),
            endDate: new Date(2024, 1)
        },
        {
            name: 'Instinct-If',
            img: 'InstinctIf',
            watermark: 'PLAY',
            context: 'Projet personnel',
            description:
                'Portail web regroupant plusieurs mini-jeux classiques codés en JavaScript pur (Tetris, Démineur, Snake).',
            stack: ['JavaScript', 'HTML / CSS'],
            link: 'https://pollamothe.github.io/Instinct-If/',
            isLive: true,
            domain: 'web-mobile',
            startDate: new Date(2024, 1),
            endDate: new Date(2024, 2)
        },
        {
            name: 'Villa Loch Crenn',
            img: 'LochCrenn',
            watermark: 'SITE',
            context: 'Site vitrine',
            description:
                'Site vitrine conçu et mis en production pour la présentation et la location saisonnière d’une maison.',
            stack: ['PHP', 'JavaScript', 'HTML / CSS'],
            link: 'https://www.villalochcrenn.fr',
            isLive: true,
            domain: 'web-mobile',
            startDate: new Date(2022, 11),
            endDate: new Date(2023, 2)
        }
    ],
    English: [
        {
            name: 'Artificial Neural Networks',
            img: 'IADetecteurDeNombre',
            watermark: 'AI',
            context: 'Personal project',
            description:
                'Design and training of neural networks (MLP, CNN) without high-level Deep Learning frameworks, coding backpropagation and gradient descent directly from mathematical primitives.',
            stack: ['Python', 'NumPy', 'SciPy', 'MLP / CNN'],
            link: 'https://pollamothe.fr/IA',
            isLive: true,
            domain: 'systems-ai',
            startDate: new Date(2024, 8),
            endDate: new Date()
        },
        {
            name: 'Mini-KVS',
            img: 'MiniKVS',
            watermark: 'KVS',
            context: 'Personal project',
            description:
                'Lightweight persistent key-value database engine written entirely in C, featuring a custom hash map, binary disk serialization, and a REPL interface.',
            stack: ['C', 'Systems', 'Database'],
            link: 'https://github.com/PolLamothe/Mini-KVS',
            isLive: false,
            domain: 'systems-ai',
            startDate: new Date(2026, 1),
            endDate: new Date(2026, 3)
        },
        {
            name: 'PolyHash',
            img: 'PolyHash',
            watermark: 'HASH',
            context: 'Team project',
            description:
                'Solution to the Google Hash Code 2021 Traffic Signaling challenge: traffic simulation and algorithmic optimization of traffic light schedules in Python.',
            stack: ['Python', 'Algorithms', 'Team'],
            link: 'https://github.com/PolLamothe/PolyHash',
            isLive: false,
            domain: 'systems-ai',
            startDate: new Date(2025, 10),
            endDate: new Date(2026, 0)
        },
        {
            name: 'Laurelin',
            img: 'Laurelin',
            watermark: 'WEB',
            context: 'Team project',
            description:
                'Full e-commerce storefront for a fictional brand featuring a Laravel REST backend, relational SQL schema, and reactive Vue.js frontend.',
            stack: ['PHP / Laravel', 'Vue.js', 'SQL'],
            link: 'https://pollamothe.fr/Laurelin',
            isLive: true,
            domain: 'web-mobile',
            startDate: new Date(2024, 11),
            endDate: new Date(2025, 0)
        },
        {
            name: 'PolyRide',
            img: 'PolyRide',
            watermark: 'RIDE',
            context: 'Polytech Nantes',
            description:
                'Student carpooling web platform built with Scrum methodology during my engineering coursework at Polytech Nantes.',
            stack: ['Node.js', 'React', 'MongoDB', 'Scrum'],
            link: 'https://pollamothe.fr/polyride/',
            isLive: true,
            domain: 'web-mobile',
            startDate: new Date(2025, 10),
            endDate: new Date(2025, 10)
        },
        {
            name: 'Collision Simulator',
            img: 'PhysicSimulator',
            watermark: 'SIM',
            context: 'Personal project',
            description:
                'Interactive 2D elastic collision engine written in vanilla JavaScript with live gravity, friction, and speed controls.',
            stack: ['JavaScript', 'HTML / CSS', 'Math'],
            link: 'https://pollamothe.github.io/Collision-Simulator/',
            isLive: true,
            domain: 'systems-ai',
            startDate: new Date(2025, 8),
            endDate: new Date(2025, 8)
        },
        {
            name: 'Quadtree Project',
            img: 'Quadtree',
            watermark: 'GO',
            context: 'University project',
            description:
                '2D video game coded in Golang with Ebiten, built around spatial quadtree partitioning and networked play.',
            stack: ['Golang', 'Networking', 'Ebiten'],
            link: 'https://github.com/PolLamothe/Quadtree',
            isLive: false,
            domain: 'systems-ai',
            startDate: new Date(2023, 9),
            endDate: new Date(2024, 0)
        },
        {
            name: 'PolyUno',
            img: 'PolyUno',
            watermark: 'NET',
            context: 'Team project',
            description:
                'Multiplayer Uno card game running over a decentralized peer network without a central server.',
            stack: ['Python', 'Networking', 'Team'],
            link: 'https://github.com/PolLamothe/PolyUno',
            isLive: false,
            domain: 'systems-ai',
            startDate: new Date(2024, 4),
            endDate: new Date(2024, 5)
        },
        {
            name: 'Kiwi Movie',
            img: 'KiwiMovie',
            watermark: 'APP',
            context: 'Mobile project',
            description:
                'Native Android mobile application written in Kotlin for browsing and searching movies via the TMDB API.',
            stack: ['Kotlin', 'Android', 'REST API'],
            link: 'https://github.com/PolLamothe/KiwiMovie',
            isLive: false,
            domain: 'web-mobile',
            startDate: new Date(2025, 2),
            endDate: new Date(2025, 4)
        },
        {
            name: 'Note If',
            img: 'NoteIf',
            watermark: 'EXT',
            context: 'Team project',
            description:
                'Web browser extension alerting Nantes students whenever new university grades are published.',
            stack: ['Node.js', 'MongoDB', 'HTML / CSS'],
            link: 'https://github.com/PolLamothe/NoteIf',
            isLive: false,
            domain: 'web-mobile',
            startDate: new Date(2024, 0),
            endDate: new Date(2024, 1)
        },
        {
            name: 'Instinct-If',
            img: 'InstinctIf',
            watermark: 'PLAY',
            context: 'Personal project',
            description:
                'Web portal gathering classic browser mini-games written in vanilla JavaScript (Tetris, Minesweeper, Snake).',
            stack: ['JavaScript', 'HTML / CSS'],
            link: 'https://pollamothe.github.io/Instinct-If/',
            isLive: true,
            domain: 'web-mobile',
            startDate: new Date(2024, 1),
            endDate: new Date(2024, 2)
        },
        {
            name: 'Villa Loch Crenn',
            img: 'LochCrenn',
            watermark: 'SITE',
            context: 'Client website',
            description:
                'Production showcase website built for presenting and booking a seasonal holiday rental house.',
            stack: ['PHP', 'JavaScript', 'HTML / CSS'],
            link: 'https://www.villalochcrenn.fr',
            isLive: true,
            domain: 'web-mobile',
            startDate: new Date(2022, 11),
            endDate: new Date(2023, 2)
        }
    ]
};

const filteredProjects = computed(() => {
    const all = projectsData[langKey.value] || projectsData.French;
    if (activeFilter.value === 'systems-ai') {
        return all.filter((p) => p.domain === 'systems-ai');
    }
    if (activeFilter.value === 'web-mobile') {
        return all.filter((p) => p.domain === 'web-mobile');
    }
    if (activeFilter.value === 'live') {
        return all.filter((p) => p.isLive);
    }
    return all;
});

const visibleProjects = computed(() => {
    if (activeFilter.value === 'all' && !showArchive.value) {
        return filteredProjects.value.slice(0, 6);
    }
    return filteredProjects.value;
});

const leadProject = computed(() => visibleProjects.value[0] || null);
const featuredDuo = computed(() => visibleProjects.value.slice(1, 3));
const gridProjects = computed(() => visibleProjects.value.slice(3));

// 3 -> 4 -> 2 MLP schematic coordinates for synaptic forward-propagation on the AI showcase
const mlpLayers = [
    [
        { x: 16, y: 22, r: 4, layer: 1 },
        { x: 16, y: 53, r: 4, layer: 1 },
        { x: 16, y: 84, r: 4, layer: 1 }
    ],
    [
        { x: 78, y: 14, r: 4, layer: 2 },
        { x: 78, y: 40, r: 4, layer: 2 },
        { x: 78, y: 66, r: 4, layer: 2 },
        { x: 78, y: 92, r: 4, layer: 2 }
    ],
    [
        { x: 140, y: 36, r: 4.8, layer: 3, winner: true },
        { x: 140, y: 70, r: 4, layer: 3 }
    ]
];

const mlpNodes = mlpLayers.flat();

const makeCurve = (a, b) => {
    const mx = (a.x + b.x) / 2;
    return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
};

const mlpEdges = [
    ...mlpLayers[0].flatMap((a) => mlpLayers[1].map((b) => ({ d: makeCurve(a, b) }))),
    ...mlpLayers[1].flatMap((a) => mlpLayers[2].map((b) => ({ d: makeCurve(a, b) })))
];

const mlpActiveEdges = [
    // Layer 1 -> Layer 2 weighted forward pass
    { d: makeCurve(mlpLayers[0][0], mlpLayers[1][0]), layer: 1, delay: '0ms' },
    { d: makeCurve(mlpLayers[0][0], mlpLayers[1][1]), layer: 1, delay: '40ms' },
    { d: makeCurve(mlpLayers[0][1], mlpLayers[1][1]), layer: 1, delay: '20ms' },
    { d: makeCurve(mlpLayers[0][1], mlpLayers[1][2]), layer: 1, delay: '60ms' },
    { d: makeCurve(mlpLayers[0][2], mlpLayers[1][2]), layer: 1, delay: '45ms' },
    { d: makeCurve(mlpLayers[0][2], mlpLayers[1][3]), layer: 1, delay: '80ms' },
    // Layer 2 -> Winning Output (top neuron)
    { d: makeCurve(mlpLayers[1][0], mlpLayers[2][0]), layer: 2, delay: '250ms' },
    { d: makeCurve(mlpLayers[1][1], mlpLayers[2][0]), layer: 2, delay: '280ms' },
    { d: makeCurve(mlpLayers[1][2], mlpLayers[2][0]), layer: 2, delay: '310ms' },
    { d: makeCurve(mlpLayers[1][3], mlpLayers[2][1]), layer: 2, delay: '330ms' }
];

const hiddenCount = computed(() => {
    if (activeFilter.value !== 'all') return 0;
    return Math.max(0, filteredProjects.value.length - 6);
});

const showArchiveToggle = computed(() => activeFilter.value === 'all' && hiddenCount.value > 0);

const toggleArchive = () => {
    const wasExpanded = showArchive.value;
    showArchive.value = !wasExpanded;

    if (wasExpanded && sectionRef.value && sectionRef.value.getBoundingClientRect().top < 0) {
        sectionRef.value.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};
</script>

<style scoped>
#projects {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: clamp(64px, 7vw, 104px);
    padding: 28px 20px 0 20px;
    scroll-margin-top: 96px;
    width: 100%;
    box-sizing: border-box;
}

h2 {
    color: #FFE2AA;
    font-family: "HelveticaNeue", sans-serif;
    font-weight: 200;
    letter-spacing: 0.03em;
    text-align: center;
    font-size: var(--text-section);
    line-height: 1.06;
    margin: 0 0 24px 0;
    text-wrap: balance;
}

/* Connected borderless segmented filter rail */
.projFilterRail {
    display: inline-flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px;
    padding: 5px;
    margin-bottom: 32px;
    border-radius: 999px;
    background: rgba(38, 12, 16, 0.56);
    backdrop-filter: blur(18px);
    box-shadow: 0 12px 28px rgba(34, 8, 12, 0.24);
    max-width: 100%;
    box-sizing: border-box;
}

.projFilterBtn {
    appearance: none;
    border: none;
    background: transparent;
    color: rgba(255, 241, 224, 0.88);
    font-family: "Sansation", sans-serif;
    font-size: 14px;
    font-weight: 700;
    padding: 9px 18px;
    border-radius: 999px;
    cursor: pointer;
    transition:
        background-color 115ms ease,
        color 115ms ease,
        transform 115ms ease;
}

.projFilterBtn:hover {
    color: #FFFFFF;
    background: rgba(255, 226, 170, 0.14);
}

.projFilterBtn.active {
    background: #FFE2AA;
    color: #3D1118;
    box-shadow: 0 6px 16px rgba(34, 8, 12, 0.24);
}

.projFilterBtn:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 2px;
}

.projectsStage {
    display: flex;
    flex-direction: column;
    gap: clamp(18px, 2vw, 24px);
    width: min(88vw, 1140px);
    max-width: 100%;
    box-sizing: border-box;
}

/* Tier 1: Lead Editorial 2-Panel Showcase */
.leadProject {
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    border-radius: 28px;
    overflow: hidden;
    text-decoration: none;
    background: #240A0E;
    box-shadow: 0 22px 44px rgba(32, 6, 10, 0.34);
    transition:
        transform 210ms cubic-bezier(0.22, 1, 0.36, 1),
        box-shadow 210ms ease;
}

.leadProject:hover,
.leadProject:focus-visible {
    transform: translateY(-4px);
    box-shadow: 0 28px 52px rgba(32, 6, 10, 0.44);
}

.leadProject:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 4px;
}

.leadMedia {
    position: relative;
    min-height: 310px;
    overflow: hidden;
    background: #240A0E;
}

.leadImg {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 340ms cubic-bezier(0.22, 1, 0.36, 1);
}

.leadProject:hover .leadImg,
.leadProject:focus-visible .leadImg {
    transform: scale(1.04);
}

.leadBody {
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #FFE2AA 0%, #F7C99E 100%);
    padding: clamp(24px, 3vw, 36px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 12px;
    box-sizing: border-box;
}

.leadWatermark {
    position: absolute;
    right: -10px;
    bottom: -18px;
    font-family: "Climate Crisis", sans-serif;
    font-size: clamp(64px, 7vw, 104px);
    line-height: 0.88;
    color: rgba(149, 57, 32, 0.11);
    pointer-events: none;
    user-select: none;
    white-space: nowrap;
}

/* Synaptic forward-propagation schematic (AI showcase only) */
.synapseNet {
    position: absolute;
    top: 20px;
    right: 22px;
    width: 142px;
    height: 96px;
    z-index: 0;
    pointer-events: none;
    overflow: visible;
}

.leadBody--withSynapse .leadMeta,
.leadBody--withSynapse .leadTitle {
    max-width: calc(100% - 148px);
}

.synEdgesBase path {
    stroke: rgba(132, 43, 30, 0.22);
    stroke-width: 1.15;
    stroke-linecap: round;
}

.synEdgePulse--l1,
.synEdgePulse--l2 {
    stroke: #953920;
    stroke-width: 1.9;
    stroke-linecap: round;
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    opacity: 0;
    transition:
        stroke-dashoffset 280ms cubic-bezier(0.22, 1, 0.36, 1) 0ms,
        opacity 180ms ease 0ms;
}

.synEdgePulse--l2 {
    stroke: #581F25;
    stroke-width: 2.1;
}

.leadProject:hover .synEdgePulse--l1,
.leadProject:focus-visible .synEdgePulse--l1,
.leadProject:hover .synEdgePulse--l2,
.leadProject:focus-visible .synEdgePulse--l2 {
    stroke-dashoffset: 0;
    opacity: 0.92;
    transition:
        stroke-dashoffset 360ms cubic-bezier(0.22, 1, 0.36, 1) var(--syn-delay, 0ms),
        opacity 140ms ease var(--syn-delay, 0ms);
}

.synNode {
    fill: #FFE2AA;
    stroke: rgba(132, 43, 30, 0.52);
    stroke-width: 1.6;
    transition:
        fill 180ms ease,
        stroke 180ms ease,
        transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
    transform-box: fill-box;
    transform-origin: center;
}

.leadProject:hover .synNode--l1,
.leadProject:focus-visible .synNode--l1 {
    fill: #C8472B;
    stroke: #581F25;
    transition-delay: 0ms;
}

.leadProject:hover .synNode--l2,
.leadProject:focus-visible .synNode--l2 {
    fill: #953920;
    stroke: #581F25;
    transition-delay: 220ms;
}

.leadProject:hover .synNode--winner,
.leadProject:focus-visible .synNode--winner {
    fill: #581F25;
    stroke: #3D1118;
    transform: scale(1.22);
    transition-delay: 440ms;
}

.synWinnerHalo {
    fill: none;
    stroke: #581F25;
    stroke-width: 1.4;
    opacity: 0;
    transform: scale(0.55);
    transform-box: fill-box;
    transform-origin: center;
    transition:
        opacity 200ms ease 0ms,
        transform 240ms cubic-bezier(0.22, 1, 0.36, 1) 0ms;
}

.leadProject:hover .synWinnerHalo,
.leadProject:focus-visible .synWinnerHalo {
    opacity: 0.42;
    transform: scale(1.1);
    transition:
        opacity 240ms ease 460ms,
        transform 340ms cubic-bezier(0.22, 1, 0.36, 1) 460ms;
}

.leadMeta {
    position: relative;
    z-index: 1;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 7px;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-xs);
    font-weight: 700;
    color: #842B1E;
}

.metaSep {
    opacity: 0.65;
}

.leadTitle {
    position: relative;
    z-index: 1;
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: clamp(26px, 2.3vw, 33px);
    font-weight: 700;
    line-height: 1.16;
    color: #4C151B;
    text-wrap: balance;
}

.leadDescription {
    position: relative;
    z-index: 1;
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-body);
    line-height: 1.54;
    color: #3D1118;
    max-width: 48ch;
    text-wrap: pretty;
}

.leadStack {
    position: relative;
    z-index: 1;
    margin: 2px 0 6px 0;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-xs);
    font-weight: 700;
    color: #581F25;
}

.leadCta {
    position: relative;
    z-index: 1;
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    border-radius: 999px;
    background: #581F25;
    color: #FFF4DF;
    font-family: "Sansation", sans-serif;
    font-size: 14px;
    font-weight: 700;
    transition:
        background-color 160ms ease,
        transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}

.leadProject:hover .leadCta,
.leadProject:focus-visible .leadCta {
    background: #3D1118;
}

.ctaArrow {
    width: 11px;
    height: 11px;
    flex-shrink: 0;
    transform: translateY(-0.5px);
    transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}

.leadProject:hover .ctaArrow,
.projectCard:hover .ctaArrow {
    transform: translate(2px, -2.5px);
}

/* Tier 2: Featured Asymmetric Duo */
.featuredDuo {
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: clamp(18px, 2vw, 24px);
}

/* Tier 3: Secondary 3-Column Grid */
.projectsGrid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(16px, 1.8vw, 22px);
}

.projectCard {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 276px;
    padding: 20px 22px;
    border-radius: 22px;
    overflow: hidden;
    text-decoration: none;
    box-sizing: border-box;
    background-color: #260A0F;
    box-shadow: 0 16px 32px rgba(32, 6, 10, 0.28);
    transition:
        transform 210ms cubic-bezier(0.22, 1, 0.36, 1),
        box-shadow 210ms ease;
}

.projectCard--featured {
    min-height: 312px;
    padding: 24px 28px;
    border-radius: 24px;
}

.projectCard:hover,
.projectCard:focus-visible {
    transform: translateY(-4px);
    box-shadow: 0 22px 42px rgba(32, 6, 10, 0.42);
}

.projectCard:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 4px;
}

.cardBg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 0;
    transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
}

.projectCard:hover .cardBg,
.projectCard:focus-visible .cardBg {
    transform: scale(1.05);
}

.cardScrim {
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(
        180deg,
        rgba(38, 10, 14, 0.1) 0%,
        rgba(36, 9, 14, 0.34) 24%,
        rgba(32, 8, 12, 0.86) 44%,
        rgba(28, 7, 11, 0.96) 72%,
        rgba(24, 5, 9, 0.99) 100%
    );
}

.cardTop {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: flex-start;
}

.stackPill {
    display: inline-block;
    background-color: #FF8C6C;
    color: #2B080D;
    font-family: "Sansation", sans-serif;
    font-size: 12.5px;
    font-weight: 700;
    line-height: 1.25;
    padding: 5px 14px;
    border-radius: 999px;
    max-width: 100%;
    box-sizing: border-box;
    box-shadow: 0 4px 14px rgba(24, 5, 9, 0.34);
}

.cardContent {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 7px;
    padding-top: 28px;
}

.projectName {
    margin: 0;
    font-family: "HelveticaNeue", sans-serif;
    font-size: var(--text-card);
    font-weight: 200;
    letter-spacing: 0.02em;
    line-height: 1.16;
    color: #FFF8EE;
    text-wrap: balance;
}

.projectCard:not(.projectCard--featured) .projectName {
    font-size: clamp(22px, 1.8vw, 26px);
}

.projectDescription {
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-body);
    line-height: 1.48;
    color: rgba(255, 244, 230, 0.92);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-wrap: pretty;
}

.cardFooter {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 6px 12px;
    margin-top: 6px;
}

.cardAction {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: "Sansation", sans-serif;
    font-size: 13.5px;
    font-weight: 700;
    line-height: 1.2;
}

.cardAction--live {
    color: #FFE2AA;
}

.cardAction--repo {
    color: #FF8C6C;
}

.cardDate {
    font-family: "Sansation", sans-serif;
    font-size: 12.5px;
    line-height: 1.2;
    color: rgba(255, 232, 206, 0.8);
    white-space: nowrap;
}

/* Archive Toggle */
.archiveToggleWrap {
    display: flex;
    justify-content: center;
    margin-top: 28px;
}

.archiveToggleBtn {
    appearance: none;
    border: none;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 12px 24px;
    border-radius: 999px;
    background: rgba(38, 12, 16, 0.62);
    backdrop-filter: blur(16px);
    color: #FFE2AA;
    font-family: "Sansation", sans-serif;
    font-size: 14.5px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 12px 26px rgba(32, 6, 10, 0.26);
    transition:
        background-color 160ms ease,
        color 160ms ease,
        transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}

.archiveToggleBtn:hover,
.archiveToggleBtn:focus-visible {
    background: #FFE2AA;
    color: #3D1118;
    transform: translateY(-2px);
}

.archiveToggleBtn:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 3px;
}

.toggleArrow {
    width: 12px;
    height: 12px;
    flex-shrink: 0;
    transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.toggleArrow.open {
    transform: rotate(180deg);
}

@media screen and (max-width: 1024px) {
    .projectsStage {
        width: 92vw;
    }

    .leadProject {
        grid-template-columns: 1fr;
    }

    .leadMedia {
        aspect-ratio: auto;
        min-height: 0;
        padding: 12px 12px 0 12px;
        background: #240A0E;
    }

    .leadImg {
        height: auto;
        object-fit: contain;
        border-radius: 14px 14px 0 0;
    }

    .featuredDuo {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .projectsGrid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media screen and (max-width: 700px) {
    #projects {
        margin-top: 48px;
        padding: 18px 18px 0 18px;
        scroll-margin-top: 84px;
    }

    h2 {
        font-size: var(--text-section);
        margin-bottom: 18px;
    }

    .projFilterRail {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        width: 100%;
        border-radius: 22px;
        padding: 5px;
        gap: 4px;
        margin-bottom: 22px;
    }

    .projFilterBtn {
        width: 100%;
        padding: 9px 10px;
        font-size: 13.5px;
        border-radius: 17px;
        text-align: center;
    }

    .projectsStage {
        width: 100%;
        gap: 16px;
    }

    .leadProject {
        border-radius: 22px;
    }

    .leadMedia {
        padding: 10px 10px 0 10px;
    }

    .leadImg {
        border-radius: 12px 12px 0 0;
    }

    .leadBody {
        padding: 20px 18px 22px 18px;
        gap: 10px;
    }

    .leadBody--withSynapse .leadMeta,
    .leadBody--withSynapse .leadTitle {
        max-width: 100%;
    }

    .synapseNet {
        top: auto;
        bottom: 14px;
        right: 16px;
        width: 102px;
        height: 68px;
        opacity: 0.72;
    }

    .leadWatermark {
        font-size: 56px;
        right: -6px;
        bottom: -12px;
    }

    .leadTitle {
        font-size: 24px;
    }

    .leadDescription {
        font-size: var(--text-body);
    }

    .featuredDuo,
    .projectsGrid {
        grid-template-columns: 1fr;
        gap: 16px;
    }

    .projectCard,
    .projectCard--featured {
        min-height: 235px;
        padding: 18px;
        border-radius: 20px;
    }

    .cardContent {
        padding-top: 24px;
    }

    .projectName {
        font-size: 23px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .projFilterBtn,
    .leadProject,
    .leadImg,
    .leadCta,
    .ctaArrow,
    .synEdgePulse--l1,
    .synEdgePulse--l2,
    .synNode,
    .synWinnerHalo,
    .projectCard,
    .cardBg,
    .archiveToggleBtn,
    .toggleArrow {
        transition: none;
    }

    .leadProject:hover,
    .leadProject:focus-visible,
    .leadProject:hover .leadImg,
    .leadProject:focus-visible .leadImg,
    .leadProject:hover .ctaArrow,
    .projectCard:hover,
    .projectCard:focus-visible,
    .projectCard:hover .cardBg,
    .projectCard:focus-visible .cardBg,
    .projectCard:hover .ctaArrow,
    .archiveToggleBtn:hover,
    .archiveToggleBtn:focus-visible {
        transform: none;
    }
}
</style>
