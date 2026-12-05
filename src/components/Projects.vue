<template>
    <div id="projects">
        <div class="titleWrapper">
            <button @click="go('<')" :style="{'padding-right' : isMobile ? '4vw' : '.7vw'}"><img src="/img/arrow.svg" style="transform: rotate(180deg);"></button>
            <h1>{{ currentContent.title }}</h1>
            <button @click="go('>')" :style="{'padding-left' : isMobile ? '4vw' : '.7vw'}"><img src="/img/arrow.svg"></button>
        </div>
        <Splide id="slider" ref="splide" data-splide='{"gap":"5vw","arrows": false, "type": "loop"}' :key="key">
                <SplideSlide class="splideElement" v-for="project in currentProjects">
                    <div class="nameWrapper">
                        <p class="projectName">{{ project.name }}</p>
                        <p class="projectDate">{{ formatDate(project.startDate, project.endDate) }}</p>
                    </div>
                    <img v-if="isMobile" :src="'/img/project/'+project.img+'.png'">
                    <p class="projectDescription">{{ project.description }}</p>
                    <div class="secondWrapper">
                        <div class="stackWrapper">
                            <p v-for="element in project.stack">{{ element }}</p>
                        </div>
                        <div class="imageWrapper">
                            <a :href="project.link" target="_blank"><button>{{ currentContent.button }}</button></a>
                            <img v-if="!isMobile" :src="'/img/project/'+project.img+'.png'">
                        </div>
                    </div>
                </SplideSlide>
        </Splide>
    </div>
</template>

<script setup>
    import '@splidejs/splide/dist/css/splide.min.css';
    import { ref, computed, onMounted, onUnmounted } from 'vue';

    const props = defineProps(["language"]);

    const splide = ref();
    
    const go = (direction) => {
        if (splide.value) {
            splide.value.go(direction);
        }
    };

    const isMobile = ref(window.innerWidth <= 700);

    const checkWidth = () => {
        isMobile.value = window.innerWidth <= 700;
    };

    onMounted(() => {
        window.addEventListener('resize', checkWidth);
    });

    onUnmounted(() => {
        window.removeEventListener('resize', checkWidth);
    });

    const content = {
        French: {
            title: "Projets",
            button: "En savoir plus"
        },
        English: {
            title: "Projects",
            button: "Learn more"
        }
    };

    const currentContent = computed(() => {
        return content[props.language] || content.French;
    });

    const formatDate = (start, end) => {
        if (!start || !end) return "";
        const options = { month: 'short', year: 'numeric' };
        const locale = props.language === 'French' ? 'fr-FR' : 'en-US';
        
        const startStr = start.toLocaleDateString(locale, options);
        
        // Check if end is "now" (same as current date approximately)
        const now = new Date();
        const isNow = end.getFullYear() === now.getFullYear() && end.getMonth() === now.getMonth();
        
        const endStr = isNow 
            ? (props.language === 'French' ? 'Aujourd\'hui' : 'Present')
            : end.toLocaleDateString(locale, options);

        if (startStr === endStr && !isNow) return startStr;
        return `${startStr} - ${endStr}`;
    };

    const projectsData = {
        French: [
            {
                name : "Réseaux de neurones artificiels",
                img : "IADetecteurDeNombre",
                description : "Un projet de création d'lA from scratch avec diverses implémentations dans du machine learning",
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
                description : "Un site de covoiturage entre étudiant réalisé dans le cadre de mes études à Polytech Nantes",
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
                description : "Un similateur de collisions codé en Javascript",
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
                description : "Un jeu Uno fonctionnant en réseau de façon décentralisé",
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
</script>

<style scoped>
    .imageWrapper:hover img{
        filter: blur(5px);
    }
    .imageWrapper:hover button{
        visibility: visible;
    }
    .imageWrapper button{
        visibility: hidden;
        position: absolute;
        color: white;
        background-color: #FF8C6C;
        border: none;
        border-radius: 2vw;
        font-size: 18px;
        padding: .5vw;
        cursor: pointer;
        top: 50%;
        left: 50%;
        transform: translate(-50%,-50%);
        z-index: 1;
    }
    .imageWrapper{
        position: relative;
    }
    .titleWrapper button img{
        filter: invert(100%);
        width: 1vw;
    }
    .titleWrapper button{
        background: rgba(0,0,0,.5);
        height: fit-content;
        padding: .5vw;
        border-radius: 50%;
        border: none;
        cursor: pointer;
    }
    .titleWrapper{
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 2vw;
    }
    .secondWrapper{
        display: flex;
        flex-direction: row;
        gap: 5vw;
        width: fit-content;
    }
    .stackWrapper p{
        color: white;
        background-color: #FF8C6C;
        padding: .5vw;
        width: fit-content;
        border-radius: 1vw;
        padding-left: 1vw;
        padding-right: 1vw
    }
    .splideElement img{
        width: 30vw;
        aspect-ratio: 16/9;
        object-fit: cover;
        transition: .3s;
    }
    .splideElement{
        background-color: rgba(0,0,0,.4);
        padding: 2vw;
        border-radius: 1vw;
        width: 50vw!important;
    }
    .projectDescription{
        color: gray;
        font-size: 18px;
        width: 100%;
    }
    .projectName{
        color: white;
        margin-top: 0px;
        margin-bottom: 0px;
        font-size: 24px;
        width: fit-content;
    }
    .projectDate {
        color: #FF8C6C;
        font-size: 14px;
        margin: 0;
    }
    .nameWrapper {
        display: flex;
        flex-direction: column;
        margin-bottom: 10px;
    }
    h1{
         color: #FFE2AA;
        font-family: "Climate Crisis", sans-serif;
        text-align: center;
        font-size: 40px;
    }
    #slider{
        width: 80vw;
        margin-top: 3vw;
    }
    #projects{
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: 3vw;
    }
</style>

<style scoped>
    @media screen and (max-width: 700px) {
        #projects{
            margin-top: 32px;
        }
        h1{
            font-size: 30px;
        }
        .titleWrapper{
            gap: 16px;
        }
        .titleWrapper button {
            padding: 10px !important;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .titleWrapper button img{
            width: 22px;
            height: 22px;
        }
        #slider{
            width: 92vw;
            margin-top: 16px;
        }
        .splideElement{
            border-radius: 20px;
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: stretch;
            width: 92vw !important;
            box-sizing: border-box;
            gap: 12px;
        }
        .nameWrapper{
            margin-bottom: 0;
        }
        .projectName{
            font-size: 20px;
        }
        .splideElement img{
            width: 100%;
            border-radius: 12px;
        }
        .projectDescription{
            font-size: 15px;
            line-height: 1.45;
            margin: 0;
            color: rgba(255, 255, 255, 0.78);
        }
        .secondWrapper{
            flex-direction: column;
            width: 100%;
            gap: 14px;
            align-items: stretch;
        }
        .stackWrapper{
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            gap: 8px;
        }
        .stackWrapper p{
            margin: 0;
            padding: 6px 12px;
            border-radius: 999px;
            font-size: 13px;
        }
        .imageWrapper{
            width: 100%;
            display: flex;
            justify-content: center;
        }
        .imageWrapper a{
            width: 100%;
            text-decoration: none;
        }
        .imageWrapper button{
            visibility: visible;
            position: static;
            transform: none;
            width: 100%;
            padding: 12px 20px;
            border-radius: 999px;
            font-size: 16px;
        }
    }
</style>