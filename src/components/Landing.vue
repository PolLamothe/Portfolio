<template>
    <section id="accueil">
        <div id="circle4" aria-hidden="true"></div>

        <!-- Monumental edge-to-edge poster stage with foreground/background optical depth -->
        <div class="posterStage">
            <div class="posterTopBar">
                <span id="prenom">POL</span>
                <div class="posterMeta">
                    <p class="metaPrimary">{{ currentTexts.school }}</p>
                    <p class="metaSecondary">{{ currentTexts.availability }}</p>
                </div>
            </div>

            <div class="monumentLayer">
                <div class="posterOrb posterOrb--back" aria-hidden="true"></div>
                <h1 class="heroName" aria-label="Pol Lamothe">
                    <span id="nom">LAMOTHE</span>
                </h1>
                <div class="lensDock">
                    <div class="posterOrb posterOrb--accent" aria-hidden="true"></div>
                    <QuadtreeInstrument :language="language" />
                </div>
            </div>
        </div>

        <!-- Asymmetric editorial horizon: pitch + actions left, 3 color-indexed tracks right -->
        <div class="posterHorizon">
            <div class="horizonLead">
                <p class="description" v-html="currentTexts.description"></p>
                <div class="actionRow">
                    <div id="buttonWrapper">
                        <a href="./CV.pdf" target="_blank" rel="noopener" id="buttonCV">{{ currentTexts.cv }}</a>
                        <a href="#contact" id="buttonContact">{{ currentTexts.contact }}</a>
                    </div>
                    <nav class="socialLinks" :aria-label="currentTexts.socialAria">
                        <a
                            v-for="link in linkButtons"
                            :key="link.name"
                            :href="link.url"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="socialLink"
                        >
                            <span>{{ link.name }}</span>
                            <svg class="extArrow" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                <path d="M3 9L9 3M4 3h5v5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </a>
                    </nav>
                </div>
            </div>

            <div class="horizonTracks" :aria-label="currentTexts.tracksAria">
                <a
                    v-for="track in currentTexts.tracks"
                    :key="track.id"
                    :href="track.href"
                    class="trackItem"
                    :class="'trackItem--' + track.id"
                >
                    <span class="trackBar" aria-hidden="true"></span>
                    <span class="trackTitle">{{ track.name }}</span>
                    <span class="trackStack">{{ track.stack }}</span>
                    <span class="trackProof">
                        <span>{{ track.proof }}</span>
                        <svg class="trackArrow" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                            <path d="M6 2.5v7M3 6.5l3 3 3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </span>
                </a>
            </div>
        </div>
    </section>
</template>

<script setup>
import { computed } from "vue";
import QuadtreeInstrument from "./QuadtreeInstrument.vue";

const props = defineProps(["currentSection", "language"]);

const linkButtons = [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/pol-lamothe/" },
    { name: "GitHub", url: "https://github.com/PolLamothe" },
    { name: "LeetCode", url: "https://leetcode.com/u/PolLamothe/" }
];

const texts = {
    French: {
        school: "Polytech Nantes · Réseaux & Parallélisme",
        availability: "Stage ingénieur 2027 · 13+ semaines dès fin avril",
        description:
            "Je conçois des <strong>moteurs backend</strong>, des <strong>systèmes distribués</strong> et des modèles d’<strong>IA</strong> from scratch.",
        cv: "CV",
        contact: "Contact",
        socialAria: "Profils externes",
        tracksAria: "Domaines d’ingénierie",
        tracks: [
            {
                id: "backend",
                name: "Backend & Distribué",
                stack: "Java 21 · Spring · Lucene · K8s",
                proof: "Stage KodeMed AG",
                href: "#studyExperiences"
            },
            {
                id: "systems",
                name: "Systèmes & Parallélisme",
                stack: "Golang · C · TCP · Goroutines",
                proof: "Mieres IT & Mini-KVS",
                href: "#studyExperiences"
            },
            {
                id: "ai",
                name: "IA & Algorithmie",
                stack: "Python · NumPy · MLP / CNN",
                proof: "IA from scratch",
                href: "#projects"
            }
        ]
    },
    English: {
        school: "Polytech Nantes · Networks & Parallelism",
        availability: "2027 Engineering Internship · 13+ weeks from late April",
        description:
            "I build <strong>backend engines</strong>, <strong>distributed systems</strong>, and <strong>AI</strong> models from scratch.",
        cv: "CV",
        contact: "Contact",
        socialAria: "External profiles",
        tracksAria: "Engineering tracks",
        tracks: [
            {
                id: "backend",
                name: "Backend & Distributed",
                stack: "Java 21 · Spring · Lucene · K8s",
                proof: "KodeMed AG Internship",
                href: "#studyExperiences"
            },
            {
                id: "systems",
                name: "Systems & Concurrency",
                stack: "Golang · C · TCP · Goroutines",
                proof: "Mieres IT & Mini-KVS",
                href: "#studyExperiences"
            },
            {
                id: "ai",
                name: "AI & Algorithms",
                stack: "Python · NumPy · MLP / CNN",
                proof: "AI from scratch",
                href: "#projects"
            }
        ]
    }
};

