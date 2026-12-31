<template>
    <div ref="stageRef" class="graphStage">
        <div class="graphBar">
            <div class="graphLegend">
                <span class="legendItem">
                    <span class="legendDot legendDot--hub" aria-hidden="true"></span>
                    <span>{{ ui.hubs }}</span>
                </span>
                <span class="legendItem">
                    <span class="legendDot legendDot--skill" aria-hidden="true"></span>
                    <span>{{ ui.skills }}</span>
                </span>
                <span class="legendItem legendItem--muted">
                    <span class="legendScale" aria-hidden="true">
                        <span class="scaleDot scaleDot--sm"></span>
                        <span class="scaleDot scaleDot--lg"></span>
                    </span>
                    <span>{{ ui.sizeMeaning }}</span>
                </span>
            </div>
            <div class="graphRight">
                <p class="graphHint">
                    <template v-if="activeHub">
                        {{ ui.hubSelected(activeHub.label, activeHubCount) }}
                        <button type="button" class="clearHubBtn" @click="clearHub">{{ ui.reset }}</button>
                    </template>
                    <template v-else-if="focusedSkillSummary">
                        {{ focusedSkillSummary }}
                    </template>
                    <template v-else>
                        {{ ui.hint }}
                    </template>
                </p>
                <button
                    type="button"
                    class="arrangeBtn"
                    :class="{ active: isArranged }"
                    :aria-pressed="isArranged"
                    @click="toggleArrange"
                >
                    {{ isArranged ? ui.release : ui.arrange }}
                </button>
            </div>
        </div>

        <div ref="canvasWrapRef" class="canvasWrap">
            <canvas
                ref="canvasRef"
                class="graphCanvas"
                role="img"
                :aria-label="ui.ariaLabel"
                @pointerdown="onPointerDown"
                @pointermove="onPointerMove"
                @pointerup="onPointerUp"
                @pointerleave="onPointerLeave"
            ></canvas>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
    selectedSkill: { type: String, required: true },
    language: { type: String, default: 'French' }
});

const emit = defineEmits(['select-skill']);

const langKey = computed(() => (props.language === 'English' ? 'English' : 'French'));

const texts = {
    French: {
        hubs: 'Stages & Projets',
        skills: 'Technologies',
        sizeMeaning: 'Taille = réalisations liées',
        hint: 'Survolez, cliquez ou glissez un nœud pour explorer.',
        hubSelected: (name, count) => `${name} · ${count} technologies liées`,
        skillStats: (name, stages, projects) => {
            const parts = [];
            if (stages > 0) parts.push(stages > 1 ? `${stages} expériences pro` : '1 expérience pro');
            if (projects > 0) parts.push(projects > 1 ? `${projects} projets` : '1 projet');
            return `${name} · ${parts.join(' et ')}`;
        },
        reset: 'Tout afficher',
        arrange: 'Ranger',
        release: 'Mode libre',
        ariaLabel: 'Graphe interactif pondéré reliant les compétences techniques aux stages et projets réalisés'
    },
    English: {
        hubs: 'Internships & Projects',
        skills: 'Technologies',
        sizeMeaning: 'Size = connected proofs',
        hint: 'Hover, click, or drag any node to inspect.',
        hubSelected: (name, count) => `${name} · ${count} connected skills`,
        skillStats: (name, stages, projects) => {
            const parts = [];
            if (stages > 0) parts.push(stages > 1 ? `${stages} pro roles` : '1 pro role');
            if (projects > 0) parts.push(projects > 1 ? `${projects} projects` : '1 project');
            return `${name} · ${parts.join(' & ')}`;
        },
        reset: 'Show all',
        arrange: 'Tidy up',
        release: 'Free mode',
        ariaLabel: 'Weighted interactive graph linking technical skills to internships and engineering projects'
    }
};

const ui = computed(() => texts[langKey.value]);

const stageRef = ref(null);
const canvasWrapRef = ref(null);
const canvasRef = ref(null);

const activeHubId = ref(null);
const isArranged = ref(false);

