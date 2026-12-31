<template>
    <div id="experiencesPanel">
        <div class="sectionHeader">
            <img :src="'./img/exp/sac.svg'" class="sectionIcon" alt="">
            <h3 class="sectionTitle">{{ props.language === 'French' ? 'Expériences' : 'Experiences' }}</h3>
            <span class="headerRule" aria-hidden="true"></span>
        </div>

        <div class="itemsList">
            <article
                v-for="item in currentData"
                :key="item.id"
                :data-id="item.id"
                class="expEntry"
            >
                <div class="expTop">
                    <div class="expTopLeft">
                        <span class="expYear" aria-hidden="true">{{ item.year }}</span>
                        <div class="expTitleBlock">
                            <p class="date">{{ item.date }}</p>
                            <h4 class="name">{{ item.name }}</h4>
                        </div>
                    </div>
                    <img :src="'./img/exp/' + item.image" :alt="item.logoAlt" class="expLogo">
                </div>

                <p class="description">{{ item.description }}</p>

                <div class="expActions">
                    <p class="stackLine">{{ item.stack }}</p>
                    <button
                        v-if="item.impact"
                        type="button"
                        class="impactToggle"
                        :class="{ 'is-open': openDetails[item.id] }"
                        :aria-expanded="Boolean(openDetails[item.id])"
                        @click="toggleDetail(item.id)"
                    >
                        <span>{{ openDetails[item.id] ? labels.hide : labels.show }}</span>
                        <svg
                            class="toggleChevron"
                            :class="{ open: openDetails[item.id] }"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="M6 9l6 6 6-6"
                                stroke="currentColor"
                                stroke-width="2.2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    </button>
                </div>

                <div
                    v-if="item.impact && openDetails[item.id]"
                    class="impactCard"
                >
                    <div class="impactCompare">
                        <div class="impactBefore">
                            <p class="impactLabel impactLabel--before">{{ labels.before }}</p>
                            <p class="impactHeadline impactHeadline--before">{{ item.impact.beforeTitle }}</p>
                            <p class="impactText impactText--before">{{ item.impact.beforeText }}</p>
                        </div>
                        <div class="impactAfter">
                            <span class="impactWatermark" aria-hidden="true">{{ item.impact.watermark }}</span>
                            <p class="impactLabel impactLabel--after">{{ labels.after }}</p>
                            <p class="impactHeadline impactHeadline--after">{{ item.impact.afterTitle }}</p>
                            <p class="impactText impactText--after">{{ item.impact.afterText }}</p>
                        </div>
                    </div>

                    <div class="impactPoints">
                        <div
                            v-for="point in item.impact.points"
                            :key="point.title"
                            class="impactPoint"
                        >
                            <p class="pointTitle">{{ point.title }}</p>
                            <p class="pointText">{{ point.text }}</p>
                        </div>
                    </div>
                </div>
            </article>
        </div>
    </div>
</template>

<script setup>
import { reactive, computed } from 'vue';

const props = defineProps(["language"]);

const openDetails = reactive({
    kodemed: true,
    mieres: false
});

const toggleDetail = (id) => {
    openDetails[id] = !openDetails[id];
};

const labelTexts = {
    French: {
        show: 'Voir l’impact technique',
        hide: 'Masquer le détail',
        before: 'Existant',
        after: 'Architecture livrée'
    },
    English: {
        show: 'View technical impact',
        hide: 'Hide details',
        before: 'Before',
        after: 'Delivered architecture'
    }
};

const labels = computed(() => labelTexts[props.language] || labelTexts.French);

