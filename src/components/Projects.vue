<template>
    <section id="projects" ref="sectionRef">
        <h1>{{ currentContent.title }}</h1>
        <div class="projectsGrid">
            <a
                v-for="project in displayedProjects"
                :key="project.img"
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                :ref="el => setCardRef(el, project.img)"
                class="projectCard"
                :class="{ visible: visibleCards[project.img] }"
            >
                <img
                    :src="'/img/project/' + project.img + '.png'"
                    :alt="project.name"
                    class="cardBg"
                    loading="lazy"
                >
                <div class="cardOverlay"></div>
                <div class="cardTop">
                    <span class="stackPill">{{ project.stack.join(' - ') }}</span>
                </div>
                <div class="cardContent">
                    <div class="titleGroup">
                        <h2 class="projectName">{{ project.name }}</h2>
                        <p class="projectDate">{{ formatDate(project.startDate, project.endDate) }}</p>
                    </div>
                    <p class="projectDescription">{{ project.description }}</p>
                </div>
            </a>
        </div>
        <div v-if="canLoadMore || canCollapse" class="loadMoreWrapper">
            <button
                v-if="canLoadMore"
                type="button"
                class="loadMoreBtn"
                @click="loadMore"
            >
                <span>{{ currentContent.loadMore }}</span>
                <span class="remainingBadge">+{{ remainingCount }}</span>
                <svg class="btnChevron" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </button>
            <button
                v-else-if="canCollapse"
                type="button"
                class="loadMoreBtn loadMoreBtn--secondary"
                @click="collapseProjects"
            >
                <span>{{ currentContent.showLess }}</span>
                <svg class="btnChevron btnChevron--up" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </button>
        </div>
    </section>
</template>