const currentTexts = computed(() => texts[props.language] || texts.French);
</script>

<style scoped>
#accueil {
    position: relative;
    width: min(92vw, 1340px);
    min-height: calc(100svh - 92px);
    margin: clamp(8px, 1.8vh, 22px) auto 0 auto;
    padding: clamp(16px, 2.5vh, 30px) 0 clamp(28px, 4vh, 44px) 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: clamp(32px, 5vh, 56px);
    box-sizing: border-box;
}

#circle4 {
    position: absolute;
    left: 56%;
    top: 38%;
    transform: translate(-50%, -50%);
    width: min(960px, 84vw);
    height: min(620px, 60vw);
    z-index: 0;
    pointer-events: none;
    background: radial-gradient(
        ellipse 52% 52% at 50% 50%,
        rgba(255, 110, 123, 0.44) 0%,
        rgba(196, 62, 88, 0.24) 38%,
        rgba(120, 32, 52, 0.06) 66%,
        rgba(43, 14, 21, 0) 85%
    );
}

.posterStage {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1;
    padding-top: clamp(10px, 2.4vh, 28px);
}

.posterTopBar {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: clamp(4px, 1.2vh, 14px);
}

#prenom {
    font-family: "HelveticaNeue", sans-serif;
    color: #FFFFFF;
    font-size: clamp(44px, 5.2vw, 78px);
    font-weight: 200;
    letter-spacing: 0.14em;
    line-height: 0.88;
}

.posterMeta {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    text-align: right;
    gap: 4px;
    padding-bottom: 4px;
}

.metaPrimary {
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-ui);
    font-weight: 700;
    color: #FFE2AA;
    line-height: 1.3;
}

.metaSecondary {
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-ui);
    color: rgba(255, 240, 224, 0.82);
    line-height: 1.3;
}

.monumentLayer {
    position: relative;
    width: 100%;
    min-height: clamp(240px, 34vh, 350px);
    display: flex;
    align-items: flex-end;
    padding-bottom: clamp(6px, 1vh, 14px);
}

.heroName {
    position: relative;
    z-index: 3;
    width: 100%;
    margin: 0;
    line-height: 0.86;
    display: flex;
    justify-content: center;
    pointer-events: none;
}

#nom {
    display: block;
    width: 100%;
    text-align: center;
    font-family: "Climate Crisis", sans-serif;
    font-size: clamp(56px, 12.1vw, 182px);
    letter-spacing: -0.025em;
    background: linear-gradient(
        102deg,
        #FFE2AA 0%,
        #F7CA9E 52%,
        #FF8C6C 100%
    );
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    font-variation-settings: 'YEAR' 1979;
    animation: sculptName 780ms cubic-bezier(0.22, 1, 0.36, 1) 1 both;
    user-select: none;
}

@keyframes sculptName {
    from {
        font-variation-settings: 'YEAR' 2018;
    }
    to {
        font-variation-settings: 'YEAR' 1979;
    }
}

/* Optical Quadtree rising behind the upper-right of LAMOTHE (zero obscured letters) */
.lensDock {
    position: absolute;
    z-index: 2;
    left: 62%;
    top: 22%;
    transform: translate(-50%, -50%);
}

.posterOrb {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
}

.posterOrb--back {
    z-index: 1;
    width: clamp(90px, 8.5vw, 132px);
    height: clamp(90px, 8.5vw, 132px);
    top: 2%;
    left: 16%;
    background: linear-gradient(145deg, rgba(255, 226, 170, 0.78) 0%, rgba(255, 226, 170, 0) 84%);
}

.posterOrb--accent {
    z-index: -1;
    width: clamp(68px, 6vw, 96px);
    height: clamp(68px, 6vw, 96px);
    top: -14px;
    right: -20px;
    background: linear-gradient(145deg, rgba(255, 140, 108, 0.85) 0%, rgba(255, 110, 123, 0) 85%);
}

/* Lower editorial horizon */
.posterHorizon {
    position: relative;
    z-index: 3;
    display: grid;
    grid-template-columns: minmax(0, 0.42fr) minmax(0, 0.58fr);
    gap: clamp(28px, 3.8vw, 56px);
    align-items: end;
    padding-top: clamp(20px, 2.8vh, 30px);
    border-top: 1px solid rgba(255, 226, 170, 0.22);
}

.horizonLead {
    display: flex;
    flex-direction: column;
    gap: 18px;
    min-width: 0;
}

