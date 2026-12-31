<template>
    <footer id="contact">
        <div class="contactHalo" aria-hidden="true"></div>

        <div class="contactInner">
            <div class="contactTop">
                <div class="contactHeadingBlock">
                    <h2>{{ ui.title }}</h2>
                    <p class="contactLead">{{ ui.lead }}</p>
                </div>

                <div class="contactMeta">
                    <p class="metaPrimary">{{ ui.availability }}</p>
                    <p class="metaSecondary">{{ ui.tracks }}</p>
                </div>
            </div>

            <div class="mailStage">
                <a
                    class="mailDisplay"
                    :href="mailtoHref"
                >
                    <span class="mailAddress">lamothepol@gmail.com</span>
                    <svg class="mailArrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M6 18L18 6M8 6h10v10" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </a>

                <div class="mailActions">
                    <a class="mailPrimaryCta" :href="mailtoHref">
                        {{ ui.writeCta }}
                    </a>
                    <button
                        type="button"
                        class="mailCopyBtn"
                        :class="{ 'mailCopyBtn--copied': copied }"
                        @click="copyEmail"
                    >
                        <span>{{ copied ? ui.copiedLabel : ui.copyLabel }}</span>
                    </button>
                </div>
            </div>

            <div class="contactHorizon">
                <nav class="footerLinks" :aria-label="ui.linksAria">
                    <a
                        v-for="link in externalLinks"
                        :key="link.name"
                        :href="link.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="footerLink"
                    >
                        <span>{{ link.name }}</span>
                        <svg class="extArrow" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                            <path d="M3 9L9 3M4 3h5v5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </a>
                    <a
                        href="./CV.pdf"
                        target="_blank"
                        rel="noopener"
                        class="footerLink"
                    >
                        <span>{{ ui.cvLabel }}</span>
                        <svg class="extArrow" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                            <path d="M3 9L9 3M4 3h5v5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </a>
                </nav>

                <p class="designerCredit">
                    {{ props.language === 'French' ? 'Site Web Designé Par' : 'Website Designed By' }}
                    <a
                        href="https://theo-friant.framer.website/?utm_source=pol&utm_medium=work&utm_content=sitePol"
                        target="_blank"
                        rel="noopener noreferrer"
                    >Théo Friant</a>
                </p>
            </div>
        </div>
    </footer>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue';

const props = defineProps(["language"]);

const EMAIL = 'lamothepol@gmail.com';
const copied = ref(false);
let copyTimer = null;

const externalLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/pol-lamothe/' },
    { name: 'GitHub', url: 'https://github.com/PolLamothe' },
    { name: 'LeetCode', url: 'https://leetcode.com/u/PolLamothe/' }
];

const copy = {
    French: {
        title: 'Échanger sur un stage 2027',
        lead: 'Un poste, une question technique ou une envie de discuter ingénierie : le plus direct reste un mail.',
        availability: 'Disponible 13+ semaines dès fin avril 2027',
        tracks: 'Backend · Systèmes & Parallélisme · IA',
        subject: 'Stage ingénieur 2027',
        writeCta: 'Envoyer un email',
        copyLabel: 'Copier l’adresse',
        copiedLabel: 'Adresse copiée',
        cvLabel: 'CV',
        linksAria: 'Liens externes'
    },
    English: {
        title: 'Discuss a 2027 internship',
        lead: 'An internship opportunity, a technical question, or an engineering chat: email is the fastest way to reach me.',
        availability: 'Available 13+ weeks from late April 2027',
        tracks: 'Backend · Systems & Parallelism · AI',
        subject: '2027 Engineering Internship',
        writeCta: 'Send an email',
        copyLabel: 'Copy address',
        copiedLabel: 'Address copied',
        cvLabel: 'Resume',
        linksAria: 'External links'
    }
};

const ui = computed(() => copy[props.language] || copy.French);

const mailtoHref = computed(
    () => `mailto:${EMAIL}?subject=${encodeURIComponent(ui.value.subject)}`
);

