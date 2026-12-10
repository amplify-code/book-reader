/**
 * A generated sample book so the demo needs no image assets.
 *
 * Each page is an SVG drawn in a 1768 × 2500 viewBox: the reader interprets
 * link rects against a 2500px-tall page, so hotspot rects can use the same
 * coordinates as the drawing.
 */

const PAGE_HEIGHT = 2500;
const PAGE_RATIO = 0.7071;
const PAGE_WIDTH = Math.round(PAGE_HEIGHT * PAGE_RATIO);
const PAGE_COUNT = 24;

const chapters = [
    { title: 'The Harbour', page: 4 },
    { title: 'Low Tide', page: 9 },
    { title: 'The Lighthouse', page: 14 },
    { title: 'Northern Lights', page: 19 },
];

const hues = [12, 38, 160, 200, 260, 320];

const escape = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const text = (x, y, size, content, attrs = '') =>
    `<text x="${x}" y="${y}" font-size="${size}" font-family="Georgia, serif" ${attrs}>${escape(content)}</text>`;

/** A visible "button" in the artwork plus the matching hotspot link. */
const linkBox = (x, y, w, h, label, link) => ({
    svg: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="#fff" fill-opacity="0.6" stroke="#1e3a8a" stroke-width="6"/>`
        + text(x + 50, y + h / 2 + 28, 80, label, 'fill="#1e3a8a"'),
    link: { ...link, rect: [x, y, x + w, y + h] },
});

const chapterFor = (p) => [...chapters].reverse().find((c) => p >= c.page);

function drawPage(p) {
    const hue = hues[p % hues.length];
    const parts = [];
    const links = [];

    parts.push(`<rect width="100%" height="100%" fill="hsl(${hue} 45% 92%)"/>`);

    if (p === 1) {
        parts.push(`<rect width="100%" height="100%" fill="hsl(220 50% 25%)"/>`);
        parts.push(`<circle cx="${PAGE_WIDTH / 2}" cy="1000" r="420" fill="hsl(40 90% 65%)"/>`);
        parts.push(text(PAGE_WIDTH / 2, 1750, 190, 'A Sample Book', 'text-anchor="middle" fill="#fff"'));
        parts.push(text(PAGE_WIDTH / 2, 1930, 90, 'book-reader demo', 'text-anchor="middle" fill="#cbd5e1"'));
    } else if (p === 2) {
        parts.push(text(160, 400, 160, 'Contents'));
        chapters.forEach((c, i) => {
            const box = linkBox(160, 620 + i * 300, PAGE_WIDTH - 320, 200, `${c.title}  ·  p. ${c.page}`, {
                type: 'GoTo',
                destination: c.page - 1, // GoTo destinations are 0-indexed
            });
            parts.push(box.svg);
            links.push(box.link);
        });
        parts.push(text(160, 2050, 70, 'Tap a chapter to jump to it.', 'fill="#555"'));
    } else if (p === 3) {
        parts.push(text(160, 400, 140, 'About this demo'));
        [
            'Pages are generated SVGs.',
            'Blue boxes are link hotspots:',
            'GoTo links turn the page,',
            'URI links open a new tab.',
            'Scroll or pinch to zoom deep.',
            'Swipe or use the arrows to turn.',
        ].forEach((line, i) => parts.push(text(160, 640 + i * 140, 80, line)));
        // A trail of ever-smaller text around one point, for trying deep zoom.
        // On a page drawn ~800px tall, 1 unit ≈ 0.32px at 1×, so each tier is
        // sized to read at ~10–15px at the zoom level it names.
        const cx = 1200;
        const cy = 1580;
        const mid = 'text-anchor="middle"';
        parts.push(text(cx, cy - 60, 44, 'Zoom into the dot', `${mid} fill="#555"`));
        parts.push(`<circle cx="${cx}" cy="${cy}" r="24" fill="hsl(${hue} 30% 75%)"/>`);
        parts.push(text(cx, cy - 6, 5, '8× · keep going, into the dot', mid));
        parts.push(`<circle cx="${cx}" cy="${cy}" r="3" fill="hsl(${hue} 30% 60%)"/>`);
        parts.push(text(cx, cy - 0.9, 1.2, '32× · the default max. Pick ∞ to go deeper', mid));
        parts.push(`<circle cx="${cx}" cy="${cy}" r="0.35" fill="hsl(${hue} 30% 45%)"/>`);
        parts.push(text(cx, cy - 0.08, 0.15, '200× · nearly there', mid));
        parts.push(text(cx, cy + 0.015, 0.04, '1000× · the bottom', `${mid} fill="#fff"`));
        const box = linkBox(160, 1780, PAGE_WIDTH - 320, 200, 'Open the Vue docs ↗', {
            type: 'URI',
            destination: 'https://vuejs.org',
        });
        parts.push(box.svg);
        links.push(box.link);
    } else {
        const chapter = chapterFor(p);
        if (chapter.page === p) {
            parts.push(text(160, 500, 90, `Chapter ${chapters.indexOf(chapter) + 1}`, 'fill="#555"'));
            parts.push(text(160, 700, 160, chapter.title));
        } else {
            parts.push(text(160, 300, 70, chapter.title, 'fill="#777" font-style="italic"'));
        }
        for (let i = 0; i < 9; i++) {
            const w = PAGE_WIDTH - 320 - ((i * 137 + p * 53) % 400);
            parts.push(`<rect x="160" y="${1000 + i * 110}" width="${w}" height="40" rx="20" fill="hsl(${hue} 20% 70%)"/>`);
        }
        const box = linkBox(160, 2050, 620, 170, '← Contents', { type: 'GoTo', destination: 1 });
        parts.push(box.svg);
        links.push(box.link);
    }

    // Page number
    if (p > 1) {
        parts.push(text(PAGE_WIDTH / 2, PAGE_HEIGHT - 120, 70, p, 'text-anchor="middle" fill="#666"'));
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}" width="${PAGE_WIDTH}" height="${PAGE_HEIGHT}">${parts.join('')}</svg>`;

    return {
        url: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
        links,
    };
}

const drawn = Array.from({ length: PAGE_COUNT }, (_, i) => drawPage(i + 1));

export const book = {
    name: 'A Sample Book',
    page_count: PAGE_COUNT,
    page_ratio: PAGE_RATIO,
    pages: drawn.map((page, i) => ({
        page_number: i + 1,
        name: String(i + 1),
        links: page.links,
    })),
};

/** The reader asks for pages by 1-indexed number. */
export const pageImageUrl = (p) => drawn[p - 1]?.url ?? '';
