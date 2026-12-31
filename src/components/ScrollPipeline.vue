<template>
    <nav
        class="pipelineRail"
        :class="{
            'pipelineRail--hidden': !hasScrolled && !isHovered && !isFocused,
            'pipelineRail--active': isScrolling || isHovered || isFocused,
            'pipelineRail--idle': hasScrolled && !isScrolling && !isHovered && !isFocused
        }"
        :aria-label="props.language === 'French' ? 'Navigation des sections' : 'Section navigation'"
        @mouseenter="isHovered = true"
        @mouseleave="onRailLeave"
        @focusin="isFocused = true"
        @focusout="onFocusOut"
    >
        <svg
            class="pipelineSvg"
            :viewBox="`0 0 ${SVG_W} ${SVG_H}`"
            fill="none"
            aria-hidden="true"
        >
            <!-- Fork-Join DAG segments between each pair of section sync nodes -->
            <g v-for="seg in segments" :key="'seg-' + seg.idx">
                <!-- Base ghost topology (fan-out -> parallel lanes -> fan-in) -->
                <path
                    v-for="branch in seg.branches"
                    :key="'bg-' + seg.idx + '-' + branch.id"
                    :d="branch.d"
                    class="dagBase"
                />

                <!-- Completed branch fill traced along exact fork-join curves -->
                <path
                    v-for="branch in seg.branches"
                    :key="'fill-' + seg.idx + '-' + branch.id"
                    :d="branch.d"
                    pathLength="1"
                    :stroke="branch.color"
                    stroke-dasharray="1 2"
                    :stroke-dashoffset="1 - branch.progress"
                    class="dagFill"
                    :class="{ 'dagFill--done': seg.done }"
                />

                <!-- Active concurrent work-slice packet sliding along each forked branch -->
                <path
                    v-for="branch in seg.branches"
                    :key="'pkt-' + seg.idx + '-' + branch.id"
                    v-show="branch.packetLen > 0.008"
                    :d="branch.d"
                    pathLength="1"
                    :stroke="branch.color"
                    :stroke-dasharray="`${branch.packetLen} 2`"
                    :stroke-dashoffset="-branch.packetStart"
                    class="dagPacket"
                />
            </g>

            <!-- Join / Fork synchronization vertices (single central diamond per section) -->
            <g
                v-for="(barrier, bIdx) in barriers"
                :key="'bar-' + barrier.id"
                class="syncNode"
                :class="{
                    'syncNode--passed': barrier.passed,
                    'syncNode--synced': barrier.synced,
                    'syncNode--hovered': hoveredIdx === bIdx
                }"
            >
                <polygon
                    v-if="barrier.synced || hoveredIdx === bIdx"
                    :points="diamondPoints(CX, barrier.y, 7.6)"
                    class="syncHalo"
                />
                <polygon
                    :points="diamondPoints(CX, barrier.y, barrier.synced || hoveredIdx === bIdx ? 4.2 : 3.0)"
                    class="syncDiamond"
                />
            </g>
        </svg>

        <!-- Accessible section join-node hit targets + hover/focus labels -->
        <button
            v-for="(barrier, bIdx) in barriers"
            :key="'btn-' + barrier.id"
            type="button"
            class="barrierHit"
            :style="{ top: `${(barrier.y / SVG_H) * 100}%` }"
            :aria-label="barrier.label"
            :aria-current="activeBarrierIdx === bIdx ? 'location' : undefined"
            @mouseenter="hoveredIdx = bIdx"
            @mouseleave="hoveredIdx = -1"
            @focus="hoveredIdx = bIdx"
            @blur="hoveredIdx = -1"
            @click="jumpToSection(barrier.id)"
        >
            <span
                class="barrierTip"
                :class="{ 'barrierTip--visible': hoveredIdx === bIdx }"
            >
                {{ barrier.label }}
            </span>
        </button>
    </nav>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
    language: {
        type: String,
        default: 'French'
    }
});

const SVG_W = 42;
const SVG_H = 360;
const CX = 21;
const FORK_SPREAD = 13;
const Y_TOP = 16;
const Y_BOTTOM = 344;
const TRACK_LEN = Y_BOTTOM - Y_TOP;

const LANES = [
    { id: 'left', offset: -FORK_SPREAD, color: '#FFE2AA', curve: (u) => 1 - Math.pow(1 - u, 1.62) },
    { id: 'center', offset: 0, color: '#FF8C6C', curve: (u) => u },
    { id: 'right', offset: FORK_SPREAD, color: '#FF6E7B', curve: (u) => Math.pow(u, 1.66) }
];