const categoryColors = {
    Langages: '#FF8C6C',
    Backend: '#FF7C77',
    Frontend: '#FF6E7B',
    Programmation: '#E85D75'
};

const skillCategoryMap = {
    Java: 'Langages',
    Golang: 'Langages',
    Python: 'Langages',
    C: 'Langages',
    SQL: 'Langages',
    Kotlin: 'Langages',
    Javascript: 'Langages',
    PHP: 'Langages',
    SpringBoot: 'Backend',
    Docker: 'Backend',
    Kubernetes: 'Backend',
    NodeJS: 'Backend',
    MongoDB: 'Backend',
    Jenkins: 'Backend',
    Laravel: 'Backend',
    TypeScript: 'Frontend',
    VueJS: 'Frontend',
    React: 'Frontend',
    Numpy: 'Programmation',
    'Design Pattern': 'Programmation',
    OOP: 'Programmation',
    MVC: 'Programmation'
};

const hubDefs = [
    {
        id: 'hub-kodemed',
        label: { French: 'KodeMed AG', English: 'KodeMed AG' },
        kind: 'stage',
        skills: ['Java', 'SpringBoot', 'SQL', 'Docker', 'Kubernetes', 'Python', 'Design Pattern', 'OOP', 'MVC']
    },
    {
        id: 'hub-mieres',
        label: { French: 'Mieres IT', English: 'Mieres IT' },
        kind: 'stage',
        skills: ['Golang', 'Java', 'SpringBoot', 'Docker', 'React', 'TypeScript', 'Javascript', 'PHP', 'SQL', 'MongoDB', 'Jenkins', 'Design Pattern', 'OOP']
    },
    {
        id: 'hub-freelance',
        label: { French: 'Freelance', English: 'Freelance' },
        kind: 'stage',
        skills: ['NodeJS', 'TypeScript']
    },
    {
        id: 'hub-ia',
        label: { French: 'IA from scratch', English: 'AI from scratch' },
        kind: 'project',
        skills: ['Python', 'Numpy']
    },
    {
        id: 'hub-polyhash',
        label: { French: 'PolyHash', English: 'PolyHash' },
        kind: 'project',
        skills: ['Python']
    },
    {
        id: 'hub-quadtree',
        label: { French: 'Quadtree', English: 'Quadtree' },
        kind: 'project',
        skills: ['Golang']
    },
    {
        id: 'hub-kvs',
        label: { French: 'Mini-KVS', English: 'Mini-KVS' },
        kind: 'project',
        skills: ['C']
    },
    {
        id: 'hub-laurelin',
        label: { French: 'Laurelin', English: 'Laurelin' },
        kind: 'project',
        skills: ['PHP', 'Laravel', 'VueJS', 'SQL', 'MVC']
    },
    {
        id: 'hub-polyride',
        label: { French: 'PolyRide', English: 'PolyRide' },
        kind: 'project',
        skills: ['NodeJS', 'React', 'MongoDB']
    },
    {
        id: 'hub-kiwi',
        label: { French: 'Kiwi Movie', English: 'Kiwi Movie' },
        kind: 'project',
        skills: ['Kotlin']
    }
];

const activeHub = computed(() => {
    if (!activeHubId.value) return null;
    const def = hubDefs.find((h) => h.id === activeHubId.value);
    if (!def) return null;
    return { id: def.id, label: def.label[langKey.value] };
});

const activeHubCount = computed(() => {
    if (!activeHubId.value) return 0;
    const def = hubDefs.find((h) => h.id === activeHubId.value);
    return def ? def.skills.length : 0;
});

const hoveredSkillName = ref(null);

const focusedSkillSummary = computed(() => {
    const targetName = hoveredSkillName.value || props.selectedSkill;
    if (!targetName) return '';
    let stages = 0;
    let projects = 0;
    for (const h of hubDefs) {
        if (h.skills.includes(targetName)) {
            if (h.kind === 'stage') stages++;
            else projects++;
        }
    }
    if (stages + projects === 0) return '';
    return ui.value.skillStats(targetName, stages, projects);
});