.description {
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: clamp(16px, 1.18vw, 18px);
    line-height: 1.5;
    color: rgba(255, 244, 232, 0.92);
    max-width: 40ch;
    text-wrap: pretty;
}

.description :deep(strong) {
    color: #FFE2AA;
    font-weight: 700;
}

.actionRow {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px 22px;
}

#buttonWrapper {
    background-color: rgba(14, 6, 8, 0.52);
    width: fit-content;
    display: flex;
    align-items: center;
    gap: 8px;
    border-radius: 999px;
    padding: 5px;
}

#buttonWrapper a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #FFFFFF;
    text-decoration: none;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-ui);
    font-weight: 700;
    padding: 9px 22px;
    border-radius: 999px;
    cursor: pointer;
    background: linear-gradient(to right, transparent, rgba(255, 255, 255, 0.18));
    transition:
        transform 150ms cubic-bezier(0.22, 1, 0.36, 1),
        background-color 150ms ease,
        color 150ms ease;
}

#buttonWrapper a:hover {
    background-color: rgba(255, 255, 255, 0.14);
    transform: translateY(-1px);
}

#buttonContact {
    background: #FFE2AA !important;
    color: #3D1118 !important;
}

#buttonContact:hover {
    background: #FFF1D2 !important;
    color: #2A090E !important;
}

.socialLinks {
    display: flex;
    align-items: center;
    gap: 16px;
}

.socialLink {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: rgba(255, 238, 214, 0.84);
    text-decoration: none;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-ui);
    transition: color 140ms ease;
}

.socialLink:hover {
    color: #FFE2AA;
}

.extArrow {
    width: 11px;
    height: 11px;
    flex-shrink: 0;
    opacity: 0.72;
    transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1);
}

.socialLink:hover .extArrow {
    transform: translate(2px, -2px);
    opacity: 1;
}

/* 3 open color-blocked editorial index tracks */
.horizonTracks {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(16px, 2vw, 26px);
}

.trackItem {
    display: flex;
    flex-direction: column;
    gap: 6px;
    text-decoration: none;
    min-width: 0;
    transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.trackItem:hover {
    transform: translateY(-3px);
}

.trackBar {
    display: block;
    width: 100%;
    height: 4px;
    border-radius: 999px;
    margin-bottom: 6px;
}

.trackItem--backend .trackBar {
    background-color: #FF8C6C;
}

.trackItem--systems .trackBar {
    background-color: #FF7C77;
}

.trackItem--ai .trackBar {
    background-color: #FF6E7B;
}

.trackTitle {
    font-family: "Sansation", sans-serif;
    font-size: clamp(15.5px, 1.15vw, 17.5px);
    font-weight: 700;
    color: #FFF7EC;
    line-height: 1.2;
}

.trackStack {
    font-family: "Sansation", sans-serif;
    font-size: 13px;
    line-height: 1.38;
    color: rgba(255, 236, 214, 0.78);
}

.trackProof {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    margin-top: 2px;
    font-family: "Sansation", sans-serif;
    font-size: 13px;
    font-weight: 700;
    color: #FFE2AA;
}

.trackArrow {
    width: 11px;
    height: 11px;
    flex-shrink: 0;
    transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}

.trackItem:hover .trackArrow {
    transform: translateY(2px);
}

#buttonWrapper a:focus-visible,
.socialLink:focus-visible,
.trackItem:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 3px;
    border-radius: 6px;
}

@media screen and (max-width: 960px) {
    #accueil {
        width: 90vw;
        max-width: 560px;
        min-height: 0;
        margin-top: 22px;
        padding: 12px 0 18px 0;
        gap: 28px;
    }

    .posterStage {
        padding-top: 0;
    }

    .posterTopBar {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
        margin-bottom: 10px;
    }

    #prenom {
        font-size: clamp(32px, 9vw, 44px);
    }

    .posterMeta {
        align-items: flex-start;
        text-align: left;
        padding-bottom: 0;
    }

    .monumentLayer {
        min-height: 0;
        flex-direction: column;
        gap: 18px;
    }

    #nom {
        font-size: clamp(42px, 13vw, 72px);
        text-align: left;
    }

    .lensDock {
        position: relative;
        left: auto;
        top: auto;
        transform: none;
        margin-top: 6px;
    }

    .posterOrb--back {
        width: 58px;
        height: 58px;
        top: -22px;
        left: 6%;
        right: auto;
    }

    .posterHorizon {
        grid-template-columns: 1fr;
        gap: 24px;
        padding-top: 20px;
    }

    .horizonTracks {
        grid-template-columns: 1fr;
        gap: 16px;
    }
}

@media (prefers-reduced-motion: reduce) {
    #nom {
        animation: none;
        font-variation-settings: 'YEAR' 1979;
    }

    #buttonWrapper a,
    .socialLink,
    .extArrow,
    .trackItem,
    .trackArrow {
        transition: none;
    }
}
</style>
