<template>
    <div id="formationPanel">
        <div class="sectionHeader">
            <img :src="'./img/school/studentIcon.svg'" class="sectionIcon" alt="">
            <h3 class="sectionTitle">{{ props.language === 'French' ? 'Études' : 'Education' }}</h3>
            <span class="headerRule" aria-hidden="true"></span>
        </div>

        <ol class="itemsList">
            <li
                v-for="(item, index) in data"
                :key="item.name"
                class="itemWrapper"
                :class="{ 'is-current': index === 0 }"
            >
                <p class="date">{{ item.date }}</p>
                <div class="titleRow">
                    <h4 class="name">{{ item.name }}</h4>
                    <img :src="'./img/school/' + item.image" :alt="item.name">
                </div>
                <p class="description">{{ item.description }}</p>
            </li>
        </ol>
    </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps(["language"]);

const translations = {
    French: [
        {
            date: 'Sept. 2025 · Juin 2028',
            name: 'Polytech Nantes',
            description: 'Diplôme d’Ingénieur en Informatique · Options Réseaux et Parallélisme.',
            image: 'polytech.ico'
        },
        {
            date: 'Sept. 2023 · Juin 2025',
            name: 'IUT & Polytech Nantes',
            description:
                'BUT Informatique (Réalisation d’applications), parcours élève-ingénieur PEIP D · Rang 10/80.',
            image: 'IUT.png'
        },
        {
            date: 'Sept. 2021 · Juin 2023',
            name: 'Lycée Le Likès · Quimper',
            description: 'Baccalauréat STI2D spécialité SIN · Mention Bien (15,5/20).',
            image: 'likes.png'
        }
    ],
    English: [
        {
            date: 'Sept 2025 · June 2028',
            name: 'Polytech Nantes',
            description: 'Computer Science Engineering Degree · Networks and Parallelism options.',
            image: 'polytech.ico'
        },
        {
            date: 'Sept 2023 · June 2025',
            name: 'IUT & Polytech Nantes',
            description:
                'BUT Computer Science (Application Development), Polytech PEIP D track · Rank 10/80.',
            image: 'IUT.png'
        },
        {
            date: 'Sept 2021 · June 2023',
            name: 'Le Likès High School · Quimper',
            description: 'STI2D Baccalauréat, SIN specialty · With Honors (15.5/20).',
            image: 'likes.png'
        }
    ]
};

const data = computed(() => translations[props.language] || translations.French);
</script>

<style scoped>
#formationPanel {
    display: flex;
    flex-direction: column;
    width: 100%;
    box-sizing: border-box;
}

.sectionHeader {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 12px;
    margin-bottom: 24px;
}

.sectionIcon {
    width: 28px;
    height: 28px;
    background-color: #FFE2AA;
    border-radius: 50%;
    padding: 5px;
    box-sizing: border-box;
    flex-shrink: 0;
}

.sectionTitle {
    color: #FFE2AA;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-sub);
    margin: 0;
    font-weight: 700;
    white-space: nowrap;
}

.headerRule {
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, rgba(255, 226, 170, 0.42) 0%, rgba(255, 226, 170, 0) 100%);
}

.itemsList {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.itemWrapper {
    position: relative;
    display: flex;
    flex-direction: column;
    border-left: 2px solid rgba(255, 226, 170, 0.28);
    padding: 2px 0 4px 18px;
    box-sizing: border-box;
    min-width: 0;
    transition:
        border-color 180ms ease,
        transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.itemWrapper.is-current {
    border-left-color: #FFE2AA;
}

.itemWrapper:hover {
    border-left-color: #FFE2AA;
    transform: translateX(3px);
}

.date {
    color: rgba(255, 226, 170, 0.84);
    margin: 0 0 6px 0;
    font-size: var(--text-xs);
    font-variant-numeric: tabular-nums;
}

.titleRow {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.name {
    color: #FFFFFF;
    font-family: "Sansation", sans-serif;
    margin: 0;
    font-weight: 700;
    font-size: 18px;
    line-height: 1.25;
}

.itemWrapper img {
    width: 34px;
    height: 34px;
    object-fit: contain;
    background-color: #FFFFFF;
    border-radius: 9px;
    padding: 3px;
    box-sizing: border-box;
    flex-shrink: 0;
    box-shadow: 0 6px 14px rgba(24, 5, 9, 0.26);
}

.description {
    width: 100%;
    text-align: left;
    color: rgba(255, 244, 232, 0.84);
    font-size: 14.5px;
    margin: 8px 0 0 0;
    line-height: 1.5;
    text-wrap: pretty;
}

@media screen and (max-width: 960px) {
    .sectionHeader {
        margin-bottom: 18px;
    }

    .itemsList {
        gap: 20px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .itemWrapper {
        transition: none;
    }

    .itemWrapper:hover {
        transform: none;
    }
}
</style>