const clearHub = () => {
    activeHubId.value = null;
    wake();
};

// Graph state (plain mutable objects for zero-GC canvas physics)
let nodes = [];
let edges = [];
let adjacency = new Map();
let width = 846;
let height = 520;
let dpr = 1;
let rafId = null;
let isVisible = true;
let reducedMotion = false;
let hoveredNode = null;
let candidateDragNode = null;
let draggedNode = null;
let pointerDownPos = null;
let pointerMoved = false;
let resizeObserver = null;
let intersectionObserver = null;
let arrangeTargets = null;

const computeArrangedTargets = () => {
    const targets = new Map();
    const isNarrow = width < 560;
    const padX = isNarrow ? 42 : 76;
    const usableW = Math.max(180, width - padX * 2);

    const placeRow = (list, y) => {
        const count = list.length;
        list.forEach((n, i) => {
            const x = count === 1 ? width / 2 : padX + (i / (count - 1)) * usableW;
            targets.set(n.id, { x, y });
        });
    };

    const stageHubs = nodes.filter((n) => n.type === 'hub' && n.kind === 'stage');
    const projectHubs = nodes.filter((n) => n.type === 'hub' && n.kind === 'project');
    const sortedSkills = nodes
        .filter((n) => n.type === 'skill')
        .sort((a, b) => (b.proofScore || 0) - (a.proofScore || 0) || a.label.localeCompare(b.label));

    if (isNarrow) {
        // Mobile: 6 compact rows so labels never collide
        placeRow(stageHubs, 42);
        placeRow(sortedSkills.slice(0, 6), 124);
        placeRow(sortedSkills.slice(6, 12), 202);
        placeRow(sortedSkills.slice(12, 18), 280);
        placeRow(sortedSkills.slice(18), 354);
        placeRow(projectHubs.slice(0, 4), 426);
        placeRow(projectHubs.slice(4), 478);
    } else {
        // Desktop: 5 airy tiers (Pro roles -> Core skills -> Mid skills -> Specialized -> Projects)
        placeRow(stageHubs, 54);
        placeRow(sortedSkills.slice(0, 8), 162);
        placeRow(sortedSkills.slice(8, 16), 258);
        placeRow(sortedSkills.slice(16), 350);
        placeRow(projectHubs, 446);
    }

    return targets;
};

const toggleArrange = () => {
    isArranged.value = !isArranged.value;
    if (isArranged.value) {
        arrangeTargets = computeArrangedTargets();
        if (reducedMotion) {
            nodes.forEach((n) => {
                const t = arrangeTargets.get(n.id);
                if (t) {
                    n.x = t.x;
                    n.y = t.y;
                    n.vx = 0;
                    n.vy = 0;
                }
            });
            draw();
        } else {
            wake();
        }
    } else {
        arrangeTargets = null;
        // Give a gentle outward nudge so force physics settles organically
        nodes.forEach((n, idx) => {
            const a = idx * 2.39996;
            n.vx = Math.cos(a) * 1.4;
            n.vy = Math.sin(a) * 1.4;
        });
        wake();
    }
};

