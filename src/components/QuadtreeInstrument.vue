<template>
    <div
        ref="frameRef"
        class="opticalLens"
        role="img"
        :aria-label="ariaLabel"
        @pointerenter="onPointerEnter"
        @pointermove="onPointerMove"
        @pointerleave="onPointerLeave"
        @pointerdown="onPointerDown"
    >
        <canvas ref="canvasRef" class="quadCanvas"></canvas>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
    language: {
        type: String,
        default: 'French'
    }
});

const ariaLabel = computed(() =>
    props.language === 'English'
        ? 'Interactive 2D Quadtree spatial partitioning and elastic collision optical lens'
        : 'Lentille optique interactive de partitionnement spatial Quadtree et de collisions élastiques 2D'
);

const frameRef = ref(null);
const canvasRef = ref(null);

const PALETTE = ['#FFE2AA', '#FF8C6C', '#FF7C77', '#FF6E7B'];
const BODY_COUNT = 26;
const MAX_CAPACITY = 3;
const MAX_DEPTH = 5;
const RESTITUTION = 0.88;
const DAMPING = 0.986;
const SLEEP_SPEED_SQ = 0.04;
const WAVE_DURATION_MS = 560;

let ctx = null;
let size = 320;
let dpr = 1;
let rafId = null;
let resizeObserver = null;
let intersectionObserver = null;
let motionQuery = null;
let reducedMotion = false;
let isVisible = true;
let bodies = [];
let waves = [];
let lastFrameTime = 0;

const pointer = {
    active: false,
    x: 0,
    y: 0
};

class QuadNode {
    constructor(x, y, w, h, depth = 0) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.depth = depth;
        this.points = [];
        this.children = null;
    }

    contains(p) {
        return p.x >= this.x && p.x < this.x + this.w && p.y >= this.y && p.y < this.y + this.h;
    }

    intersectsRect(rx, ry, rw, rh) {
        return !(rx > this.x + this.w || rx + rw < this.x || ry > this.y + this.h || ry + rh < this.y);
    }

    subdivide() {
        const hw = this.w * 0.5;
        const hh = this.h * 0.5;
        const nextDepth = this.depth + 1;
        this.children = [
            new QuadNode(this.x, this.y, hw, hh, nextDepth),
            new QuadNode(this.x + hw, this.y, hw, hh, nextDepth),
            new QuadNode(this.x, this.y + hh, hw, hh, nextDepth),
            new QuadNode(this.x + hw, this.y + hh, hw, hh, nextDepth)
        ];
        const existing = this.points;
        this.points = [];
        for (let i = 0; i < existing.length; i++) {
            this.insertIntoChildren(existing[i]);
        }
    }

    insertIntoChildren(p) {
        for (let i = 0; i < this.children.length; i++) {
            if (this.children[i].contains(p)) {
                this.children[i].insert(p);
                return true;
            }
        }
        return false;
    }

    insert(p) {
        if (!this.contains(p)) return false;
        if (!this.children) {
            if (this.points.length < MAX_CAPACITY || this.depth >= MAX_DEPTH) {
                this.points.push(p);
                return true;
            }
            this.subdivide();
        }
        return this.insertIntoChildren(p);
    }

    queryRange(rx, ry, rw, rh, found) {
        if (!this.intersectsRect(rx, ry, rw, rh)) return found;
        if (this.children) {
            for (let i = 0; i < this.children.length; i++) {
                this.children[i].queryRange(rx, ry, rw, rh, found);
            }
        } else {
            for (let i = 0; i < this.points.length; i++) {
                const p = this.points[i];
                if (p.x >= rx && p.x <= rx + rw && p.y >= ry && p.y <= ry + rh) {
                    found.push(p);
                }
            }
        }
        return found;
    }

    collectLeaves(out) {
        if (this.children) {
            for (let i = 0; i < this.children.length; i++) {
                this.children[i].collectLeaves(out);
            }
        } else {
            out.push(this);
        }
    }
}

