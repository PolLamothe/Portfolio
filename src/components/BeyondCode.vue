<template>
    <div id="beyondCode">
        <h1>{{ currentContent.title }}</h1>
        <div class="cardsGrid">
            <div
                v-for="(item, index) in currentContent.items"
                :key="item.name"
                :ref="el => { if (el) cardRefs[index] = el }"
                class="beyondCard"
                :class="{ visible: visibleCards[index] }"
            >
                <div class="cardHeader">
                    <img :src="item.image" :alt="item.name" class="cardIcon">
                    <div>
                        <p class="cardTag">{{ item.tag }}</p>
                        <p class="cardTitle">{{ item.name }}</p>
                    </div>
                </div>
                <p class="cardDescription">{{ item.description }}</p>
                <div class="pillsWrapper">
                    <p v-for="pill in item.pills" :key="pill" class="pill">{{ pill }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

    const props = defineProps(["language"]);
    const cardRefs = ref([]);
    const visibleCards = ref({});
    let observer = null;

    onMounted(() => {
        observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const idx = Number(entry.target.dataset.index);
                    visibleCards.value = { ...visibleCards.value, [idx]: entry.isIntersecting };
                });
            },
            { threshold: 0.15 }
        );
        cardRefs.value.forEach((el, idx) => {
            if (el) {
                el.dataset.index = idx;
                observer.observe(el);
            }
        });
    });

    onBeforeUnmount(() => {
        if (observer) observer.disconnect();
    });

    const content = {
        French: {
            title: "Au-delà du code",
            items: [
                {
                    name: "BDE Polytech Nantes",
                    tag: "Vie associative · Mai 2026 - Présent",
                    description: "Membre de l'équipe communication : conception graphique de visuels, animation des réseaux sociaux, suivi des partenaires et logistique terrain lors des soirées et week-ends d'intégration.",
                    image: "/img/exp/bde.png",
                    pills: ["Communication", "Événementiel", "Réseaux sociaux", "Gestion de projet"]
                },
                {
                    name: "Anglais C1 — TOEIC 890",
                    tag: "Langues & Certification",
                    description: "Maîtrise professionnelle de l'anglais (score TOEIC 890/990) permettant de collaborer en environnement international, en complément du français (langue maternelle).",
                    image: "/img/UK.png",
                    pills: ["TOEIC 890", "Niveau C1", "Français natif"]
                },
                {
                    name: "Musculation",
                    tag: "Sport & Discipline",
                    description: "Pratique régulière de la musculation pour garder un bon équilibre au quotidien, cultiver la rigueur, la régularité et le goût de la progression sur le long terme.",
                    image: "/img/exp/muscu.png",
                    pills: ["Régularité", "Discipline", "Sport"]
                },
                {
                    name: "Cinéma",
                    tag: "Culture & Loisirs",
                    description: "Grand amateur de films et de séries, j'aime découvrir de nouveaux univers et suivre les sorties — ce qui m'a d'ailleurs beaucoup plu en travaillant sur le projet Kiwi Movie.",
                    image: "/img/exp/cinema.png",
                    pills: ["Films", "Séries", "Culture"]
                }
            ]
        },
        English: {
            title: "Beyond Code",
            items: [
                {
                    name: "BDE Polytech Nantes",
                    tag: "Student Association · May 2026 - Present",
                    description: "Communication team member: graphic design, social media promotion, partner relations, and on-site event logistics for student events and integration weekends.",
                    image: "/img/exp/bde.png",
                    pills: ["Communication", "Events", "Social Media", "Project Management"]
                },
                {
                    name: "English C1 — TOEIC 890",
                    tag: "Languages & Certification",
                    description: "Professional working proficiency in English (TOEIC 890/990) for international technical collaboration, alongside native French.",
                    image: "/img/UK.png",
                    pills: ["TOEIC 890", "C1 Level", "Native French"]
                },
                {
                    name: "Strength Training",
                    tag: "Sports & Discipline",
                    description: "Consistent strength training practice to maintain a healthy daily balance and build discipline, consistency, and long-term progression.",
                    image: "/img/exp/muscu.png",
                    pills: ["Consistency", "Discipline", "Fitness"]
                },
                {
                    name: "Cinema",
                    tag: "Culture & Hobbies",
                    description: "Big fan of movies and series, I enjoy discovering new stories and keeping up with new releases — which also made working on the Kiwi Movie project especially enjoyable.",
                    image: "/img/exp/cinema.png",
                    pills: ["Movies", "Series", "Culture"]
                }
            ]
        }
    };

    const currentContent = computed(() => content[props.language] || content.French);