const buildGraph = () => {
    nodes = [];
    edges = [];
    adjacency = new Map();
    const nodeMap = new Map();

    const cx = width / 2;
    const cy = height / 2;
    const rxHub = Math.min(width * 0.25, 225);
    const ryHub = Math.min(height * 0.27, 140);

    // Deterministic ring placement for hubs (KodeMed & Mieres central-featured)
    hubDefs.forEach((hub, i) => {
        let x, y;
        if (hub.id === 'hub-kodemed') {
            x = cx - rxHub * 0.52;
            y = cy - ryHub * 0.26;
        } else if (hub.id === 'hub-mieres') {
            x = cx + rxHub * 0.48;
            y = cy - ryHub * 0.14;
        } else {
            const outerIdx = i - 2;
            const angle = (outerIdx / (hubDefs.length - 2)) * Math.PI * 2 + 0.45;
            x = cx + Math.cos(angle) * rxHub * 1.48;
            y = cy + Math.sin(angle) * ryHub * 1.32;
        }
        const n = {
            id: hub.id,
            type: 'hub',
            kind: hub.kind,
            label: hub.label[langKey.value],
            x,
            y,
            vx: 0,
            vy: 0,
            radius: hub.kind === 'stage' ? 12 : 9.5,
            color: '#FFE2AA'
        };
        nodes.push(n);
        nodeMap.set(n.id, n);
        adjacency.set(n.id, new Set());
    });

    // Place skills near the centroid of their connected hubs with deterministic angular offset
    const skillNames = Object.keys(skillCategoryMap);
    skillNames.forEach((name, idx) => {
        const linkedHubs = hubDefs.filter((h) => h.skills.includes(name));
        let sx = cx;
        let sy = cy;
        if (linkedHubs.length) {
            sx = linkedHubs.reduce((sum, h) => sum + nodeMap.get(h.id).x, 0) / linkedHubs.length;
            sy = linkedHubs.reduce((sum, h) => sum + nodeMap.get(h.id).y, 0) / linkedHubs.length;
        }
        // Degree centrality weighted by production internships (2) vs projects (1)
        const stageCount = linkedHubs.filter((h) => h.kind === 'stage').length;
        const projectCount = linkedHubs.filter((h) => h.kind === 'project').length;
        const proofScore = stageCount * 2 + projectCount;
        const skillRadius = Math.min(11.8, 4.6 + Math.sqrt(Math.max(1, proofScore)) * 2.85);
        const angle = (idx * 2.39996) % (Math.PI * 2); // golden angle spread
        const jitter = linkedHubs.length > 1 ? 38 : 66;
        const n = {
            id: name,
            type: 'skill',
            category: skillCategoryMap[name],
            label: name,
            proofScore,
            x: sx + Math.cos(angle) * jitter,
            y: sy + Math.sin(angle) * jitter,
            vx: 0,
            vy: 0,
            radius: skillRadius,
            color: categoryColors[skillCategoryMap[name]] || '#FF8C6C'
        };
        nodes.push(n);
        nodeMap.set(n.id, n);
        adjacency.set(n.id, new Set());
    });

    hubDefs.forEach((hub) => {
        const src = nodeMap.get(hub.id);
        hub.skills.forEach((skillName) => {
            const dst = nodeMap.get(skillName);
            if (!src || !dst) return;
            edges.push({ source: src, target: dst });
            adjacency.get(src.id).add(dst.id);
            adjacency.get(dst.id).add(src.id);
        });
    });

    // Pre-relax synchronously so the graph opens calm, untangled, and legible immediately
    for (let i = 0; i < 110; i++) {
        stepPhysics(0.85);
    }
    nodes.forEach((n) => {
        n.vx = 0;
        n.vy = 0;
    });
};