const createSeededRandom = (seed) => {
    let state = seed >>> 0;
    return () => {
        state = (1664525 * state + 1013904223) >>> 0;
        return state / 4294967296;
    };
};

const initBodies = (diameter) => {
    const rand = createSeededRandom(20270430);
    const scale = diameter / 320;
    const cx = diameter * 0.5;
    const cy = diameter * 0.5;
    const result = [];

    for (let i = 0; i < BODY_COUNT; i++) {
        const radius = (4.2 + rand() * 5.4) * scale;
        const primaryCluster = i < 15;
        const ax = primaryCluster ? diameter * 0.36 : diameter * 0.66;
        const ay = primaryCluster ? diameter * 0.39 : diameter * 0.63;
        const angle = rand() * Math.PI * 2;
        const dist = (0.05 + rand() * 0.24) * diameter;

        let x = ax + Math.cos(angle) * dist;
        let y = ay + Math.sin(angle) * dist;

        const maxR = cx - radius - 5 * scale;
        const dx = x - cx;
        const dy = y - cy;
        const d = Math.hypot(dx, dy);
        if (d > maxR) {
            x = cx + (dx / d) * maxR;
            y = cy + (dy / d) * maxR;
        }

        const speed = (0.75 + rand() * 1.4) * scale;
        const vAngle = rand() * Math.PI * 2;
        result.push({
            id: i,
            x,
            y,
            vx: Math.cos(vAngle) * speed,
            vy: Math.sin(vAngle) * speed,
            r: radius,
            m: radius * radius,
            color: PALETTE[i % PALETTE.length],
            isProbe: false
        });
    }

    return result;
};

const rescaleBodies = (oldSize, newSize) => {
    if (!oldSize || oldSize === newSize || bodies.length === 0) return;
    const ratio = newSize / oldSize;
    for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        b.x *= ratio;
        b.y *= ratio;
        b.vx *= ratio;
        b.vy *= ratio;
        b.r *= ratio;
        b.m = b.r * b.r;
    }
    for (let i = 0; i < waves.length; i++) {
        waves[i].x *= ratio;
        waves[i].y *= ratio;
    }
};

const buildQuadtree = () => {
    const root = new QuadNode(0, 0, size, size, 0);
    for (let i = 0; i < bodies.length; i++) {
        root.insert(bodies[i]);
    }
    if (pointer.active) {
        const offset = Math.max(5, size * 0.024);
        const probes = [
            { x: pointer.x - offset, y: pointer.y - offset, isProbe: true },
            { x: pointer.x + offset, y: pointer.y - offset, isProbe: true },
            { x: pointer.x - offset, y: pointer.y + offset, isProbe: true },
            { x: pointer.x + offset, y: pointer.y + offset, isProbe: true }
        ];
        for (let i = 0; i < probes.length; i++) {
            root.insert(probes[i]);
        }
    }
    return root;
};

