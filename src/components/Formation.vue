<template>
    <div id="wrapper">
        <div class="sectionHeader">
            <img src="/img/school/studentIcon.svg" id="icon">
            <p class="sectionTitle">{{ props.language == 'French' ? 'Études' : 'Education' }}</p>
        </div>
        <div class="itemsList">
            <div v-for="(item, key, index) in data" class="itemWrapper" data-aos="fade-up" :data-aos-delay="index * 150">
                <p class="date">{{item.date}}</p>
                <div class="titleRow">
                    <p class="name">{{item.name}}</p>
                    <img :src="'/img/school/'+item.image">
                </div>
                <p class="description">{{item.description}}</p>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { computed } from 'vue';

    const props = defineProps(["language"]);

    const translations = {
        "French": {
            "Polytech Nantes": {
                "date": "sept 2025 - juin 2028",
                "description": "Diplôme d'Ingénieur en Informatique — Options : Réseaux · Parallélisme",
                "name": "Polytech Nantes",
                "image": "polytech.ico"
            },
            "IUT de Nantes": {
                "date": "sept 2023 - juin 2025",
                "description": "BUT Informatique parcours Réalisation d’applications — Option élève ingénieur Polytech (PEIP D) — Rang 10/80",
                "name": "IUT de Nantes",
                "image": "IUT.png"
            },
            "Le Likès Quimper": {
                "date": "sept 2021 - juin 2023",
                "description": "Baccalauréat STI2D spécialité SIN — Mention Bien (15,5/20)",
                "name": "Le Likès Quimper",
                "image": "likes.png"
            }
        },
        "English": {
            "Polytech Nantes": {
                "date": "Sept 2025 - June 2028",
                "description": "Computer Science Engineering Degree — Options: Networks · Parallelism",
                "name": "Polytech Nantes",
                "image": "polytech.ico"
            },
            "IUT de Nantes": {
                "date": "Sept 2023 - June 2025",
                "description": "BUT Computer Science, Application Development track — Polytech Engineering Student Track (PEIP D) — Rank 10/80",
                "name": "IUT de Nantes",
                "image": "IUT.png"
            },
            "Le Likès Quimper": {
                "date": "Sept 2021 - June 2023",
                "description": "STI2D Baccalauréat, SIN specialty — With Honors (15.5/20)",
                "name": "Le Likès Quimper",
                "image": "likes.png"
            }
        }
    };

    const data = computed(() => translations[props.language] || translations["French"]);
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
        width: 2.8vw;
        height: 2.8vw;
        object-fit: contain;
        background-color: white;
        border-radius: .5vw;
        flex-shrink: 0;
    }
    #wrapper{
        background: rgba(199,107,82,.4);
        display: flex;
        flex-direction: column;
        padding: 2vw;
        border-radius: 1.2vw;
        width: 100%;
        box-sizing: border-box;
    }
    .itemsList{
        display: grid;
        grid-template-columns: repeat(3, 1fr);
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