const stepPhysics = (alpha = 1) => {
    const cx = width / 2;
    const cy = height / 2;
    const padX = width < 520 ? 48 : 66;
    const padY = 40;
    const repulsion = width < 520 ? 1500 : 2400;
    const idealLen = width < 520 ? 78 : 108;
    const kSpring = 0.018;
    const gravity = 0.0045;

    // Pairwise repulsion
    for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            let dx = b.x - a.x;
            let dy = b.y - a.y;
            let distSq = dx * dx + dy * dy;
            if (distSq < 1) {
                dx = 0.5;
                dy = 0.5;
                distSq = 0.5;
            }
            const dist = Math.sqrt(distSq);
            const minSep = (a.type === 'hub' && b.type === 'hub') ? 130 : (a.type === 'hub' || b.type === 'hub' ? 76 : 56);
            const force = (repulsion / distSq) + (dist < minSep ? (minSep - dist) * 0.08 : 0);
            const fx = (dx / dist) * force * alpha;
            const fy = (dy / dist) * force * alpha;

            if (a !== draggedNode) {
                a.vx -= fx;
                a.vy -= fy;
            }
            if (b !== draggedNode) {
                b.vx += fx;
                b.vy += fy;
            }
        }
    }

    // Spring attraction along real edges
    for (let i = 0; i < edges.length; i++) {
        const { source: a, target: b } = edges[i];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const delta = dist - idealLen;
        const fx = (dx / dist) * delta * kSpring * alpha;
        const fy = (dy / dist) * delta * kSpring * alpha;

        if (a !== draggedNode) {
            a.vx += fx * 0.45;
            a.vy += fy * 0.45;
        }
        if (b !== draggedNode) {
            b.vx -= fx;
            b.vy -= fy;
        }
    }

    // Gentle centering + damping + boundary containment
    let energy = 0;
    for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (n === draggedNode) continue;

        const corePull = n.type === 'hub'
            ? (n.kind === 'stage' ? 1.15 : 0.72)
            : (0.78 + (n.proofScore || 1) * 0.16);
        n.vx += (cx - n.x) * gravity * corePull;
        n.vy += (cy - n.y) * gravity * (corePull * 1.15);

        n.vx *= 0.82;
        n.vy *= 0.82;

        // Clamp max step
        const speed = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
        if (speed > 14) {
            n.vx = (n.vx / speed) * 14;
            n.vy = (n.vy / speed) * 14;
        }

        n.x += n.vx;
        n.y += n.vy;

        if (n.x < padX) { n.x = padX; n.vx *= -0.3; }
        if (n.x > width - padX) { n.x = width - padX; n.vx *= -0.3; }
        if (n.y < padY) { n.y = padY; n.vy *= -0.3; }
        if (n.y > height - padY) { n.y = height - padY; n.vy *= -0.3; }

        energy += n.vx * n.vx + n.vy * n.vy;
    }

    return energy;
};

const getFocusNode = () => {
    if (hoveredNode) return hoveredNode;
    if (activeHubId.value) return nodes.find((n) => n.id === activeHubId.value) || null;
    return nodes.find((n) => n.id === props.selectedSkill) || null;
};