const stepPhysics = (dtScale) => {
    const scale = size / 320;
    const cx = size * 0.5;
    const cy = size * 0.5;

    const focusA = { x: size * 0.37, y: size * 0.4, k: 0.00046 };
    const focusB = { x: size * 0.66, y: size * 0.64, k: 0.00042 };

    for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const focus = i < 15 ? focusA : focusB;

        b.vx += (focus.x - b.x) * focus.k * dtScale;
        b.vy += (focus.y - b.y) * focus.k * dtScale;

        if (pointer.active) {
            const pdx = b.x - pointer.x;
            const pdy = b.y - pointer.y;
            const pDistSq = pdx * pdx + pdy * pdy;
            const influenceR = 76 * scale;
            if (pDistSq > 1 && pDistSq < influenceR * influenceR) {
                const pDist = Math.sqrt(pDistSq);
                const push = (1 - pDist / influenceR) * 0.3 * scale * dtScale;
                b.vx += (pdx / pDist) * push;
                b.vy += (pdy / pDist) * push;
            }
        }

        const dampingStep = Math.pow(DAMPING, dtScale);
        b.vx *= dampingStep;
        b.vy *= dampingStep;

        b.x += b.vx * dtScale;
        b.y += b.vy * dtScale;

        const maxR = cx - b.r - 5 * scale;
        const dx = b.x - cx;
        const dy = b.y - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > maxR && dist > 0.0001) {
            const nx = dx / dist;
            const ny = dy / dist;
            b.x = cx + nx * maxR;
            b.y = cy + ny * maxR;
            const vn = b.vx * nx + b.vy * ny;
            if (vn > 0) {
                b.vx -= (1 + RESTITUTION) * vn * nx;
                b.vy -= (1 + RESTITUTION) * vn * ny;
            }
        }
    }

    const tree = buildQuadtree();
    const queryPad = 26 * scale;
    const candidates = [];

    for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i];
        candidates.length = 0;
        tree.queryRange(a.x - queryPad, a.y - queryPad, queryPad * 2, queryPad * 2, candidates);

        for (let j = 0; j < candidates.length; j++) {
            const b = candidates[j];
            if (b.isProbe || b.id <= a.id) continue;

            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const minDist = a.r + b.r;
            const distSq = dx * dx + dy * dy;

            if (distSq < minDist * minDist && distSq > 0.0001) {
                const dist = Math.sqrt(distSq);
                const nx = dx / dist;
                const ny = dy / dist;
                const overlap = minDist - dist;
                const invMassA = 1 / a.m;
                const invMassB = 1 / b.m;
                const invMassSum = invMassA + invMassB;

                a.x -= nx * overlap * (invMassA / invMassSum);
                a.y -= ny * overlap * (invMassA / invMassSum);
                b.x += nx * overlap * (invMassB / invMassSum);
                b.y += ny * overlap * (invMassB / invMassSum);

                const rvx = b.vx - a.vx;
                const rvy = b.vy - a.vy;
                const velAlongNormal = rvx * nx + rvy * ny;
                if (velAlongNormal < 0) {
                    const impulse = (-(1 + RESTITUTION) * velAlongNormal) / invMassSum;
                    a.vx -= impulse * invMassA * nx;
                    a.vy -= impulse * invMassA * ny;
                    b.vx += impulse * invMassB * nx;
                    b.vy += impulse * invMassB * ny;
                }
            }
        }
    }

    return tree;
};

const drawRoundedCell = (x, y, w, h, radius) => {
    const r = Math.min(radius, w * 0.45, h * 0.45);
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(x, y, w, h, Math.max(0, r));
    } else {
        ctx.rect(x, y, w, h);
    }
};

