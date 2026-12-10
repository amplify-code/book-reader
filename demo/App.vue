<script setup>
import { computed, ref } from 'vue';
import { BookReader } from '@amplify-code/book-reader';
import { book, pageImageUrl } from './sampleBook.js';

const reader = ref(null);
const page = ref(1);
const spread = ref(1);
const zoomed = ref(false);
const grayscale = ref(false);
const overlayColour = ref('#ffffff00');
const maxZoom = ref(32);
const maxZooms = [4, 32, 200, Infinity];
const log = ref([]);

const overlays = [
    { label: 'None', value: '#ffffff00' },
    { label: 'Yellow', value: '#fde04740' },
    { label: 'Blue', value: '#93c5fd40' },
    { label: 'Pink', value: '#f9a8d440' },
];

// "12 – 13" when a spread is showing, otherwise just the page.
const pageLabel = computed(() =>
    spread.value === 2 && page.value > 1 && page.value <= book.page_count
        ? `${page.value - 1} – ${page.value}`
        : page.value > book.page_count ? `${book.page_count}` : `${page.value}`
);

const record = (name, payload) => {
    const detail = typeof payload === 'object' ? JSON.stringify(payload) : payload;
    log.value = [`${name}: ${detail}`, ...log.value].slice(0, 12);
};

const onPageInput = (e) => {
    const p = Number(e.target.value);
    if (p >= 1 && p <= book.page_count) {
        page.value = p;
    }
};
</script>

<template>
    <div class="h-screen flex flex-col text-stone-100">
        <header class="flex flex-wrap items-center gap-3 px-4 py-2 bg-stone-900 text-sm">
            <strong class="mr-2">book-reader demo</strong>

            <button class="btn" @click="reader.prev()">‹ Prev</button>
            <span class="tabular-nums">Page {{ pageLabel }} / {{ book.page_count }}</span>
            <button class="btn" @click="reader.next()">Next ›</button>

            <label class="flex items-center gap-1">
                Go to
                <input
                    type="number"
                    min="1"
                    :max="book.page_count"
                    class="w-16 rounded bg-stone-700 px-2 py-1"
                    @change="onPageInput"
                >
            </label>

            <button class="btn" @click="reader.toggleZoom()">{{ zoomed ? 'Zoom out' : 'Zoom in' }}</button>

            <label class="flex items-center gap-1">
                Overlay
                <select v-model="overlayColour" class="rounded bg-stone-700 px-2 py-1">
                    <option v-for="o in overlays" :key="o.value" :value="o.value">{{ o.label }}</option>
                </select>
            </label>

            <label class="flex items-center gap-1">
                Max zoom
                <select v-model="maxZoom" class="rounded bg-stone-700 px-2 py-1">
                    <option v-for="z in maxZooms" :key="z" :value="z">{{ z === Infinity ? '∞' : z + '×' }}</option>
                </select>
            </label>

            <label class="flex items-center gap-1">
                <input v-model="grayscale" type="checkbox"> Grayscale
            </label>
        </header>

        <!-- The reading surface needs a sized container. Side padding leaves
             room for the reader's prev/next chevrons on wide screens. -->
        <main class="flex-1 min-h-0 p-6 px-24 [@media(hover:none)]:px-2">
            <BookReader
                ref="reader"
                v-model:page="page"
                :book="book"
                :page-image-url="pageImageUrl"
                :overlay-colour="overlayColour"
                :grayscale="grayscale"
                :max-zoom="maxZoom"
                @page-change="(p) => record('page-change', p)"
                @page-view="(p) => record('page-view', p)"
                @link-click="(l) => record('link-click', { type: l.type, destination: l.destination })"
                @zoom-change="(z) => { zoomed = z; record('zoom-change', z); }"
                @spread-change="(n) => { spread = n; record('spread-change', n); }"
            />
        </main>

        <footer class="h-24 shrink-0 overflow-auto bg-stone-900/60 px-4 py-2 font-mono text-xs">
            <div class="mb-1 font-sans font-semibold text-stone-400">Events (newest first)</div>
            <div v-for="(entry, i) in log" :key="log.length - i + entry" class="text-stone-300">{{ entry }}</div>
        </footer>
    </div>
</template>

<style scoped>
@reference "./style.css";

.btn {
    @apply rounded bg-stone-700 px-3 py-1 hover:bg-stone-600;
}
</style>