const data = {
    French: [
        {
            id: 'kodemed',
            year: '2026',
            date: 'Juin 2026 · Août 2026 · Concarneau & Suisse',
            name: 'Stagiaire Développeur Java & Moteur de Recherche · KodeMed AG',
            description:
                'Conception en TDD et déploiement d’un moteur de recherche médical multilingue (FR/DE/IT) sous Java 21, Spring Boot et Apache Lucene pour les nomenclatures ICD-10, CHOP et ATC.',
            stack: 'Java 21 · Spring Boot · Apache Lucene · PostgreSQL (pg_trgm) · TDD · Claude Code / Agents IA · Docker · Kubernetes · Python',
            image: 'kodemed.png',
            logoAlt: 'KodeMed AG',
            impact: {
                watermark: 'LUCENE',
                beforeTitle: 'Recherche SQL par trigrammes',
                beforeText:
                    'Pertinence linguistique limitée sur la terminologie médicale multilingue, sans racinisation ni gestion dynamique de synonymes métier.',
                afterTitle: 'Serveur dédié Apache Lucene en TDD',
                afterText:
                    'Instances isolées par langue (FR/DE/IT) avec racinisation, rechargement à chaud des synonymes et bascule transparente vers PostgreSQL en cas de panne.',
                points: [
                    {
                        title: 'Haute disponibilité & Sécurité',
                        text: 'Fallback automatique PostgreSQL (pg_trgm) et durcissement thread-safety, fuites mémoire et TLS.'
                    },
                    {
                        title: 'Performance & Kubernetes',
                        text: 'Enrichissement post-recherche unifié en O(n) en mémoire, pods Docker/K8s par langue et on-premise.'
                    },
                    {
                        title: 'Claude Code & Audit Python',
                        text: 'Usage d’agents IA pour les tests TDD, revues et refactoring, validé par un audit comparatif Python.'
                    }
                ]
            }
        },
        {
            id: 'mieres',
            year: '2025',
            date: 'Avril 2025 · Juillet 2025 · Concarneau (Stage prolongé en CDD)',
            name: 'Développeur Logiciel & Web · Mieres IT (Air & Dev)',
            description:
                'Modernisation d’une plateforme IoT d’irrigation agricole héritée (1992) et développements web/microservices, stage prolongé en CDD.',
            stack: 'Golang · TCP / AVL / MODBUS · Java · Spring Boot · Eureka · Keycloak · React / TypeScript · Docker',
            image: 'mieres.jpg',
            logoAlt: 'Mieres IT',
            impact: {
                watermark: 'GOLANG',
                beforeTitle: 'Serveur Pascal piloté par SMS',
                beforeText:
                    'Architecture historique (1992) dépendante d’échanges SMS coûteux, induisant jusqu’à 10 minutes de latence pour les commandes terrain.',
                afterTitle: 'Serveur TCP/GPRS persistant en Golang',
                afterText:
                    'Connexions simultanées par Goroutines (sync.Mutex, channels, timeouts 10 s), décodage binaire AVL et envoi direct d’ordres MODBUS RS-485.',
                points: [
                    {
                        title: 'Transition sans coupure',
                        text: 'Isolation d’un binaire Go par client, supervision Python, Eureka, relais vers le parseur Pascal et tests TCP.'
                    },
                    {
                        title: 'Sécurité & Prestashop 8',
                        text: 'Correctif d’une faille XSS en production et refonte multilingue (i18n) sous stack Docker Compose.'
                    },
                    {
                        title: 'Microservices e-commerce',
                        text: 'Architecture Spring Boot, Feign, Keycloak et interface React TypeScript avec automatisations Selenium et API OpenAI.'
                    }
                ]
            }
        },
        {
            id: 'freelance',
            year: '2024',
            date: 'Juillet 2024 · Remote',
            name: 'Développeur Freelance Node.js · Projet Client',
            description:
                'Conception d’un programme autonome de pilotage pour un automate d’achat et revente d’objets virtuels, avec exigence stricte de résilience financière sans perte monétaire tolérée.',
            stack: 'Node.js · TypeScript',
            image: 'js.png',
            logoAlt: 'Node.js',
            impact: null
        }
    ],
    English: [
        {
            id: 'kodemed',
            year: '2026',
            date: 'June 2026 · August 2026 · Concarneau & Switzerland',
            name: 'Java & Search Engine Developer Intern · KodeMed AG',
            description:
                'TDD design and deployment of a multilingual medical search engine (FR/DE/IT) in Java 21, Spring Boot, and Apache Lucene covering ICD-10, CHOP, and ATC codes.',
            stack: 'Java 21 · Spring Boot · Apache Lucene · PostgreSQL (pg_trgm) · TDD · Claude Code / AI Agents · Docker · Kubernetes · Python',
            image: 'kodemed.png',
            logoAlt: 'KodeMed AG',
            impact: {
                watermark: 'LUCENE',
                beforeTitle: 'SQL trigram search',
                beforeText:
                    'Limited linguistic relevance on multilingual clinical terminology, lacking language-aware stemming and live domain synonyms.',
                afterTitle: 'Dedicated TDD Apache Lucene server',
                afterText:
                    'Dedicated per-language instances (FR/DE/IT) with stemming, hot-reloaded synonyms, and transparent failover to PostgreSQL if unavailable.',
                points: [
                    {
                        title: 'High availability & Hardening',
                        text: 'Automatic PostgreSQL (pg_trgm) fallback with thread-safety, memory leak, and TLS hardening.'
                    },
                    {
                        title: 'Performance & Kubernetes',
                        text: 'Unified O(n) in-memory post-search enrichment, per-language Docker/K8s pods, and on-premise deployment.'
                    },
                    {
                        title: 'Claude Code & Python Audit',
                        text: 'Used AI coding agents for TDD tests, reviews, and refactoring, validated through a Python relevance audit.'
                    }
                ]
            }
        },
        {
            id: 'mieres',
            year: '2025',
            date: 'April 2025 · July 2025 · Concarneau (Internship extended to fixed-term contract)',
            name: 'Software & Web Developer · Mieres IT (Air & Dev)',
            description:
                'Modernization of a legacy 1992 agricultural IoT irrigation platform alongside web and microservices work, extended into a fixed-term contract.',
            stack: 'Golang · TCP / AVL / MODBUS · Java · Spring Boot · Eureka · Keycloak · React / TypeScript · Docker',
            image: 'mieres.jpg',
            logoAlt: 'Mieres IT',
            impact: {
                watermark: 'GOLANG',
                beforeTitle: 'Legacy Pascal server over SMS',
                beforeText:
                    '1992 architecture relying on paid SMS exchanges, introducing recurring messaging costs and up to 10 minutes of field latency.',
                afterTitle: 'Persistent Golang TCP/GPRS server',
                afterText:
                    'Concurrent connections via Goroutines (sync.Mutex, channels, 10s read deadlines), binary AVL decoding, and direct MODBUS RS-485 commands.',
                points: [
                    {
                        title: 'Zero-downtime coexistence',
                        text: 'Isolated per-client Go binaries, Python supervisor, Eureka discovery, legacy Pascal relay, and live TCP integration tests.'
                    },
                    {
                        title: 'Security & Prestashop 8',
                        text: 'Patched a production XSS flaw and delivered a Dockerized multilingual (i18n) Prestashop 8 setup.'
                    },
                    {
                        title: 'E-commerce microservices',
                        text: 'Spring Boot, Feign, Keycloak, and React TypeScript modules integrating Selenium scraping and OpenAI API.'
                    }
                ]
            }
        },
        {
            id: 'freelance',
            year: '2024',
            date: 'July 2024 · Remote',
            name: 'Freelance Node.js Developer · Client Project',
            description:
                'Built an autonomous control system for a virtual item trading bot under strict financial resilience constraints with zero tolerated monetary loss.',
            stack: 'Node.js · TypeScript',
            image: 'js.png',
            logoAlt: 'Node.js',
            impact: null
        }
    ]
};