</script>

<style scoped>
    #beyondCode {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: 6vw;
        margin-bottom: 4vw;
        width: 100%;
        box-sizing: border-box;
    }
    h1 {
        color: #FFE2AA;
        font-family: "Climate Crisis", sans-serif;
        text-align: center;
        font-size: 40px;
        margin-bottom: 3vw;
        padding: 0 16px;
        box-sizing: border-box;
    }
    .cardsGrid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 2.5vw;
        width: 75vw;
        box-sizing: border-box;
    }
    .beyondCard {
        background-color: rgba(0, 0, 0, .4);
        border-left: 3px solid #FF8C6C;
        border-radius: 1vw;
        padding: 2vw;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 1.2vw;
        box-sizing: border-box;
        min-width: 0;
        opacity: 0;
        transform: translateY(28px);
        transition: opacity 0.55s ease, transform 0.55s ease, background-color 0.3s ease;
    }
    .beyondCard.visible {
        opacity: 1;
        transform: translateY(0);
    }
    .beyondCard.visible:hover {
        transition-delay: 0ms !important;
        transform: translateY(-6px);
        background-color: rgba(0, 0, 0, .55);
    }
    .cardHeader {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 1vw;
    }
    .cardHeader > div {
        min-width: 0;
    }
    .cardIcon {
        width: 3vw;
        height: 3vw;
        object-fit: contain;
        background-color: white;
        border-radius: .6vw;
        padding: .25vw;
        flex-shrink: 0;
    }
    .cardTag {
        color: #FF8C6C;
        font-size: 14px;
        margin: 0 0 4px 0;
    }
    .cardTitle {
        color: white;
        font-size: 22px;
        margin: 0;
    }
    .cardDescription {
        color: rgba(255, 255, 255, .75);
        font-size: 16px;
        line-height: 1.5;
        text-align: justify;
        margin: 0;
    }
    .pillsWrapper {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        gap: .6vw;
    }
    .pill {
        color: white;
        background-color: #FF8C6C;
        padding: .35vw .9vw;
        border-radius: 1vw;
        font-size: 14px;
        font-family: "Sansation", sans-serif;
        margin: 0;
    }
</style>

<style scoped>
    @media screen and (max-width: 700px) {
        #beyondCode {
            margin-top: 36px;
            margin-bottom: 24px;
        }
        h1 {
            font-size: clamp(22px, 6.5vw, 30px);
            margin-bottom: 20px;
        }
        .cardsGrid {
            grid-template-columns: 1fr;
            width: 90vw;
            gap: 16px;
        }
        .beyondCard {
            padding: 20px;
            border-radius: 16px;
            gap: 14px;
        }
        .cardHeader {
            gap: 14px;
        }
        .cardIcon {
            width: 44px;
            height: 44px;
            border-radius: 10px;
            padding: 4px;
        }
        .cardTag {
            font-size: 13px;
        }
        .cardTitle {
            font-size: 18px;
        }
        .cardDescription {
            font-size: 15px;
            text-align: left;
        }
        .pillsWrapper {
            gap: 8px;
        }
        .pill {
            padding: 6px 12px;
            border-radius: 999px;
            font-size: 13px;
        }
    }
</style>