const draw = () => {
    const canvas = canvasRef.value;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;
    const focus = getFocusNode();
    const focusNeighbors = focus ? adjacency.get(focus.id) : null;

    const isHighlightedNode = (n) => {
        if (!focus) return true;
        return n.id === focus.id || (focusNeighbors && focusNeighbors.has(n.id));
    };

    const isHighlightedEdge = (e) => {
        if (!focus) return false;
        return e.source.id === focus.id || e.target.id === focus.id;
    };

    // Subtle concentric warm optical rings in background (echoing QuadtreeInstrument)
    ctx.strokeStyle = 'rgba(255, 226, 170, 0.045)';
    ctx.lineWidth = 1;
    [0.24, 0.42].forEach((factor) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, width * factor, height * factor * 0.92, 0, 0, Math.PI * 2);
        ctx.stroke();
    });

    // Draw organic curved edges
    for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const active = isHighlightedEdge(e);
        const mx = (e.source.x + e.target.x) / 2;
        const my = (e.source.y + e.target.y) / 2;
        const bend = 0.08;
        const cpx = mx + (cx - mx) * bend;
        const cpy = my + (cy - my) * bend;

        ctx.beginPath();
        ctx.moveTo(e.source.x, e.source.y);
        ctx.quadraticCurveTo(cpx, cpy, e.target.x, e.target.y);
        if (active) {
            ctx.strokeStyle = focus && focus.type === 'hub'
                ? 'rgba(255, 226, 170, 0.62)'
                : 'rgba(255, 160, 122, 0.72)';
            ctx.lineWidth = 1.9;
        } else {
            ctx.strokeStyle = focus
                ? 'rgba(255, 226, 170, 0.14)'
                : 'rgba(255, 226, 170, 0.22)';
            ctx.lineWidth = 1;
        }
        ctx.stroke();
    }

    // Draw nodes (non-highlighted first, highlighted on top for clean readability)
    const sorted = [...nodes].sort((a, b) => Number(isHighlightedNode(a)) - Number(isHighlightedNode(b)));

    for (let i = 0; i < sorted.length; i++) {
        const n = sorted[i];
        const highlighted = isHighlightedNode(n);
        const isPrimary = focus && n.id === focus.id;
        const isSelectedSkill = n.type === 'skill' && n.id === props.selectedSkill;

        ctx.globalAlpha = highlighted ? 1 : (n.type === 'hub' ? 0.56 : 0.44);

        if (n.type === 'hub') {
            // Warm glow behind hub
            if (highlighted) {
                const glow = ctx.createRadialGradient(n.x, n.y, n.radius * 0.4, n.x, n.y, n.radius * 2.5);
                glow.addColorStop(0, isPrimary ? 'rgba(255, 226, 170, 0.42)' : 'rgba(255, 226, 170, 0.22)');
                glow.addColorStop(1, 'rgba(255, 226, 170, 0)');
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.radius * 2.5, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.beginPath();
            ctx.arc(n.x, n.y, isPrimary ? n.radius + 2.2 : n.radius, 0, Math.PI * 2);
            ctx.fillStyle = isPrimary ? '#FFE2AA' : n.color;
            ctx.fill();

            // Hub label pill-less crisp typography with soft dark halo for legibility over edges
            ctx.save();
            ctx.shadowColor = 'rgba(22, 6, 10, 0.92)';
            ctx.shadowBlur = 7;
            ctx.font = `700 ${width < 520 ? 11.5 : 13}px Sansation, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillStyle = '#FFE2AA';
            ctx.fillText(n.label, n.x, n.y + n.radius + 6);
            ctx.restore();
        } else {
            // Skill node
            if (isSelectedSkill || isPrimary) {
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.radius + 5.5, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(255, 226, 170, 0.78)';
                ctx.lineWidth = 1.6;
                ctx.stroke();
            }

            ctx.beginPath();
            ctx.arc(n.x, n.y, isPrimary || isSelectedSkill ? n.radius + 2 : n.radius, 0, Math.PI * 2);
            ctx.fillStyle = n.color;
            ctx.fill();

            ctx.save();
            ctx.shadowColor = 'rgba(22, 6, 10, 0.92)';
            ctx.shadowBlur = 6;
            ctx.font = `${isSelectedSkill || isPrimary ? '700' : '400'} ${width < 520 ? 10.5 : 12}px Sansation, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillStyle = isSelectedSkill || isPrimary ? '#FFFFFF' : 'rgba(255, 240, 224, 0.92)';
            ctx.fillText(n.label, n.x, n.y + n.radius + 5);
            ctx.restore();
        }
    }

    ctx.restore();
};

const tick = () => {
    rafId = null;
    if (!isVisible) return;

    let energy = 0;
    if (isArranged.value && arrangeTargets) {
        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            const t = arrangeTargets.get(n.id);
            if (!t) continue;
            const dx = t.x - n.x;
            const dy = t.y - n.y;
            n.x += dx * 0.16;
            n.y += dy * 0.16;
            n.vx = 0;
            n.vy = 0;
            energy += dx * dx + dy * dy;
        }
        if (energy <= 0.15) {
            nodes.forEach((n) => {
                const t = arrangeTargets.get(n.id);
                if (t) {
                    n.x = t.x;
                    n.y = t.y;
                }
            });
            energy = 0;
        }
    } else {
        energy = reducedMotion ? 0 : stepPhysics(1);
    }

    draw();

    if (!reducedMotion && (draggedNode || energy > 0.04)) {
        rafId = requestAnimationFrame(tick);
    }
};

const wake = () => {
    if (!isVisible) return;
    if (reducedMotion) {
        draw();
        return;
    }
    if (!rafId) {
        rafId = requestAnimationFrame(tick);
    }
};

const getCanvasCoords = (e) => {
    const rect = canvasRef.value.getBoundingClientRect();
    return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
};

