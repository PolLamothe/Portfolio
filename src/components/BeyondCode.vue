<template>
    <section id="beyondCode">
        <h2>{{ currentContent.title }}</h2>

        <div class="beyondGrid">
            <article
                v-for="item in currentContent.items"
                :key="item.id"
                class="beyondCard"
                :class="item.featured ? 'beyondCard--cream' : 'beyondCard--dark'"
            >
                <span class="cardWatermark" aria-hidden="true">{{ item.watermark }}</span>
                <div class="cardHeader">
                    <img :src="item.image" :alt="item.name" class="cardIcon" loading="lazy">
                    <div class="cardHeadText">
                        <p class="cardTag">{{ item.tag }}</p>
                        <h3 class="cardTitle">{{ item.name }}</h3>
                    </div>
                </div>
                <p class="cardDescription">{{ item.description }}</p>
                <p class="cardKeywords">{{ item.keywords.join(' · ') }}</p>
            </article>
        </div>
    </section>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps(["language"]);

const content = {
    French: {
        title: 'Au-delà du code',
        items: [
            {
                id: 'bde',
                featured: true,
                name: 'BDE Polytech Nantes',
                tag: 'Vie associative · Mai 2026 - Présent',
                watermark: 'BDE',
                description:
                    'Membre de l’équipe communication : conception graphique de visuels, animation des réseaux sociaux, suivi des partenaires et logistique terrain lors des soirées et week-ends d’intégration.',
                image: './img/exp/bde.png',
                keywords: ['Communication', 'Événementiel', 'Réseaux sociaux', 'Gestion de projet']
            },
            {
                id: 'english',
                featured: true,
                name: 'Anglais C1 · TOEIC 890',
                tag: 'Langues & Certification',
                watermark: 'TOEIC',
                description:
                    'Maîtrise professionnelle de l’anglais (score TOEIC 890/990) permettant de collaborer en environnement international, en complément du français langue maternelle.',
                image: './img/UK.png',
                keywords: ['TOEIC 890/990', 'Niveau C1', 'Français natif']
            },
            {
                id: 'sport',
                featured: false,
                name: 'Musculation',
                tag: 'Sport & Discipline',
                watermark: 'SPORT',
                description:
                    'Pratique régulière de la musculation pour garder un bon équilibre au quotidien, cultiver la rigueur, la régularité et le goût de la progression sur le long terme.',
                image: './img/exp/muscu.png',
                keywords: ['Régularité', 'Discipline', 'Progression long terme']
            },
            {
                id: 'cinema',
                featured: false,
                name: 'Cinéma',
                tag: 'Culture & Loisirs',
                watermark: 'CINE',
                description:
                    'Grand amateur de films et de séries, j’aime découvrir de nouveaux univers et suivre les sorties, ce qui m’a d’ailleurs beaucoup plu en travaillant sur le projet Kiwi Movie.',
                image: './img/exp/cinema.png',
                keywords: ['Films', 'Séries', 'Kiwi Movie']
            }
        ]
    },
    English: {
        title: 'Beyond Code',
        items: [
            {
                id: 'bde',
                featured: true,
                name: 'BDE Polytech Nantes',
                tag: 'Student Association · May 2026 - Present',
                watermark: 'BDE',
                description:
                    'Communication team member: graphic design, social media promotion, partner relations, and on-site event logistics for student events and integration weekends.',
                image: './img/exp/bde.png',
                keywords: ['Communication', 'Events', 'Social Media', 'Project Management']
            },
            {
                id: 'english',
                featured: true,
                name: 'English C1 · TOEIC 890',
                tag: 'Languages & Certification',
                watermark: 'TOEIC',
                description:
                    'Professional working proficiency in English (TOEIC 890/990) for international engineering collaboration, alongside native French.',
                image: './img/UK.png',
                keywords: ['TOEIC 890/990', 'C1 Level', 'Native French']
            },
            {
                id: 'sport',
                featured: false,
                name: 'Strength Training',
                tag: 'Sports & Discipline',
                watermark: 'SPORT',
                description:
                    'Consistent strength training practice to maintain a healthy daily balance and build discipline, consistency, and long-term progression.',
                image: './img/exp/muscu.png',
                keywords: ['Consistency', 'Discipline', 'Long-term growth']
            },
            {
                id: 'cinema',
                featured: false,
                name: 'Cinema',
                tag: 'Culture & Hobbies',
                watermark: 'CINE',
                description:
                    'Big fan of movies and series, I enjoy discovering new worlds and keeping up with new releases, which also made building the Kiwi Movie app especially enjoyable.',
                image: './img/exp/cinema.png',
                keywords: ['Movies', 'Series', 'Kiwi Movie']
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
    margin-top: clamp(72px, 8vw, 118px);
    margin-bottom: clamp(48px, 6vw, 84px);
    padding: 20px 20px 0 20px;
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
    margin: 0 0 clamp(30px, 3.6vw, 48px) 0;
    text-wrap: balance;
}

.beyondGrid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(16px, 2vw, 24px);
    width: min(88vw, 1100px);
    max-width: 100%;
    box-sizing: border-box;
}

.beyondCard {
    position: relative;
    overflow: hidden;
    border-radius: 24px;
    padding: clamp(22px, 2.4vw, 30px);
    display: flex;
    flex-direction: column;
    gap: 14px;
    box-sizing: border-box;
    min-width: 0;
    transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

.beyondCard:hover {
    transform: translateY(-3px);
}

.beyondCard--cream {
    background: linear-gradient(130deg, #FFE2AA 0%, #F7C99E 100%);
    box-shadow: 0 20px 38px rgba(24, 5, 9, 0.3);
}

.beyondCard--dark {
    background: rgba(44, 12, 17, 0.62);
    box-shadow: 0 16px 32px rgba(20, 4, 7, 0.28);
}

.cardWatermark {
    position: absolute;
    right: -10px;
    bottom: -18px;
    font-family: "Climate Crisis", sans-serif;
    font-size: clamp(50px, 5.4vw, 76px);
    line-height: 0.88;
    pointer-events: none;
    user-select: none;
    white-space: nowrap;
}

.beyondCard--cream .cardWatermark {
    color: rgba(149, 57, 32, 0.11);
}

.beyondCard--dark .cardWatermark {
    color: rgba(255, 226, 170, 0.06);
}

.cardHeader {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 15px;
}

.cardHeadText {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
}

.cardIcon {
    width: 44px;
    height: 44px;
    object-fit: contain;
    background-color: #FFFFFF;
    border-radius: 50%;
    padding: 6px;
    box-sizing: border-box;
    flex-shrink: 0;
    box-shadow: 0 6px 14px rgba(34, 8, 12, 0.16);
}

.cardTag {
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-xs);
    font-weight: 700;
    line-height: 1.25;
}

.beyondCard--cream .cardTag {
    color: #842B1E;
}

.beyondCard--dark .cardTag {
    color: #FF9C7E;
}

.cardTitle {
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-sub);
    font-weight: 700;
    line-height: 1.2;
}

.beyondCard--cream .cardTitle {
    color: #4C151B;
}

.beyondCard--dark .cardTitle {
    color: #FFF8EE;
}

.cardDescription {
    position: relative;
    z-index: 1;
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-body);
    line-height: 1.54;
    text-wrap: pretty;
    flex: 1;
}

.beyondCard--cream .cardDescription {
    color: #3D1118;
}

.beyondCard--dark .cardDescription {
    color: rgba(255, 244, 232, 0.88);
}

.cardKeywords {
    position: relative;
    z-index: 1;
    margin: 2px 0 0 0;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-xs);
    font-weight: 700;
}

.beyondCard--cream .cardKeywords {
    color: #581F25;
}

.beyondCard--dark .cardKeywords {
    color: #FFE2AA;
}

@media screen and (max-width: 780px) {
    #beyondCode {
        margin-top: 56px;
        margin-bottom: 36px;
        padding: 12px 18px 0 18px;
    }

    h2 {
        margin-bottom: 24px;
    }

    .beyondGrid {
        grid-template-columns: 1fr;
        width: 100%;
        gap: 16px;
    }

    .beyondCard {
        border-radius: 20px;
        padding: 20px 18px;
    }

    .cardWatermark {
        font-size: 46px;
        right: -6px;
        bottom: -12px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .beyondCard {
        transition: none;
    }

    .beyondCard:hover {
        transform: none;
    }
}
</style>