async function copyEmail() {
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(EMAIL);
        } else {
            const area = document.createElement('textarea');
            area.value = EMAIL;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            document.execCommand('copy');
            document.body.removeChild(area);
        }
        copied.value = true;
        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
            copied.value = false;
        }, 2200);
    } catch {
        copied.value = false;
    }
}

onBeforeUnmount(() => {
    if (copyTimer) clearTimeout(copyTimer);
});
</script>

<style scoped>
#contact {
    position: relative;
    width: 100%;
    margin-top: clamp(56px, 7vw, 104px);
    padding: clamp(56px, 6.5vw, 96px) 0 0 0;
    background: linear-gradient(
        180deg,
        rgba(16, 5, 9, 0) 0%,
        rgba(13, 4, 7, 0.78) 24%,
        rgba(8, 2, 4, 0.96) 100%
    );
    display: flex;
    flex-direction: column;
    align-items: center;
    scroll-margin-top: 96px;
    box-sizing: border-box;
    overflow: hidden;
}

.contactHalo {
    position: absolute;
    right: -12%;
    bottom: -36%;
    width: clamp(380px, 52vw, 760px);
    height: clamp(380px, 52vw, 760px);
    border-radius: 50%;
    background: radial-gradient(
        circle,
        rgba(255, 124, 119, 0.16) 0%,
        rgba(143, 55, 65, 0.12) 42%,
        rgba(23, 6, 9, 0) 74%
    );
    pointer-events: none;
    z-index: 0;
}

.contactInner {
    position: relative;
    z-index: 1;
    width: min(86vw, 1180px);
    display: flex;
    flex-direction: column;
}

.contactTop {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 24px 48px;
}

.contactHeadingBlock {
    flex: 1;
    min-width: 0;
}

h2 {
    color: #FFE2AA;
    font-family: "HelveticaNeue", sans-serif;
    font-weight: 200;
    letter-spacing: 0.02em;
    font-size: var(--text-section);
    line-height: 1.06;
    margin: 0;
    text-wrap: balance;
}

.contactLead {
    margin: 14px 0 0 0;
    max-width: 48ch;
    color: rgba(255, 232, 212, 0.78);
    font-size: var(--text-body);
    line-height: 1.5;
    text-wrap: pretty;
}

.contactMeta {
    text-align: right;
    flex-shrink: 0;
    padding-bottom: 2px;
}

.metaPrimary {
    margin: 0;
    color: #FFE2AA;
    font-size: var(--text-ui);
    line-height: 1.4;
}

.metaSecondary {
    margin: 4px 0 0 0;
    color: rgba(255, 224, 198, 0.68);
    font-size: var(--text-sm);
    line-height: 1.4;
    text-wrap: balance;
}

.mailStage {
    margin-top: clamp(34px, 4.2vw, 56px);
    padding-bottom: clamp(34px, 4vw, 52px);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 22px;
}

.mailDisplay {
    display: inline-flex;
    align-items: center;
    gap: clamp(10px, 1.4vw, 20px);
    max-width: 100%;
    text-decoration: none;
    padding-bottom: 8px;
    border-bottom: 1px solid rgba(255, 226, 170, 0.24);
    transition:
        border-color 0.2s cubic-bezier(0.22, 1, 0.36, 1),
        transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.mailAddress {
    font-family: "HelveticaNeue", sans-serif;
    font-weight: 200;
    font-size: clamp(24px, 4.6vw, 68px);
    line-height: 1.04;
    letter-spacing: -0.015em;
    background: linear-gradient(96deg, #FFE2AA 0%, #F7CA9E 52%, #FF8C6C 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    transition: opacity 0.2s ease;
}

.mailArrow {
    width: clamp(18px, 2.4vw, 34px);
    height: clamp(18px, 2.4vw, 34px);
    color: #FF8C6C;
    flex-shrink: 0;
    transition:
        transform 0.2s cubic-bezier(0.22, 1, 0.36, 1),
        color 0.2s ease;
}

.mailDisplay:hover,
.mailDisplay:focus-visible {
    border-bottom-color: rgba(255, 140, 108, 0.72);
}

.mailDisplay:hover .mailArrow,
.mailDisplay:focus-visible .mailArrow {
    transform: translate(4px, -4px);
    color: #FFE2AA;
}

.mailDisplay:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 6px;
    border-radius: 4px;
}

.mailActions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 18px 26px;
}