const SECTION_DEFS = [
    { id: 'accueil', fr: 'Accueil', en: 'Home' },
    { id: 'studyExperiences', fr: 'Parcours', en: 'Background' },
    { id: 'compétences', fr: 'Compétences', en: 'Skills' },
    { id: 'projects', fr: 'Projets', en: 'Projects' },
    { id: 'beyondCode', fr: 'Au-delà', en: 'Beyond' },
    { id: 'contact', fr: 'Contact', en: 'Contact' }
];

const scrollRatio = ref(0);
const hasScrolled = ref(false);
const isScrolling = ref(false);
const isHovered = ref(false);
const isFocused = ref(false);
const hoveredIdx = ref(-1);

const sectionScrollRatios = ref([0, 0.2, 0.44, 0.64, 0.88, 1]);
const visualBarrierRatios = ref([0, 0.2, 0.44, 0.64, 0.88, 1]);

let rafScheduled = false;
let idleTimer = null;
let resizeObserver = null;

function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
}

function diamondPoints(cx, cy, r) {
    return `${cx},${(cy - r).toFixed(1)} ${(cx + r).toFixed(1)},${cy} ${cx},${(cy + r).toFixed(1)} ${(cx - r).toFixed(1)},${cy}`;
}

function buildBranchPath(y0, y1, offset) {
    if (offset === 0) {
        return `M ${CX} ${y0.toFixed(1)} L ${CX} ${y1.toFixed(1)}`;
    }
    const xB = CX + offset;
    const dy = Math.max(8, y1 - y0);
    const fork = Math.min(18, dy * 0.31);
    const yForkEnd = y0 + fork;
    const yJoinStart = y1 - fork;

    const c1y = (y0 + fork * 0.56).toFixed(1);
    const c2y = (y0 + fork * 0.44).toFixed(1);
    const c3y = (y1 - fork * 0.44).toFixed(1);
    const c4y = (y1 - fork * 0.56).toFixed(1);

    return [
        `M ${CX} ${y0.toFixed(1)}`,
        `C ${CX} ${c1y} ${xB} ${c2y} ${xB} ${yForkEnd.toFixed(1)}`,
        `L ${xB} ${yJoinStart.toFixed(1)}`,
        `C ${xB} ${c3y} ${CX} ${c4y} ${CX} ${y1.toFixed(1)}`
    ].join(' ');
}

function measureSections() {
    const docEl = document.documentElement;
    const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);

    const raw = SECTION_DEFS.map((def, idx) => {
        if (idx === 0) return 0;
        if (idx === SECTION_DEFS.length - 1) return 1;
        const el = document.getElementById(def.id);
        if (!el) return idx / (SECTION_DEFS.length - 1);
        const top = el.getBoundingClientRect().top + window.scrollY - 96;
        return clamp(top / maxScroll, 0.04, 0.96);
    });

    for (let i = 1; i < raw.length - 1; i++) {
        if (raw[i] <= raw[i - 1] + 0.02) {
            raw[i] = Math.min(0.96, raw[i - 1] + 0.02);
        }
    }
    sectionScrollRatios.value = raw;

    const MIN_GAP = 0.14;
    const visual = [...raw];
    for (let i = 1; i < visual.length - 1; i++) {
        visual[i] = Math.max(visual[i], visual[i - 1] + MIN_GAP);
    }
    for (let i = visual.length - 2; i >= 1; i--) {
        visual[i] = Math.min(visual[i], visual[i + 1] - MIN_GAP);
    }
    visualBarrierRatios.value = visual;
}

function readScrollState() {
    rafScheduled = false;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const y = window.scrollY;
    scrollRatio.value = clamp(y / maxScroll, 0, 1);
    hasScrolled.value = y >= 48;
}

function onScroll() {
    isScrolling.value = true;
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
        isScrolling.value = false;
    }, 1350);

    if (!rafScheduled) {
        rafScheduled = true;
        requestAnimationFrame(readScrollState);
    }
}

function onResize() {
    measureSections();
    readScrollState();
}

function onRailLeave() {
    isHovered.value = false;
    hoveredIdx.value = -1;
}

function onFocusOut(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
        isFocused.value = false;
        hoveredIdx.value = -1;
    }
}

function jumpToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start'
    });
}

const barriers = computed(() => {
    const s = scrollRatio.value;
    const scrollStops = sectionScrollRatios.value;
    const visStops = visualBarrierRatios.value;
    const isFr = props.language === 'French';

    return SECTION_DEFS.map((def, idx) => {
        const sr = scrollStops[idx];
        const vr = visStops[idx];
        const dist = Math.abs(s - sr);
        const synced = dist < 0.032;
        const passed = s >= sr - 0.015;
        return {
            id: def.id,
            label: isFr ? def.fr : def.en,
            y: Y_TOP + vr * TRACK_LEN,
            synced,
            passed
        };
    });
});