const findNodeAt = (x, y) => {
    const hitPad = 12;
    for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i];
        const dx = x - n.x;
        const dy = y - n.y;
        const r = n.radius + hitPad;
        if (dx * dx + dy * dy <= r * r) return n;
    }
    return null;
};

const onPointerDown = (e) => {
    const { x, y } = getCanvasCoords(e);
    const hit = findNodeAt(x, y);
    pointerDownPos = { x, y };
    pointerMoved = false;
    candidateDragNode = hit && e.pointerType === 'mouse' ? hit : null;
};

const onPointerMove = (e) => {
    const { x, y } = getCanvasCoords(e);

    if (pointerDownPos && !pointerMoved) {
        const dx = x - pointerDownPos.x;
        const dy = y - pointerDownPos.y;
        if (dx * dx + dy * dy > 25) {
            pointerMoved = true;
            if (candidateDragNode) {
                if (isArranged.value) {
                    isArranged.value = false;
                    arrangeTargets = null;
                }
                draggedNode = candidateDragNode;
                canvasRef.value?.setPointerCapture?.(e.pointerId);
            }
        }
    }

    if (draggedNode) {
        draggedNode.x = Math.max(40, Math.min(width - 40, x));
        draggedNode.y = Math.max(30, Math.min(height - 30, y));
        draggedNode.vx = 0;
        draggedNode.vy = 0;
        wake();
        return;
    }

    const hit = findNodeAt(x, y);
    if (hit !== hoveredNode) {
        hoveredNode = hit;
        hoveredSkillName.value = hit && hit.type === 'skill' ? hit.id : null;
        if (canvasRef.value) {
            canvasRef.value.style.cursor = hit ? 'pointer' : 'default';
        }
        draw();
    }
};

const onPointerUp = (e) => {
    const { x, y } = getCanvasCoords(e);
    const wasDragged = draggedNode;
    draggedNode = null;
    candidateDragNode = null;

    if (wasDragged) {
        canvasRef.value?.releasePointerCapture?.(e.pointerId);
    }

    if (!pointerMoved) {
        const hit = findNodeAt(x, y);
        if (hit) {
            if (hit.type === 'skill') {
                activeHubId.value = null;
                emit('select-skill', hit.id);
            } else {
                activeHubId.value = activeHubId.value === hit.id ? null : hit.id;
            }
            draw();
        } else if (activeHubId.value) {
            activeHubId.value = null;
            draw();
        }
    }

    pointerDownPos = null;
    if (wasDragged) wake();
};

const onPointerLeave = () => {
    if (!draggedNode && hoveredNode) {
        hoveredNode = null;
        hoveredSkillName.value = null;
        if (canvasRef.value) canvasRef.value.style.cursor = 'default';
        draw();
    }
};

const resizeCanvas = () => {
    const wrap = canvasWrapRef.value;
    const canvas = canvasRef.value;
    if (!wrap || !canvas) return;

    const nextW = Math.max(300, Math.floor(wrap.clientWidth));
    const nextH = nextW < 560 ? 520 : 510;
    const sizeChanged = Math.abs(nextW - width) > 20 || nextH !== height;

    width = nextW;
    height = nextH;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    if (!nodes.length || sizeChanged) {
        buildGraph();
        if (isArranged.value) {
            arrangeTargets = computeArrangedTargets();
            nodes.forEach((n) => {
                const t = arrangeTargets.get(n.id);
                if (t) {
                    n.x = t.x;
                    n.y = t.y;
                }
            });
        }
    }
    draw();
};

watch(() => props.selectedSkill, () => {
    draw();
});

watch(langKey, () => {
    nodes.forEach((n) => {
        if (n.type === 'hub') {
            const def = hubDefs.find((h) => h.id === n.id);
            if (def) n.label = def.label[langKey.value];
        }
    });
    draw();
});