<script setup>
    import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

    const props = defineProps(["language"]);

    const sectionRef = ref(null);
    const cardElements = new Map();
    const observedKeys = new Set();
    const visibleCards = ref({});
    let observer = null;
    const revealTimers = [];

    const getInitialCount = (mode) => {
        if (mode === 'mobile') return 4;
        if (mode === 'tablet') return 6;
        return Infinity;
    };

    const getStepCount = (mode) => {
        if (mode === 'mobile') return 4;
        if (mode === 'tablet') return 6;
        return Infinity;
    };

    const getViewportMode = () => {
        if (typeof window === 'undefined') return 'desktop';
        if (window.matchMedia('(max-width: 700px)').matches) return 'mobile';
        if (window.matchMedia('(max-width: 1050px)').matches) return 'tablet';
        return 'desktop';
    };

    const viewportMode = ref(getViewportMode());
    const visibleCount = ref(getInitialCount(viewportMode.value));

    let mobileQuery = null;
    let tabletQuery = null;

    const updateViewportMode = () => {
        const nextMode = mobileQuery.matches
            ? 'mobile'
            : tabletQuery.matches
                ? 'tablet'
                : 'desktop';

        if (nextMode !== viewportMode.value) {
            viewportMode.value = nextMode;
            visibleCount.value = getInitialCount(nextMode);
        }
    };

    const setCardRef = (el, key) => {
        if (el) {
            el.dataset.key = key;
            cardElements.set(key, el);
            if (observer && !visibleCards.value[key] && !observedKeys.has(key)) {
                observedKeys.add(key);
                observer.observe(el);
            }
        } else {
            const prev = cardElements.get(key);
            if (prev && observer) {
                observer.unobserve(prev);
            }
            cardElements.delete(key);
            observedKeys.delete(key);
        }
    };

    onMounted(() => {
        mobileQuery = window.matchMedia('(max-width: 700px)');
        tabletQuery = window.matchMedia('(max-width: 1050px)');
        updateViewportMode();

        mobileQuery.addEventListener('change', updateViewportMode);
        tabletQuery.addEventListener('change', updateViewportMode);

        observer = new IntersectionObserver(
            (entries) => {
                const intersecting = entries.filter((entry) => entry.isIntersecting);
                intersecting.forEach((entry, order) => {
                    const key = entry.target.dataset.key;
                    observer.unobserve(entry.target);
                    const timer = setTimeout(() => {
                        if (cardElements.has(key)) {
                            visibleCards.value = { ...visibleCards.value, [key]: true };
                        }
                    }, order * 75);
                    revealTimers.push(timer);
                });
            },
            { threshold: 0.1 }
        );

        cardElements.forEach((el, key) => {
            if (!visibleCards.value[key] && !observedKeys.has(key)) {
                observedKeys.add(key);
                observer.observe(el);
            }
        });
    });

    onBeforeUnmount(() => {
        if (observer) observer.disconnect();
        revealTimers.forEach((timer) => clearTimeout(timer));
        if (mobileQuery) mobileQuery.removeEventListener('change', updateViewportMode);
        if (tabletQuery) tabletQuery.removeEventListener('change', updateViewportMode);
    });

    const content = {
        French: {
            title: "Projets",
            loadMore: "Charger plus",
            showLess: "Voir moins"
        },
        English: {
            title: "Projects",
            loadMore: "Load more",
            showLess: "Show less"
        }
    };

    const currentContent = computed(() => {
        return content[props.language] || content.French;
    });

    const capitalize = (str) => str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

    const formatDate = (start, end) => {
        if (!start || !end) return "";
        const options = { month: 'short', year: 'numeric' };
        const locale = props.language === 'French' ? 'fr-FR' : 'en-US';

        const startStr = capitalize(start.toLocaleDateString(locale, options));

        const now = new Date();
        const isNow = end.getFullYear() === now.getFullYear() && end.getMonth() === now.getMonth();

        const endStr = isNow
            ? (props.language === 'French' ? "Aujourd'hui" : 'Present')
            : capitalize(end.toLocaleDateString(locale, options));

        if (startStr === endStr && !isNow) return startStr;
        return `${startStr} - ${endStr}`;
    };

    const projectsData = {
        French: [
            {
                name : "Réseaux de neurones artificiels",
                img : "IADetecteurDeNombre",
                description : "Un projet de création d'IA from scratch avec diverses implémentations dans du machine learning",
                stack : ["Python","IA","Math"],
                link : "https://pollamothe.fr/IA",
                startDate : new Date(2024,8),
                endDate : new Date()
            },
            {
                name : "Mini-KVS",
                img : "MiniKVS",
                description : "Un moteur de base de données clé-valeur léger et persistant codé entièrement en C, avec table de hachage, sérialisation binaire et interface REPL",
                stack : ["C","Système","Base de données"],
                link : "https://github.com/PolLamothe/Mini-KVS",
                startDate : new Date(2026,1),
                endDate : new Date(2026,3)
            },
            {
                name : "PolyHash",
                img : "PolyHash",
                description : "Résolution du problème « Traffic Signaling » du Google Hash Code 2021 : simulation de trafic et optimisation algorithmique des feux tricolores en Python",
                stack : ["Python","Algorithmie","Équipe"],
                link : "https://github.com/PolLamothe/PolyHash",
                startDate : new Date(2025,10),
                endDate : new Date(2026,0)
            },
            {
                name : "PolyRide",
                img : "PolyRide",
                description : "Un site de covoiturage entre étudiants réalisé dans le cadre de mes études à Polytech Nantes",
                stack : ["NodeJS","ReactJS","Scrum","MongoDB"],
                link : "https://pollamothe.fr/polyride/",
                startDate : new Date(2025,10),
                endDate : new Date(2025,10)
            },
            {
                name : "Laurelin",
                img : "Laurelin",
                description : "Un site de e-commerce pour une marque fictive",
                stack : ["PHP/Laravel","HTML/CSS","JS/VueJS","SQL","Équipe"],
                link : "https://pollamothe.fr/Laurelin",
                startDate : new Date(2024,11),
                endDate : new Date(2025,0)
            },
            {
                name : "Simulateur de collisions",
                img : "PhysicSimulator",
                description : "Un simulateur de collisions codé en Javascript",
                stack : ["JS","HTML/CSS","Math"],
                link : "https://pollamothe.github.io/Collision-Simulator/",
                startDate : new Date(2025,8),
                endDate : new Date(2025,8)
            },
            {
                name : "Kiwi Movie",
                img : "KiwiMovie",
                description : "Une application mobile Android permettant de visualiser l'API TMDB",
                stack : ["Kotlin"],
                link : "https://github.com/PolLamothe/KiwiMovie",
                startDate : new Date(2025,2),
                endDate : new Date(2025,4)
            },
            {
                name : "Villa Loch Crenn",
                img : "LochCrenn",
                description : "Un site web vitrine pour la location saisonnière d’une maison",
                stack : ["HTML/CSS","JS","PHP"],
                link : "https://www.villalochcrenn.fr",
                startDate : new Date(2022,11),
                endDate : new Date(2023,2)
            },
            {
                name : "Instinct-If",
                img : "InstinctIf",
                description : "Un site de mini jeux",
                stack : ["HTML/CSS","JS"],
                link : "https://pollamothe.github.io/Instinct-If/",
                startDate : new Date(2024,1),
                endDate : new Date(2024,2)
            },
            {
                name : "Note If",
                img : "NoteIf",
                description : "Une extension pour navigateur web permettant aux étudiants de Nantes d’être avertis de publications de notes",
                stack : ["HTML/CSS","NodeJS","MongoDB","Équipe"],
                link : "https://github.com/PolLamothe/NoteIf",
                startDate : new Date(2024,0),
                endDate : new Date(2024,1)
            },
            {
                name : "Projet Quadtree",
                img : "Quadtree",
                description : "Un jeu vidéo codé en Golang utilisant la bibliothèque Ebiten",
                stack : ["Golang","Réseaux"],
                link : "https://github.com/PolLamothe/Quadtree",
                startDate : new Date(2023,9),
                endDate : new Date(2024,0),
            },
            {
                name : "PolyUno",
                img : "PolyUno",
                description : "Un jeu Uno fonctionnant en réseau de façon décentralisée",
                stack : ["Python","Réseaux","Équipe"],
                link : "https://github.com/PolLamothe/PolyUno",
                startDate : new Date(2024,4),
                endDate : new Date(2024,5),
            }
        ],
        English: [
            {
                name : "Artificial Neural Networks",
                img : "IADetecteurDeNombre",
                description : "An AI creation project from scratch with various machine learning implementations",
                stack : ["Python","AI","Math"],
                link : "https://pollamothe.fr/IA",
                startDate : new Date(2024,8),
                endDate : new Date()
            },
            {
                name : "Mini-KVS",
                img : "MiniKVS",
                description : "A lightweight, persistent key-value store written entirely in C, featuring a hash map, binary serialization, and a REPL interface",
                stack : ["C","Systems","Database"],
                link : "https://github.com/PolLamothe/Mini-KVS",
                startDate : new Date(2026,1),
                endDate : new Date(2026,3)
            },
            {
                name : "PolyHash",
                img : "PolyHash",
                description : "Solution to the Google Hash Code 2021 'Traffic Signaling' problem: traffic simulation and algorithmic optimization of traffic light schedules in Python",
                stack : ["Python","Algorithms","Team"],
                link : "https://github.com/PolLamothe/PolyHash",
                startDate : new Date(2025,10),
                endDate : new Date(2026,0)
            },
            {
                name : "PolyRide",
                img : "PolyRide",
                description : "A carpooling website for students created as part of my studies at Polytech Nantes",
                stack : ["NodeJS","ReactJS","Scrum","MongoDB"],
                link : "https://pollamothe.fr/polyride/",
                startDate : new Date(2025,10),
                endDate : new Date(2025,10)
            },
            {
                name : "Laurelin",
                img : "Laurelin",
                description : "An e-commerce site for a fictional brand",
                stack : ["PHP/Laravel","HTML/CSS","JS/VueJS","SQL","Team"],
                link : "https://pollamothe.fr/Laurelin",
                startDate : new Date(2024,11),
                endDate : new Date(2025,0)
            },
            {
                name : "Collision Simulator",
                img : "PhysicSimulator",
                description : "A collision simulator coded in Javascript",
                stack : ["JS","HTML/CSS","Math"],
                link : "https://pollamothe.github.io/Collision-Simulator/",
                startDate : new Date(2025,8),
                endDate : new Date(2025,8)
            },
            {
                name : "Kiwi Movie",
                img : "KiwiMovie",
                description : "An Android mobile application for browsing movies via the TMDB API",
                stack : ["Kotlin"],
                link : "https://github.com/PolLamothe/KiwiMovie",
                startDate : new Date(2025,2),
                endDate : new Date(2025,4)
            },
            {
                name : "Villa Loch Crenn",
                img : "LochCrenn",
                description : "A showcase website for a seasonal house rental",
                stack : ["HTML/CSS","JS","PHP"],
                link : "https://www.villalochcrenn.fr",
                startDate : new Date(2022,11),
                endDate : new Date(2023,2)
            },
            {
                name : "Instinct-If",
                img : "InstinctIf",
                description : "A mini-games website",
                stack : ["HTML/CSS","JS"],
                link : "https://pollamothe.github.io/Instinct-If/",
                startDate : new Date(2024,1),
                endDate : new Date(2024,2)
            },
            {
                name : "Note If",
                img : "NoteIf",
                description : "A web browser extension allowing Nantes students to be notified of grade publications",
                stack : ["HTML/CSS","NodeJS","MongoDB","Team"],
                link : "https://github.com/PolLamothe/NoteIf",
                startDate : new Date(2024,0),
                endDate : new Date(2024,1)
            },
            {
                name : "Quadtree Project",
                img : "Quadtree",
                description : "A video game coded in Golang using the Ebiten library",
                stack : ["Golang","Network"],
                link : "https://github.com/PolLamothe/Quadtree",
                startDate : new Date(2023,9),
                endDate : new Date(2024,0)
            },
            {
                name : "PolyUno",
                img : "PolyUno",
                description : "A Uno game running on a decentralized network",
                stack : ["Python","Network","Team"],
                link : "https://github.com/PolLamothe/PolyUno",
                startDate : new Date(2024,4),
                endDate : new Date(2024,5)
            }
        ]
    };

    const currentProjects = computed(() => {
        return projectsData[props.language] || projectsData.French;
    });

    const displayedProjects = computed(() => {
        if (viewportMode.value === 'desktop') {
            return currentProjects.value;
        }
        return currentProjects.value.slice(0, visibleCount.value);
    });

    const remainingCount = computed(() => {
        return Math.max(0, currentProjects.value.length - displayedProjects.value.length);
    });

    const canLoadMore = computed(() => {
        return viewportMode.value !== 'desktop' && remainingCount.value > 0;
    });

    const canCollapse = computed(() => {
        const initial = getInitialCount(viewportMode.value);
        return (
            viewportMode.value !== 'desktop' &&
            visibleCount.value > initial &&
            currentProjects.value.length > initial
        );
    });

    const loadMore = () => {
        const step = getStepCount(viewportMode.value);
        visibleCount.value = Math.min(currentProjects.value.length, visibleCount.value + step);
    };

    const collapseProjects = () => {
        const initial = getInitialCount(viewportMode.value);
        const hiddenProjects = currentProjects.value.slice(initial);
        const updatedVisible = { ...visibleCards.value };
        hiddenProjects.forEach((project) => {
            delete updatedVisible[project.img];
            observedKeys.delete(project.img);
        });
        visibleCards.value = updatedVisible;
        visibleCount.value = initial;

        if (sectionRef.value && sectionRef.value.getBoundingClientRect().top < 0) {
            sectionRef.value.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };
</script>

<style scoped>
    #projects {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: 5vw;
        width: 100%;
        box-sizing: border-box;
    }

    h1 {
        color: #FFE2AA;
        font-family: "Climate Crisis", sans-serif;
        text-align: center;
        font-size: 40px;
        margin-bottom: 3vw;
    }

    .projectsGrid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: clamp(16px, 1.8vw, 26px);
        width: 82vw;
        max-width: 1320px;
        box-sizing: border-box;
    }

    .projectCard {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        aspect-ratio: 16 / 10;
        min-height: 235px;
        padding: 20px 22px;
        border-radius: 14px;
        overflow: hidden;
        text-decoration: none;
        box-sizing: border-box;
        background-color: #121214;
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
        opacity: 0;
        transform: translateY(24px);
        transition:
            opacity 0.5s ease,
            transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.3s ease,
            box-shadow 0.3s ease;
    }

    .projectCard.visible {
        opacity: 1;
        transform: translateY(0);
    }

    .projectCard.visible:hover,
    .projectCard.visible:focus-visible {
        transform: translateY(-5px);
        border-color: rgba(255, 140, 108, 0.65);
        box-shadow: 0 18px 36px rgba(0, 0, 0, 0.5);
    }

    .projectCard:focus-visible {
        outline: 2px solid #FFE2AA;
        outline-offset: 3px;
    }

    .cardBg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: 0;
        transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .projectCard:hover .cardBg,
    .projectCard:focus-visible .cardBg {
        transform: scale(1.06);
    }

    .cardOverlay {
        position: absolute;
        inset: 0;
        z-index: 1;
        background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.12) 0%,
            rgba(0, 0, 0, 0.38) 40%,
            rgba(0, 0, 0, 0.86) 76%,
            rgba(0, 0, 0, 0.96) 100%
        );
        transition: opacity 0.3s ease;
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
        color: #ffffff;
        font-family: "Sansation", sans-serif;
        font-size: clamp(11.5px, 0.8vw, 13px);
        line-height: 1.3;
        padding: 5px 13px;
        border-radius: 16px;
        max-width: 100%;
        box-sizing: border-box;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.28);
    }

    .cardContent {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: auto;
        padding-top: 20px;
    }

    .titleGroup {
        display: flex;
        flex-direction: column;
        gap: 2px;
    }

    .projectName {
        color: #ffffff;
        font-family: "Sansation", sans-serif;
        font-size: clamp(18px, 1.45vw, 23px);
        font-weight: 400;
        line-height: 1.25;
        margin: 0;
    }

    .projectDate {
        color: #FF8C6C;
        font-size: clamp(11.5px, 0.8vw, 13px);
        line-height: 1.3;
        margin: 0;
    }

    .projectDescription {
        color: rgba(255, 255, 255, 0.84);
        font-size: clamp(12.5px, 0.85vw, 14px);
        line-height: 1.45;
        margin: 0;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }

    .loadMoreWrapper {
        display: flex;
        justify-content: center;
        margin-top: 24px;
        width: 100%;
    }

    .loadMoreBtn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        padding: 12px 24px;
        border-radius: 999px;
        border: 1px solid rgba(255, 140, 108, 0.55);
        background: rgba(18, 18, 20, 0.72);
        backdrop-filter: blur(10px);
        color: #ffffff;
        font-family: "Sansation", sans-serif;
        font-size: 15px;
        cursor: pointer;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
        transition:
            transform 0.25s ease,
            background-color 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease;
    }

    .loadMoreBtn:hover,
    .loadMoreBtn:focus-visible {
        transform: translateY(-2px);
        background: rgba(255, 140, 108, 0.18);
        border-color: #FF8C6C;
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
    }

    .loadMoreBtn:focus-visible {
        outline: 2px solid #FFE2AA;
        outline-offset: 3px;
    }

    .loadMoreBtn--secondary {
        border-color: rgba(255, 226, 170, 0.35);
        color: #FFE2AA;
    }

    .loadMoreBtn--secondary:hover,
    .loadMoreBtn--secondary:focus-visible {
        background: rgba(255, 226, 170, 0.12);
        border-color: rgba(255, 226, 170, 0.75);
    }

    .remainingBadge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 2px 9px;
        border-radius: 999px;
        background-color: #FF8C6C;
        color: #ffffff;
        font-size: 12.5px;
        line-height: 1.3;
    }

    .btnChevron {
        width: 17px;
        height: 17px;
        flex-shrink: 0;
        transition: transform 0.25s ease;
    }

    .btnChevron--up {
        transform: rotate(180deg);
    }

    @media screen and (max-width: 1050px) {
        .projectsGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            width: 88vw;
        }
    }

    @media screen and (max-width: 700px) {
        #projects {
            margin-top: 36px;
        }

        h1 {
            font-size: 30px;
            margin-bottom: 20px;
        }

        .projectsGrid {
            grid-template-columns: 1fr;
            width: 90vw;
            gap: 16px;
        }

        .projectCard {
            aspect-ratio: 16 / 10;
            min-height: 220px;
            padding: 16px 18px;
            border-radius: 14px;
        }

        .stackPill {
            font-size: 12px;
            padding: 5px 12px;
        }

        .projectName {
            font-size: 20px;
        }

        .projectDescription {
            font-size: 13.5px;
        }
    }
</style>