const currentData = computed(() => data[props.language] || data.French);
</script>

<style scoped>
#experiencesPanel {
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
    display: flex;
    flex-direction: column;
}

.expEntry {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 28px 0;
    border-top: 1px solid rgba(255, 226, 170, 0.16);
    box-sizing: border-box;
}

.expEntry:first-child {
    border-top: none;
    padding-top: 2px;
}

.expEntry:last-child {
    padding-bottom: 0;
}

.expTop {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
}

.expTopLeft {
    display: flex;
    align-items: flex-start;
    gap: 20px;
    min-width: 0;
}

.expYear {
    font-family: "HelveticaNeue", sans-serif;
    font-weight: 200;
    font-size: clamp(36px, 3.3vw, 48px);
    line-height: 0.88;
    letter-spacing: -0.02em;
    color: rgba(255, 226, 170, 0.72);
    user-select: none;
    flex-shrink: 0;
    min-width: clamp(82px, 7.6vw, 108px);
    font-variant-numeric: tabular-nums;
}

.expTitleBlock {
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding-top: 2px;
    min-width: 0;
}

.date {
    color: rgba(255, 226, 170, 0.8);
    margin: 0;
    font-size: var(--text-xs);
}

.name {
    color: #FFFFFF;
    font-family: "Sansation", sans-serif;
    margin: 0;
    font-weight: 700;
    font-size: clamp(19px, 1.55vw, 23px);
    line-height: 1.24;
    text-wrap: balance;
}

.expLogo {
    width: 42px;
    height: 42px;
    object-fit: contain;
    background-color: #FFFFFF;
    border-radius: 11px;
    padding: 4px;
    box-sizing: border-box;
    flex-shrink: 0;
    box-shadow: 0 8px 18px rgba(24, 5, 9, 0.28);
}

.description {
    width: 100%;
    max-width: 66ch;
    text-align: left;
    color: rgba(255, 246, 236, 0.9);
    font-size: var(--text-body);
    line-height: 1.56;
    margin: 0;
    text-wrap: pretty;
}

.expActions {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    margin-top: 2px;
}

.stackLine {
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-xs);
    line-height: 1.48;
    color: #FFE2AA;
}

