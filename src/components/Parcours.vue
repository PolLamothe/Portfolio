<template>
    <section id="studyExperiences">
        <div id="circle5" class="circle" aria-hidden="true"></div>
        <h2>{{ props.language === 'French' ? 'Parcours' : 'Background' }}</h2>

        <div class="parcoursGrid">
            <aside class="parcoursAside">
                <Formation :language="props.language"></Formation>
            </aside>
            <div class="parcoursMain">
                <Experience :language="props.language"></Experience>
            </div>
        </div>
    </section>
</template>

<script setup>
import Formation from './Formation.vue';
import Experience from './Experience.vue';

const props = defineProps(["language"]);
</script>

<style scoped>
#studyExperiences {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: min(88vw, 1160px);
    margin: clamp(68px, 8vw, 112px) auto 0 auto;
    scroll-margin-top: 96px;
    gap: clamp(32px, 3.8vw, 52px);
    box-sizing: border-box;
}

#circle5 {
    position: absolute;
    height: min(68vw, 760px);
    width: min(68vw, 760px);
    z-index: 0;
    pointer-events: none;
    border-radius: 50%;
    background: radial-gradient(
        62.94% 62.94% at 18.75% 47.07%,
        rgba(255, 82, 111, 0.34) 0%,
        rgba(255, 82, 111, 0) 100%
    );
    top: 14%;
    left: -10%;
    transform: rotate(24deg);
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
    margin: 0;
    text-wrap: balance;
}

.parcoursGrid {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: minmax(255px, 0.34fr) minmax(0, 0.66fr);
    gap: clamp(32px, 4.2vw, 64px);
    align-items: start;
    width: 100%;
    box-sizing: border-box;
}

.parcoursAside {
    position: sticky;
    top: 104px;
    min-width: 0;
}

.parcoursMain {
    min-width: 0;
}

@media screen and (max-width: 960px) {
    #studyExperiences {
        width: 90vw;
        max-width: 640px;
        margin-top: 52px;
        gap: 28px;
    }

    .parcoursGrid {
        grid-template-columns: 1fr;
        gap: 40px;
    }

    .parcoursAside {
        position: static;
    }

    #circle5 {
        width: 110vw;
        height: 110vw;
        left: -20vw;
        top: 10%;
    }
}
</style>