const render = (tree, now) => {
    if (!ctx) return;
    const scale = size / 320;
    const cx = size * 0.5;
    const cy = size * 0.5;

    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, cx - 1, 0, Math.PI * 2);
    ctx.clip();

    // Quadtree cells
    const leaves = [];
    tree.collectLeaves(leaves);
    for (let i = 0; i < leaves.length; i++) {
        const node = leaves[i];
        const pad = 1.6 * scale;
        const nw = node.w - pad * 2;
        const nh = node.h - pad * 2;
        if (nw <= 2 || nh <= 2) continue;

        const cornerR = Math.max(2.5, (10 - node.depth * 1.5) * scale);
        drawRoundedCell(node.x + pad, node.y + pad, nw, nh, cornerR);

        if (node.depth >= 4) {
            ctx.fillStyle = 'rgba(255, 140, 108, 0.11)';
            ctx.fill();
        } else if (node.depth === 3) {
            ctx.fillStyle = 'rgba(255, 226, 170, 0.04)';
            ctx.fill();
        }

        const alpha = 0.09 + node.depth * 0.08;
        ctx.strokeStyle = `rgba(255, 226, 170, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // Coupling links queried via Quadtree
    const linkRange = 48 * scale;
    const linkRangeSq = linkRange * linkRange;
    const neighbors = [];
    ctx.lineWidth = 1.1;

    for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i];
        neighbors.length = 0;
        tree.queryRange(a.x - linkRange, a.y - linkRange, linkRange * 2, linkRange * 2, neighbors);

        for (let j = 0; j < neighbors.length; j++) {
            const b = neighbors[j];
            if (b.isProbe || b.id <= a.id) continue;
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < linkRangeSq) {
                const strength = 1 - Math.sqrt(dSq) / linkRange;
                ctx.strokeStyle = `rgba(255, 226, 170, ${(strength * 0.52).toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
            }
        }
    }

    // Click shockwaves
    for (let i = waves.length - 1; i >= 0; i--) {
        const wave = waves[i];
        const progress = (now - wave.start) / WAVE_DURATION_MS;
        if (progress >= 1) {
            waves.splice(i, 1);
            continue;
        }
        const eased = 1 - Math.pow(1 - progress, 3);
        const radius = (8 + eased * 120) * scale;
        const alpha = (1 - progress) * 0.88;
        ctx.strokeStyle =
            progress < 0.45
                ? `rgba(255, 226, 170, ${alpha.toFixed(3)})`
                : `rgba(255, 140, 108, ${alpha.toFixed(3)})`;
        ctx.lineWidth = (2.2 - progress * 1.2) * scale;
        ctx.beginPath();
        ctx.arc(wave.x, wave.y, radius, 0, Math.PI * 2);
        ctx.stroke();
    }

    // Bodies
    for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const halo = ctx.createRadialGradient(b.x, b.y, b.r * 0.35, b.x, b.y, b.r * 2.2);
        halo.addColorStop(0, 'rgba(255, 226, 170, 0.28)');
        halo.addColorStop(1, 'rgba(255, 140, 108, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
};

const totalSpeedSq = () => {
    let sum = 0;
    for (let i = 0; i < bodies.length; i++) {
        sum += bodies[i].vx * bodies[i].vx + bodies[i].vy * bodies[i].vy;
    }
    return sum;
};

const stopLoop = () => {
    if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
    }
};

const tick = (now) => {
    if (!isVisible) {
        rafId = null;
        return;
    }
    const elapsed = lastFrameTime ? Math.min(34, now - lastFrameTime) : 16.67;
    lastFrameTime = now;
    const dtScale = elapsed / 16.67;

    const tree = stepPhysics(dtScale);
    render(tree, now);

    const shouldSleep = !pointer.active && waves.length === 0 && totalSpeedSq() < SLEEP_SPEED_SQ;
    if (shouldSleep) {
        rafId = null;
        lastFrameTime = 0;
    } else {
        rafId = requestAnimationFrame(tick);
    }
};

const wakeLoop = () => {
    if (rafId === null && isVisible) {
        lastFrameTime = 0;
        rafId = requestAnimationFrame(tick);
    }
};

const getLocalPoint = (event) => {
    const rect = frameRef.value.getBoundingClientRect();
    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };
};

const onPointerEnter = (event) => {
    if (reducedMotion) return;
    const pt = getLocalPoint(event);
    pointer.active = true;
    pointer.x = pt.x;
    pointer.y = pt.y;
    wakeLoop();
};

const onPointerMove = (event) => {
    if (reducedMotion) return;
    const pt = getLocalPoint(event);
    pointer.active = true;
    pointer.x = pt.x;
    pointer.y = pt.y;
    wakeLoop();
};

const onPointerLeave = () => {
    pointer.active = false;
    if (!reducedMotion) wakeLoop();
};

const onPointerDown = (event) => {
    const pt = getLocalPoint(event);
    const scale = size / 320;
    const blastR = 140 * scale;

    for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const dx = b.x - pt.x;
        const dy = b.y - pt.y;
        const dist = Math.hypot(dx, dy);
        if (dist < blastR) {
            const safeDist = Math.max(dist, 4);
            const falloff = 1 - dist / blastR;
            const impulse = (3.4 + falloff * 5.2) * scale;
            b.vx += (dx / safeDist) * impulse;
            b.vy += (dy / safeDist) * impulse;
        }
    }

    waves.push({ x: pt.x, y: pt.y, start: performance.now() });

    if (reducedMotion) {
        let tree = null;
        for (let s = 0; s < 12; s++) tree = stepPhysics(1);
        waves.length = 0;
        render(tree, performance.now());
    } else {
        wakeLoop();
    }
};