.impactToggle {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border: none;
    background: rgba(255, 226, 170, 0.14);
    color: #FFE2AA;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-ui);
    font-weight: 700;
    padding: 8px 18px;
    border-radius: 999px;
    cursor: pointer;
    transition:
        background-color 140ms ease,
        color 140ms ease,
        transform 140ms cubic-bezier(0.22, 1, 0.36, 1);
}

.impactToggle:hover {
    background: #FFE2AA;
    color: #3D1118;
    transform: translateY(-1px);
}

.impactToggle.is-open {
    background: rgba(28, 7, 11, 0.56);
    color: #FFE2AA;
}

.impactToggle.is-open:hover {
    background: rgba(28, 7, 11, 0.78);
    color: #FFFFFF;
}

.impactToggle:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 2px;
}

.toggleChevron {
    width: 15px;
    height: 15px;
    transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.toggleChevron.open {
    transform: rotate(180deg);
}

/* Warm Color-Blocked Before -> After Impact Card (sole solid graphic slab) */
.impactCard {
    margin-top: 6px;
    border-radius: 22px;
    overflow: hidden;
    box-shadow: 0 22px 44px rgba(20, 4, 7, 0.38);
}

.impactCompare {
    display: grid;
    grid-template-columns: 0.88fr 1.12fr;
}

.impactBefore {
    background: rgba(34, 8, 13, 0.88);
    padding: 20px 22px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    box-sizing: border-box;
}

.impactAfter {
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #FFE2AA 0%, #F7C99E 100%);
    padding: 20px 24px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    box-sizing: border-box;
}

.impactWatermark {
    position: absolute;
    right: -10px;
    bottom: -16px;
    font-family: "Climate Crisis", sans-serif;
    font-size: clamp(42px, 4.2vw, 62px);
    line-height: 0.88;
    color: rgba(149, 57, 32, 0.11);
    pointer-events: none;
    user-select: none;
    white-space: nowrap;
}

.impactLabel {
    position: relative;
    z-index: 1;
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-xs);
    font-weight: 700;
    line-height: 1.2;
}

.impactLabel--before {
    color: #FF9C7E;
}

.impactLabel--after {
    color: #842B1E;
}

.impactHeadline {
    position: relative;
    z-index: 1;
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: 17.5px;
    font-weight: 700;
    line-height: 1.24;
    text-wrap: balance;
}

.impactHeadline--before {
    color: #FFF4E6;
}

.impactHeadline--after {
    color: #4C151B;
}

.impactText {
    position: relative;
    z-index: 1;
    margin: 2px 0 0 0;
    font-family: "Sansation", sans-serif;
    font-size: 14px;
    line-height: 1.5;
    text-wrap: pretty;
}

.impactText--before {
    color: rgba(255, 240, 224, 0.84);
}

.impactText--after {
    color: #3D1118;
}

.impactPoints {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px 20px;
    padding: 18px 22px 20px 22px;
    background: rgba(24, 5, 9, 0.72);
    box-sizing: border-box;
}

.impactPoint {
    display: flex;
    flex-direction: column;
    gap: 5px;
    border-left: 2px solid rgba(255, 226, 170, 0.45);
    padding-left: 12px;
    min-width: 0;
}

.pointTitle {
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: 13.5px;
    font-weight: 700;
    line-height: 1.25;
    color: #FFE2AA;
}

.pointText {
    margin: 0;
    font-family: "Sansation", sans-serif;
    font-size: 13.5px;
    line-height: 1.46;
    color: rgba(255, 244, 232, 0.88);
    text-wrap: pretty;
}

@media screen and (max-width: 960px) {
    .sectionHeader {
        margin-bottom: 18px;
    }

    .expEntry {
        padding: 22px 0;
    }

    .expTopLeft {
        flex-direction: column;
        gap: 6px;
    }

    .expYear {
        font-size: 32px;
    }

    .expLogo {
        width: 38px;
        height: 38px;
        border-radius: 10px;
    }

    .impactToggle {
        width: 100%;
        justify-content: center;
    }

    .impactCard {
        border-radius: 18px;
    }

    .impactCompare {
        grid-template-columns: 1fr;
    }

    .impactBefore,
    .impactAfter {
        padding: 18px;
    }

    .impactWatermark {
        font-size: 40px;
        bottom: -10px;
        right: -6px;
    }

    .impactPoints {
        grid-template-columns: 1fr;
        gap: 14px;
        padding: 16px 18px 18px 18px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .impactToggle,
    .toggleChevron {
        transition: none;
    }

    .impactToggle:hover {
        transform: none;
    }
}
</style>