.mailPrimaryCta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 12px 26px;
    border-radius: 999px;
    background: linear-gradient(135deg, #FFE2AA 0%, #F7C99E 100%);
    color: #26070B;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-ui);
    font-weight: 700;
    text-decoration: none;
    transition:
        transform 0.16s cubic-bezier(0.22, 1, 0.36, 1),
        filter 0.16s ease;
}

.mailPrimaryCta:hover,
.mailPrimaryCta:focus-visible {
    transform: translateY(-2px);
    filter: brightness(1.04);
}

.mailPrimaryCta:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 3px;
}

.mailCopyBtn {
    border: none;
    background: transparent;
    padding: 6px 2px;
    color: rgba(255, 232, 212, 0.78);
    font-family: "Sansation", sans-serif;
    font-size: var(--text-ui);
    cursor: pointer;
    border-bottom: 1px solid rgba(255, 226, 170, 0.28);
    transition:
        color 0.16s ease,
        border-color 0.16s ease;
}

.mailCopyBtn:hover,
.mailCopyBtn:focus-visible {
    color: #FFE2AA;
    border-bottom-color: #FFE2AA;
}

.mailCopyBtn:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 4px;
    border-radius: 3px;
}

.mailCopyBtn--copied {
    color: #FFE2AA;
    border-bottom-color: #FF8C6C;
}

.contactHorizon {
    width: 100%;
    padding: 22px 0 30px 0;
    border-top: 1px solid rgba(255, 226, 170, 0.14);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px 32px;
}

.footerLinks {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px 26px;
}

.footerLink {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: rgba(255, 236, 218, 0.78);
    text-decoration: none;
    font-size: var(--text-ui);
    transition: color 0.16s ease;
}

.footerLink .extArrow {
    width: 11px;
    height: 11px;
    flex-shrink: 0;
    color: rgba(255, 140, 108, 0.8);
    transition:
        transform 0.16s cubic-bezier(0.22, 1, 0.36, 1),
        color 0.16s ease;
}

.footerLink:hover,
.footerLink:focus-visible {
    color: #FFE2AA;
}

.footerLink:hover .extArrow,
.footerLink:focus-visible .extArrow {
    transform: translate(2px, -2px);
    color: #FFE2AA;
}

.footerLink:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 4px;
    border-radius: 3px;
}

.designerCredit {
    margin: 0;
    color: rgba(255, 236, 218, 0.66);
    font-size: var(--text-xs);
    text-align: right;
}

.designerCredit a {
    color: #FFE2AA;
    text-decoration: none;
    transition: opacity 0.15s ease;
}

.designerCredit a:hover,
.designerCredit a:focus-visible {
    opacity: 0.85;
    text-decoration: underline;
}

@media screen and (max-width: 900px) {
    .contactTop {
        flex-direction: column;
        align-items: flex-start;
        gap: 18px;
    }

    .contactMeta {
        text-align: left;
    }
}

@media screen and (max-width: 680px) {
    .contactInner {
        width: 90vw;
    }

    .mailDisplay {
        width: 100%;
        justify-content: space-between;
    }

    .mailAddress {
        font-size: clamp(20px, 6.2vw, 32px);
    }

    .contactHorizon {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
    }

    .designerCredit {
        text-align: left;
    }
}

@media (prefers-reduced-motion: reduce) {
    .mailDisplay,
    .mailAddress,
    .mailArrow,
    .mailPrimaryCta,
    .mailCopyBtn,
    .footerLink,
    .footerLink .extArrow {
        transition: none;
    }
}
</style>