const syncCanvasSize = () => {
    const frame = frameRef.value;
    const canvas = canvasRef.value;
    if (!frame || !canvas) return;

    const measured = Math.round(frame.getBoundingClientRect().width);
    if (!measured) return;

    const prevSize = size;
    size = measured;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;

    ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (bodies.length === 0) {
        bodies = initBodies(size);
        let initialTree = null;
        const warmupSteps = reducedMotion ? 45 : 22;
        for (let i = 0; i < warmupSteps; i++) {
            initialTree = stepPhysics(1);
        }
        render(initialTree, performance.now());
    } else {
        rescaleBodies(prevSize, size);
        render(buildQuadtree(), performance.now());
    }
};

const onMotionChange = (e) => {
    reducedMotion = e.matches;
    if (reducedMotion) {
        stopLoop();
        render(buildQuadtree(), performance.now());
    } else {
        wakeLoop();
    }
};

onMounted(() => {
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion = motionQuery.matches;
    motionQuery.addEventListener('change', onMotionChange);

    syncCanvasSize();

    resizeObserver = new ResizeObserver(() => {
        syncCanvasSize();
    });
    if (frameRef.value) {
        resizeObserver.observe(frameRef.value);
    }

    intersectionObserver = new IntersectionObserver(
        (entries) => {
            const entry = entries[0];
            isVisible = Boolean(entry && entry.isIntersecting);
            if (!isVisible) {
                stopLoop();
            } else if (!reducedMotion && (pointer.active || waves.length > 0 || totalSpeedSq() >= SLEEP_SPEED_SQ)) {
                wakeLoop();
            }
        },
        { threshold: 0.05 }
    );
    if (frameRef.value) {
        intersectionObserver.observe(frameRef.value);
    }

    if (!reducedMotion) {
        wakeLoop();
    }
});

onBeforeUnmount(() => {
    stopLoop();
    if (resizeObserver) resizeObserver.disconnect();
    if (intersectionObserver) intersectionObserver.disconnect();
    if (motionQuery) motionQuery.removeEventListener('change', onMotionChange);
});
</script>

<style scoped>
.opticalLens {
    position: relative;
    width: clamp(236px, 23vw, 338px);
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    overflow: hidden;
    cursor: crosshair;
    touch-action: pan-y;
    background: radial-gradient(
        circle at 30% 28%,
        rgba(255, 140, 108, 0.22) 0%,
        rgba(56, 15, 22, 0.48) 56%,
        rgba(26, 7, 11, 0.68) 100%
    );
    backdrop-filter: blur(5px);
    -webkit-backdrop-filter: blur(5px);
    box-shadow:
        inset 0 1px 22px rgba(255, 226, 170, 0.24),
        inset 0 0 0 1px rgba(255, 226, 170, 0.34),
        0 28px 64px rgba(18, 4, 7, 0.52);
    transition:
        transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
        box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.opticalLens:hover {
    transform: scale(1.025);
    box-shadow:
        inset 0 1px 26px rgba(255, 226, 170, 0.32),
        inset 0 0 0 1px rgba(255, 226, 170, 0.56),
        0 34px 72px rgba(18, 4, 7, 0.6);
}

.quadCanvas {
    display: block;
    width: 100%;
    height: 100%;
}

@media screen and (max-width: 900px) {
    .opticalLens {
        width: min(64vw, 240px);
    }
}

@media (prefers-reduced-motion: reduce) {
    .opticalLens {
        transition: none;
    }

    .opticalLens:hover {
        transform: none;
    }
}
</style>
