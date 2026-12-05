<template>
    <div id="wrapper">
        <div class="sectionHeader">
            <img src="/img/exp/sac.svg" id="icon">
            <p class="sectionTitle">{{ props.language == 'French' ? 'Expériences' : 'Experiences' }}</p>
        </div>
        <div class="itemsList">
            <div v-for="(item, key, index) in currentData" class="itemWrapper" data-aos="fade-up" :data-aos-delay="index * 150">
                <p class="date">{{item.date}}</p>
                <div class="titleRow">
                    <p class="name">{{item.name}}</p>
                    <img :src="'/img/exp/'+item.image">
                </div>
                <p class="description">{{item.description}}</p>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { computed } from 'vue';
    const props = defineProps(["language"]);

    const data = {
        French: {
            "KodeMed" : {
                "date" : "Juin 2026 - Août 2026",
                "description" : "Conception et déploiement d'un moteur de recherche médical multilingue (Apache Lucene, Java 21 / Spring Boot, PostgreSQL, Kubernetes).",
                "name" : "Stagiaire Développeur Java — KodeMed AG",
                "image" : "kodemed.png"
            },
            "CDD" : {
                "date" : "Juillet 2025",
                "description" : "Maintien et approfondissement des missions réalisées durant le stage sur le système de suivi agricole.",
                "name" : "Développeur Logiciel (CDD) — Mieres IT",
                "image" : "mieres.jpg"
            },
            "Stage" : {
                "date" : "Avril 2025 - Juin 2025",
                "description" : "Modernisation d'un système d'irrigation (serveur GPRS en Golang), refonte Prestashop (Docker) et microservices Spring Boot / React.",
                "name" : "Stagiaire Développeur Logiciel & Web — Mieres IT",
                "image" : "mieres.jpg"
            },
            "Freelance" : {
                "date" : "Juillet 2024",
                "description" : "Conception d'un programme autonome de contrôle pour un bot d'achat/vente d'objets virtuels (NodeJS, TypeScript).",
                "name" : "Développeur Freelance NodeJS",
                "image" : "js.png"
            }
        },
        English: {
            "KodeMed" : {
                "date" : "June 2026 - August 2026",
                "description" : "Design and deployment of a multilingual medical search engine (Apache Lucene, Java 21 / Spring Boot, PostgreSQL, Kubernetes).",
                "name" : "Java Developer Intern — KodeMed AG",
                "image" : "kodemed.png"
            },
            "CDD" : {
                "date" : "July 2025",
                "description" : "Maintenance and extension of the agricultural tracking system developed during the internship.",
                "name" : "Software Developer (Fixed-term) — Mieres IT",
                "image" : "mieres.jpg"
            },
            "Stage" : {
                "date" : "April 2025 - June 2025",
                "description" : "Modernization of an irrigation system (Golang GPRS server), Prestashop redesign (Docker), and Spring Boot / React microservices.",
                "name" : "Software & Web Developer Intern — Mieres IT",
                "image" : "mieres.jpg"
            },
            "Freelance" : {
                "date" : "July 2024",
                "description" : "Design of an autonomous control program for a virtual item trading bot (NodeJS, TypeScript).",
                "name" : "Freelance NodeJS Developer",
                "image" : "js.png"
            }
        }
    }

    const currentData = computed(() => data[props.language] || data['French']);
</script>

<style scoped>
    .sectionHeader{
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 0.8vw;
        margin-bottom: 1.5vw;
    }
    .sectionTitle{
        color: #FFE2AA;
        font-size: 22px;
        margin: 0;
        font-weight: bold;
    }
    .titleRow{
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 1vw;
    }
    .date{
        color: rgba(255,255,255,.75);
        margin: 0 0 0.4vw 0;
        font-size: 14px;
    }
    .name{
        color: white;
        margin: 0;
        font-weight: bold;
        font-size: 17px;
    }
    .description{
        width: 100%;
        text-align: justify;
        color: rgba(255,255,255,.75);
        margin: 0.6vw 0 0 0;
        line-height: 1.45;
    }
    .itemWrapper{
        display: flex;
        flex-direction: column;
        border-left: solid 2px white;
        transition: transform 0.3s ease, background-color 0.3s ease;
        padding: 1.2vw;
        border-radius: 0.6vw;
        background-color: rgba(0, 0, 0, 0.15);
    }
    .itemWrapper:hover {
        transform: translateY(-4px);
        background-color: rgba(255, 255, 255, 0.1);
    }
    .itemWrapper img{
        width: 2.5vw;
        height: 2.5vw;
        object-fit: contain;
        background-color: white;
        border-radius: .5vw;
        flex-shrink: 0;
    }
    #wrapper{
        background: rgb(117, 41, 49);
        display: flex;
        flex-direction: column;
        padding: 2vw;
        border-radius: 1.2vw;
        width: 100%;
        box-sizing: border-box;
    }
    .itemsList{
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1.5vw;
    }
    #icon{
        width: 1.8vw;
        background-color: #FFE2AA;
        border-radius: 50%;
        padding: .3vw;
        color: #5A303E;
    }
</style>

<style scoped>
    @media screen and (max-width: 700px) {
        .sectionHeader{
            gap: 3vw;
            margin-bottom: 4vw;
        }
        .itemsList{
            grid-template-columns: 1fr;
            gap: 4vw;
        }
        .itemWrapper{
            padding: 4vw;
            border-radius: 3vw;
        }
        .itemWrapper img{
            width: 12vw;
            height: 12vw;
            border-radius: 2vw;
        }
        #wrapper{
            width: 90vw;
            padding: 5vw;
            height: fit-content;
            border-radius: 5vw;
        }
        #icon{
            width: 8vw;
            padding: 1.2vw;
        }
    }
</style>