onMounted(() => {
    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    resizeCanvas();

    if (typeof ResizeObserver !== 'undefined' && canvasWrapRef.value) {
        resizeObserver = new ResizeObserver(resizeCanvas);
        resizeObserver.observe(canvasWrapRef.value);
    }
    if (typeof IntersectionObserver !== 'undefined' && stageRef.value) {
        intersectionObserver = new IntersectionObserver(
            (entries) => {
                isVisible = Boolean(entries[0]?.isIntersecting);
                if (isVisible) draw();
                else if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            },
            { threshold: 0.05 }
        );
        intersectionObserver.observe(stageRef.value);
    }
});

onBeforeUnmount(() => {
    if (rafId) cancelAnimationFrame(rafId);
    if (resizeObserver) resizeObserver.disconnect();
    if (intersectionObserver) intersectionObserver.disconnect();
});
</script>

<style scoped>
.graphStage {
    position: relative;
    z-index: 1;
    width: 100%;
    border-radius: 26px;
    overflow: hidden;
    background: radial-gradient(
        circle at 30% 24%,
        rgba(84, 24, 34, 0.72) 0%,
        rgba(34, 9, 14, 0.88) 58%,
        rgba(22, 6, 10, 0.94) 100%
    );
    box-shadow: 0 22px 44px rgba(24, 5, 9, 0.36);
    box-sizing: border-box;
}

.graphBar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px 18px;
    padding: 16px 22px 6px 22px;
}

.graphLegend {
    display: inline-flex;
    align-items: center;
    gap: 16px;
}

.legendItem {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-xs);
    font-weight: 700;
    color: rgba(255, 240, 224, 0.88);
}

.legendDot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    flex-shrink: 0;
}

.legendDot--hub {
    background: #FFE2AA;
    box-shadow: 0 0 10px rgba(255, 226, 170, 0.55);
}

.legendDot--skill {
    background: #FF8C6C;
}

.legendItem--muted {
    font-weight: 400;
    color: rgba(255, 240, 224, 0.72);
}

.legendScale {
    display: inline-flex;
    align-items: center;
    gap: 4px;
}

.scaleDot {
    border-radius: 50%;
    background: #FF8C6C;
    opacity: 0.85;
}

.scaleDot--sm {
    width: 6px;
    height: 6px;
}

.scaleDot--lg {
    width: 11px;
    height: 11px;
}

.graphRight {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 14px;
}

.graphHint {
    margin: 0;
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-xs);
    color: rgba(255, 226, 170, 0.8);
}

.arrangeBtn {
    appearance: none;
    border: none;
    background: rgba(255, 226, 170, 0.16);
    color: #FFE2AA;
    font-family: "Sansation", sans-serif;
    font-size: var(--text-xs);
    font-weight: 700;
    padding: 6px 14px;
    border-radius: 999px;
    cursor: pointer;
    transition:
        background-color 140ms ease,
        color 140ms ease,
        transform 140ms cubic-bezier(0.22, 1, 0.36, 1);
}

.arrangeBtn:hover {
    background: #FFE2AA;
    color: #3D1118;
    transform: translateY(-1px);
}

.arrangeBtn.active {
    background: #FFE2AA;
    color: #3D1118;
}

.arrangeBtn:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 2px;
}

.clearHubBtn {
    appearance: none;
    border: none;
    background: rgba(255, 226, 170, 0.16);
    color: #FFE2AA;
    font-family: "Sansation", sans-serif;
    font-size: 12px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 999px;
    cursor: pointer;
    transition: background-color 140ms ease, color 140ms ease;
}

.clearHubBtn:hover {
    background: #FFE2AA;
    color: #3D1118;
}

.clearHubBtn:focus-visible {
    outline: 2px solid #FFE2AA;
    outline-offset: 2px;
}

.canvasWrap {
    width: 100%;
    position: relative;
}

.graphCanvas {
    display: block;
    width: 100%;
    touch-action: pan-y;
    user-select: none;
}

@media screen and (max-width: 700px) {
    .graphStage {
        border-radius: 22px;
    }

    .graphBar {
        padding: 14px 16px 4px 16px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .clearHubBtn,
    .arrangeBtn {
        transition: none;
    }

    .arrangeBtn:hover {
        transform: none;
    }
}
</style>