const segments = computed(() => {
    const s = scrollRatio.value;
    const scrollStops = sectionScrollRatios.value;
    const bList = barriers.value;
    const PACKET_SLICE = 0.24;

    const list = [];
    for (let i = 0; i < bList.length - 1; i++) {
        const s0 = scrollStops[i];
        const s1 = scrollStops[i + 1];
        const span = Math.max(0.0001, s1 - s0);
        const localT = clamp((s - s0) / span, 0, 1);
        const isActiveSeg = localT > 0.002 && localT < 0.998;
        const done = localT >= 0.998;

        const y0 = bList[i].y;
        const y1 = bList[i + 1].y;

        const branches = LANES.map((lane) => {
            const p = done ? 1 : localT <= 0 ? 0 : lane.curve(localT);
            const packetStart = isActiveSeg ? Math.max(0, p - PACKET_SLICE) : 0;
            const packetLen = isActiveSeg ? Math.max(0, p - packetStart) : 0;
            return {
                id: lane.id,
                color: lane.color,
                d: buildBranchPath(y0, y1, lane.offset),
                progress: p,
                packetStart,
                packetLen
            };
        });

        list.push({
            idx: i,
            done,
            branches
        });
    }
    return list;
});

const activeBarrierIdx = computed(() => {
    const s = scrollRatio.value;
    const stops = sectionScrollRatios.value;
    let active = 0;
    for (let i = 0; i < stops.length; i++) {
        if (s >= stops[i] - 0.03) {
            active = i;
        }
    }
    return active;
});

onMounted(() => {
    measureSections();
    readScrollState();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
            measureSections();
            readScrollState();
        });
        resizeObserver.observe(document.body);
    }
});

onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    if (idleTimer) clearTimeout(idleTimer);
    if (resizeObserver) resizeObserver.disconnect();
});
</script>

<style scoped>
.pipelineRail {
    position: fixed;
    right: clamp(12px, 1.5vw, 28px);
    top: 50%;
    transform: translateY(-50%);
    width: 42px;
    height: min(50vh, 360px);
    z-index: 9;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1);
}

.pipelineRail--hidden {
    opacity: 0;
    pointer-events: none;
}

.pipelineRail--idle {
    opacity: 0.28;
    pointer-events: auto;
}

.pipelineRail--active {
    opacity: 0.94;
    pointer-events: auto;
}

.pipelineSvg {
    width: 100%;
    height: 100%;
    display: block;
    overflow: visible;
    pointer-events: none;
}

.dagBase {
    stroke: rgba(255, 226, 170, 0.14);
    stroke-width: 1.1;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.dagFill {
    stroke-width: 1.45;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.62;
}

.dagFill--done {
    opacity: 0.42;
}

.dagPacket {
    stroke-width: 2.75;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.98;
}

.syncDiamond {
    fill: #1A080C;
    stroke: rgba(255, 226, 170, 0.34);
    stroke-width: 1.15;
    transition: fill 0.2s ease, stroke 0.2s ease;
}

.syncNode--passed .syncDiamond {
    fill: rgba(255, 226, 170, 0.62);
    stroke: #FFE2AA;
}

.syncNode--synced .syncDiamond,
.syncNode--hovered .syncDiamond {
    fill: #FFE2AA;
    stroke: #FFE2AA;
}

.syncHalo {
    fill: rgba(255, 226, 170, 0.14);
    stroke: rgba(255, 226, 170, 0.52);
    stroke-width: 1;
}

.barrierHit {
    position: absolute;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 44px;
    height: 26px;
    padding: 0;
    margin: 0;
    border: none;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
}

.barrierHit:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 2px;
    border-radius: 999px;
}

.barrierTip {
    position: absolute;
    right: calc(100% + 10px);
    top: 50%;
    transform: translate(4px, -50%);
    padding: 5px 11px;
    border-radius: 999px;
    background: rgba(24, 8, 12, 0.92);
    color: #FFE2AA;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-xs);
    line-height: 1.1;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.34);
    transition: opacity 0.14s ease, transform 0.14s cubic-bezier(0.22, 1, 0.36, 1);
}

.barrierTip--visible {
    opacity: 1;
    transform: translate(0, -50%);
}

@media screen and (max-width: 1179px) {
    .pipelineRail {
        display: none;
    }
}

@media (prefers-reduced-motion: reduce) {
    .pipelineRail,
    .syncDiamond,
    .barrierTip {
        transition: none;
    }
}
</style>
