// Chart.js kommt aus dem CDN-Link in index.html
const Chart = window.Chart;

const ENDPUNKT = 'php/unload.php';

const COLORS = {
    cream: '#f3efe7',
    bordeaux: '#3b0f0f',
    brown: '#7a4530',
    orange: '#c9592f',
    peach: '#f2b48a',
    grid: 'rgba(243, 239, 231, 0.12)',
};

const REVEAL_DURATION = 2000;

// Zahlen vom Schweizer Tierschutz, auf Anfrage erhalten (nicht im Endpunkt, darum hier fest)
const STS = {
    labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
    verzicht: [901, 980, 982, 865, 1009, 851],       // freiwillig abgegeben (Verzichttiere)
    total: [1988, 2012, 2041, 1838, 1826, 1696],     // alle Aufnahmen
};

const REDUCE_MOTION = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Schmaler Bildschirm (Handy): Grafiken mit kürzeren Beschriftungen
const isSmall = () => window.innerWidth < 600;
const shortYear = (year) => isSmall() ? `’${String(year).slice(2)}` : String(year);


/* --- Hilfsfunktionen --- */
async function loadData(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Endpunkt antwortet mit Status ${response.status}`);
    }

    return response.json();
}

function formatNumber(number) {
    // immer derselbe Apostroph wie im Text: 1’288 (Browser geben sonst ' oder ’ aus)
    return new Intl.NumberFormat('de-CH').format(number).replace(/['’]/g, '’');
}

function percentChange(start, end) {
    return (end - start) / start * 100;
}

function formatPercent(percent) {
    const rounded = Math.round(percent);

    if (rounded > 0) return `+${rounded}\u202F%`;
    if (rounded < 0) return `−${Math.abs(rounded)}\u202F%`;
    return '±0\u202F%';
}

function setText(id, text) {
    document.getElementById(id).textContent = text;
}


/* --- Grundeinstellungen für alle Grafiken --- */
Chart.defaults.font.family = 'Roboto, sans-serif';
Chart.defaults.font.size = 13;
Chart.defaults.color = 'rgba(243, 239, 231, 0.75)';
Chart.defaults.maintainAspectRatio = false;
Chart.defaults.animation = false;

Chart.defaults.interaction.mode = 'index';
Chart.defaults.interaction.intersect = false;

Chart.defaults.plugins.legend.display = false;
Chart.defaults.plugins.tooltip.backgroundColor = COLORS.cream;
Chart.defaults.plugins.tooltip.titleColor = COLORS.bordeaux;
Chart.defaults.plugins.tooltip.bodyColor = COLORS.bordeaux;
Chart.defaults.plugins.tooltip.padding = 10;
Chart.defaults.plugins.tooltip.displayColors = false;


/* --- Plugin: Beschriftungen direkt an der Grafik --- */
const LABEL_POSITIONS = {
    above:      ['center',  0, -14],
    aboveLeft:  ['right',   6, -14],
    aboveRight: ['left',   -6, -14],
    below:      ['center',  0,  22],
    belowLeft:  ['right',   6,  22],
    belowRight: ['left',   10,  20],
    right:      ['left',   10,   4],
    high:       ['left',  -14, -80],
};

// Die Funktionen in den beiden Plugins ruft Chart.js selbst auf (afterDatasetsDraw, afterInit usw.)
// noinspection JSUnusedGlobalSymbols
const pointLabels = {
    id: 'pointLabels',
    afterDatasetsDraw(chart, args, options) {
        const ctx = chart.ctx;
        ctx.save();
        ctx.font = `bold ${isSmall() ? 11 : 13}px Roboto, sans-serif`;

        for (const label of options.labels ?? []) {
            const point = chart.getDatasetMeta(label.datasetIndex ?? 0).data[label.index];
            if (!point) continue;

            const [align, dx, dy] = LABEL_POSITIONS[label.position ?? 'above'];
            ctx.textAlign = align;
            ctx.fillStyle = label.color ?? COLORS.cream;
            ctx.fillText(label.text, point.x + dx, point.y + dy);
        }

        ctx.restore();
    },
};


/* --- Plugin: Grafik von links nach rechts aufdecken --- */
// noinspection JSUnusedGlobalSymbols
const revealFromLeft = {
    id: 'revealFromLeft',

    afterInit(chart) {
        chart.$reveal = REDUCE_MOTION ? 1 : 0;
        const start = performance.now();

        function frame(now) {
            if (chart.$destroyed) return;

            chart.$reveal = Math.min((now - start) / REVEAL_DURATION, 1);
            // noinspection JSCheckFunctionSignatures (chart.draw() ist eine Chart.js-Methode ohne Argumente)
            chart.draw();

            if (chart.$reveal < 1) requestAnimationFrame(frame);
        }

        if (!REDUCE_MOTION) requestAnimationFrame(frame);
    },

    beforeDatasetsDraw(chart) {
        const left = chart.chartArea.left - 10;
        const width = (chart.width - left) * chart.$reveal;

        chart.ctx.save();
        chart.ctx.beginPath();
        chart.ctx.rect(left, 0, width, chart.height);
        chart.ctx.clip();
    },

    afterDatasetsDraw(chart) {
        chart.ctx.restore();
    },

    afterDestroy(chart) {
        chart.$destroyed = true;
    },
};

Chart.register(pointLabels, revealFromLeft);


/* --- Bausteine für die Grafiken --- */

function yAxis(min, max, stepSize, format = formatNumber, color, gridColor = COLORS.grid) {
    return {
        min: min,
        max: max,
        ticks: { stepSize: stepSize, color: color, callback: format },
        grid: { color: gridColor },
        border: { display: false },
    };
}

function drawChart(canvasId, createChart) {
    Chart.getChart(canvasId)?.destroy();
    createChart();
}

// Grafik erst zeichnen, wenn sie ganz sichtbar ist
function setupChart(canvasId, createChart) {
    const box = document.getElementById(canvasId).parentElement;

    const observer = new IntersectionObserver((entries) => {
        if (entries[0].intersectionRatio >= 0.99) {
            drawChart(canvasId, createChart);
            observer.disconnect();
        }
    }, { threshold: 0.99 });

    observer.observe(box);

    const replay = box.closest('figure').querySelector('.replay');
    if (replay) {
        replay.addEventListener('click', () => drawChart(canvasId, createChart));
    }
}


/* --- Daten: Platzhalter, bis php/unload.php geladen ist (werden dann ersetzt) --- */
let rows2018 = [
    { year: 2018, registered_dogs: 500942, total_dogs_shelter: 2156, animal_shelter: 42 },
    { year: 2025, registered_dogs: 552538, total_dogs_shelter: 1288, animal_shelter: 91 },
];
let realChange = -40;   // Veränderung der Heimhunde seit 2018, für die Schätzfrage
let tipp = null;        // Tipp aus der Schätzfrage


/* --- Grafik 1: Der Widerspruch (Veränderung seit 2018 in %) --- */
// Scrollytelling: Schritt 1 nur Schweiz, Schritt 2 dazu die Tierheime, Schritt 3 dazu der Tipp
let chartStep = 1;

function createWiderspruchChart(animate = true) {
    const base = rows2018[0];
    const lastIndex = rows2018.length - 1;
    const land = rows2018.map(row => percentChange(base.registered_dogs, row.registered_dogs));
    const heim = rows2018.map(row => percentChange(base.total_dogs_shelter, row.total_dogs_shelter));

    const landColor = chartStep === 2 ? 'rgba(242, 180, 138, 0.35)' : COLORS.peach;
    /** @type {{datasetIndex: number, index: number, text: string, position: string, color?: string}[]} */
    const labels = [
        { datasetIndex: 0, index: lastIndex, text: formatPercent(land[lastIndex]), position: 'right', color: landColor },
    ];
    if (chartStep >= 2) labels.push({ datasetIndex: 1, index: lastIndex, text: formatPercent(heim[lastIndex]), position: 'right' });

    /** @type {Object[]} */
    const datasets = [
        { label: 'Hunde in der Schweiz', data: land, borderColor: landColor, backgroundColor: landColor },
        { label: 'Hunde im Tierheim', data: heim, borderColor: COLORS.cream, backgroundColor: COLORS.cream, hidden: chartStep < 2 },
    ].map(dataset => ({ ...dataset, borderWidth: 3, tension: 0.3, pointRadius: 3 }));

    if (tipp !== null && chartStep === 3) {
        datasets.push({
            label: 'Ihr Tipp',
            data: rows2018.map((row, index) => index === lastIndex ? tipp : null),
            pointRadius: 7,
            pointBackgroundColor: 'transparent',
            pointBorderColor: COLORS.cream,
            pointBorderWidth: 2,
            showLine: false,
        });
        labels.push({ datasetIndex: 2, index: lastIndex, text: 'Ihr Tipp', position: 'aboveLeft' });
    }

    return new Chart(document.getElementById('chart-widerspruch'), {
        type: 'line',
        data: { labels: rows2018.map(row => row.year), datasets: datasets },
        options: {
            layout: { padding: { top: 30, right: isSmall() ? 46 : 60 } },   // oben Platz für «Ihr Tipp»
            plugins: {
                pointLabels: { labels: labels },
                revealFromLeft: animate ? {} : false,   // ohne Aufdecken, wenn nur der Schritt wechselt
                tooltip: {
                    callbacks: { label: (context) => `${context.dataset.label}: ${formatPercent(context.parsed.y)}` },
                },
            },
            scales: {
                x: { grid: { display: false }, ticks: { maxRotation: 0, callback: (_, index) => shortYear(rows2018[index].year) } },
                y: yAxis(-50, 20, 10, (value) => value === 0 ? (isSmall() ? '2018' : 'Stand 2018') : formatPercent(value)),
            },
        },
    });
}

function setChartStep(step) {
    if (step === chartStep) return;
    const before = chartStep;
    chartStep = step;
    document.getElementById('legend-heim').style.opacity = step >= 2 ? '1' : '0.3';
    if (!Chart.getChart('chart-widerspruch')) return;
    // Die Heim-Linie zeichnet sich beim ersten Mal von links nach rechts ein, sonst nur umschalten
    if (before === 1 && step === 2) drawChart('chart-widerspruch', createWiderspruchChart);
    else drawChart('chart-widerspruch', () => createWiderspruchChart(false));
}

function updateTippText() {
    setText('tipp-text', tipp === null
        ? 'Haben Sie im Prolog geschätzt? Dann sehen Sie Ihren Tipp hier neben der echten Kurve.'
        : `Ihr Tipp aus dem Prolog: ${formatPercent(tipp)}. Tatsächlich sind es ${formatPercent(realChange)}, obwohl es im Land mehr Hunde gibt.`);
}

const chartSteps = document.querySelectorAll('.chart-step');
const chartStepObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        chartSteps.forEach(other => other.classList.toggle('is-active', other === entry.target));
        setChartStep(Number(entry.target.dataset.step));
    });
}, { rootMargin: '-60% 0px -35% 0px' });   // aktiv, sobald eine Karte die Linie bei 60 % der Bildschirmhöhe erreicht

chartSteps.forEach(step => chartStepObserver.observe(step));
document.getElementById('legend-heim').style.opacity = '0.3';   // Schritt 1: Tierheim-Linie noch nicht da

/* --- Grafik 2: Die falsche Spur (erfasste Heime steigen, Hunde im Heim sinken) --- */
function updateHeimeText() {
    const first = rows2018[0];
    const last = rows2018[rows2018.length - 1];
    const factor = (last.animal_shelter / first.animal_shelter).toFixed(1).replace('.', ',');

    setText('heime-faktor', `×${factor}`);
    setText('heime-text', `erfasste Heime seit 2018 (${first.animal_shelter} → ${last.animal_shelter}), aber ${formatPercent(percentChange(first.total_dogs_shelter, last.total_dogs_shelter))} Hunde im Heim`);
}

function createHeimeChart() {
    // Beide Linien als Veränderung seit 2018 auf einer Achse, wie in Grafik 1 (keine zweite y-Achse)
    const base = rows2018[0];
    const lastIndex = rows2018.length - 1;
    const heime = rows2018.map(row => percentChange(base.animal_shelter, row.animal_shelter));
    const hunde = rows2018.map(row => percentChange(base.total_dogs_shelter, row.total_dogs_shelter));

    /** @type {Object[]} */
    const datasets = [
        { label: 'Erfasste Heime', data: heime, borderColor: COLORS.cream, backgroundColor: COLORS.cream },
        { label: 'Hunde im Heim', data: hunde, borderColor: COLORS.peach, backgroundColor: COLORS.peach },
    ].map(dataset => ({ ...dataset, borderWidth: 3, tension: 0.3, pointRadius: 3 }));

    return new Chart(document.getElementById('chart-heime'), {
        type: 'line',
        data: { labels: rows2018.map(row => row.year), datasets: datasets },
        options: {
            layout: { padding: { top: 16, right: isSmall() ? 46 : 60 } },
            plugins: {
                pointLabels: {
                    labels: [
                        { datasetIndex: 0, index: lastIndex, text: formatPercent(heime[lastIndex]), position: 'right' },
                        { datasetIndex: 1, index: lastIndex, text: formatPercent(hunde[lastIndex]), position: 'right', color: COLORS.peach },
                    ],
                },
                tooltip: {
                    callbacks: {
                        label: (context) => {
                            const row = rows2018[context.dataIndex];
                            return context.datasetIndex === 0
                                ? `Erfasste Heime: ${row.animal_shelter} (${formatPercent(context.parsed.y)})`
                                : `Hunde im Heim: ${formatNumber(row.total_dogs_shelter)} (${formatPercent(context.parsed.y)})`;
                        },
                    },
                },
            },
            scales: {
                x: { grid: { display: false }, ticks: { maxRotation: 0, callback: (_, index) => shortYear(rows2018[index].year) } },
                y: yAxis(-50, 150, 50, (value) => value === 0 ? (isSmall() ? '2018' : 'Stand 2018') : formatPercent(value)),
            },
        },
    });
}


/* --- Grafik 3: Die Auflösung (Aufnahmen STS vs. Bestand) --- */
function createStsChart() {
    const bestand = rows2018[rows2018.length - 1].total_dogs_shelter;
    const small = isSmall();
    const labels = [...STS.labels, small ? 'Bestand' : 'Bestand Dez. 2025'];
    const rest = STS.total.map((total, index) => total - STS.verzicht[index]);

    return new Chart(document.getElementById('chart-sts'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                { label: 'Freiwillig abgegeben', data: [...STS.verzicht, null], backgroundColor: COLORS.cream },
                { label: small ? 'Findel-/beschlagnahmte Hunde' : 'Findel- und beschlagnahmte Hunde', data: [...rest, null], backgroundColor: COLORS.peach },
                { label: small ? 'Bestand Dez. 2025, alle Heime' : 'Bestand in allen Heimen', data: [...STS.labels.map(() => null), bestand], backgroundColor: COLORS.bordeaux },
            ],
        },
        options: {
            indexAxis: 'y',
            layout: { padding: { right: small ? 44 : 50 } },
            interaction: { mode: 'nearest', intersect: true },
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    align: 'start',   // Legende linksbündig
                    labels: { boxWidth: 12, boxHeight: 12, padding: 10, color: COLORS.cream, font: { size: small ? 12 : 13 } },
                },
                pointLabels: {
                    labels: [
                        ...STS.total.map((total, index) => ({ datasetIndex: 1, index: index, text: formatNumber(total), position: 'right' })),
                        { datasetIndex: 2, index: STS.labels.length, text: formatNumber(bestand), position: 'right' },
                    ],
                },
                tooltip: { callbacks: { label: (context) => `${context.dataset.label}: ${formatNumber(context.parsed.x)}` } },
            },
            scales: {
                x: { stacked: true, max: 2500, ticks: { stepSize: 1000, callback: formatNumber }, grid: { color: COLORS.grid }, border: { display: false } },
                y: { stacked: true, grid: { display: false } },
            },
        },
    });
}


/* --- Schätzfrage --- */
const guess = document.getElementById('guess');
const pinTipp = document.getElementById('pin-tipp');
const pinReal = document.getElementById('pin-real');

function pinPosition(value) {
    return `${(value + 60) / 120 * 100}%`;
}

guess.addEventListener('input', () => {
    pinTipp.style.left = pinPosition(Number(guess.value));
    pinTipp.textContent = `Ihr Tipp: ${formatPercent(Number(guess.value))}`;
});

document.getElementById('guess-button').addEventListener('click', (event) => {
    tipp = Number(guess.value);
    guess.disabled = true;
    event.currentTarget.disabled = true;

    pinReal.style.opacity = '1';
    pinReal.style.left = pinPosition(realChange);

    const difference = Math.abs(tipp - realChange);
    const fact = `Die Zahl der Heimhunde ist um rund ${Math.abs(realChange)}\u202F% gesunken, obwohl es im Land mehr Hunde gibt.`;
    setText('guess-result', difference === 0
        ? `Genau getroffen! ${fact}`
        : `Sie lagen ${difference} Prozentpunkte ${tipp > realChange ? 'zu hoch' : 'zu tief'}. ${fact}`);

    const echo = document.getElementById('guess-echo');
    echo.textContent = `Ihr Tipp im Prolog: ${formatPercent(tipp)}. Beim Bestand sind es ${formatPercent(realChange)}. Die Aufnahmen erzählen eine andere Geschichte.`;
    echo.hidden = false;

    updateTippText();
    if (Chart.getChart('chart-widerspruch')) drawChart('chart-widerspruch', () => createWiderspruchChart(false));

    document.getElementById('guess-replay').hidden = false;
});

document.getElementById('guess-replay').addEventListener('click', (event) => {
    tipp = null;
    guess.disabled = false;
    guess.value = 0;
    document.getElementById('guess-button').disabled = false;

    pinTipp.style.left = pinPosition(0);
    pinTipp.textContent = 'Ihr Tipp: ±0\u202F%';
    pinReal.style.opacity = '0';
    pinReal.style.left = pinPosition(0);

    setText('guess-result', '');
    document.getElementById('guess-echo').hidden = true;
    event.currentTarget.hidden = true;

    updateTippText();
    if (Chart.getChart('chart-widerspruch')) drawChart('chart-widerspruch', () => createWiderspruchChart(false));
});


/* --- Kopf: Menü mit Kapiteln, Lesebalken, Knopf «nach oben» --- */
const nav = document.querySelector('.nav');
const navPill = document.querySelector('.nav-pill');
const navLinks = document.querySelectorAll('.nav a');
const sections = [...navLinks].map(link => document.querySelector(link.getAttribute('href')));

let lastActiveIndex = -1;

function updateNav() {
    const readingLine = window.innerHeight * 0.4;
    let activeIndex = -1;

    sections.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= readingLine) {
            activeIndex = index;
        }
    });

    navLinks.forEach((link, index) => {
        link.classList.toggle('is-active', index === activeIndex);
    });

    // Kapitel im eingeklappten Kopf: Prolog, Kapitel 1 von 4 … Fazit
    const last = navLinks.length - 1;
    let label = 'Start';
    if (activeIndex === 0) label = 'Prolog';
    if (activeIndex > 0 && activeIndex < last) label = `Kapitel ${activeIndex} von ${last - 1}`;
    if (activeIndex === last) label = 'Fazit';
    document.getElementById('progress-label').textContent = label;

    if (activeIndex === -1) {
        navPill.classList.remove('is-visible');
        lastActiveIndex = -1;
        return;
    }

    const activeLink = navLinks[activeIndex];
    navPill.style.top = `${activeLink.offsetTop}px`;
    navPill.style.height = `${activeLink.offsetHeight}px`;
    navPill.style.width = `${activeLink.offsetWidth}px`;
    navPill.style.transform = `translateX(${activeLink.offsetLeft}px)`;
    navPill.classList.add('is-visible');

    if (activeIndex !== lastActiveIndex) {
        nav.scrollTo({ left: activeLink.offsetLeft - (nav.clientWidth - activeLink.offsetWidth) / 2 });
        lastActiveIndex = activeIndex;
    }
}

// Menü-Knopf: öffnen, schliessen, nach Klick auf ein Kapitel zu
const menuButton = document.getElementById('menu-button');

function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', open);
    menuButton.setAttribute('aria-label', open ? 'Kapitel schliessen' : 'Kapitel öffnen');
    if (open) updateNav();
}

menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });
document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
});

window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav);
updateNav();

// Lesebalken: Anteil der Seite, der schon gelesen ist
const progress = document.getElementById('progress');
function updateProgress() {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty('--p', String(total > 0 ? Math.min(window.scrollY / total, 1) : 0));
}
window.addEventListener('scroll', updateProgress, { passive: true });

// Kopf: beim Runterscrollen einklappen, beim Hochscrollen wieder zeigen
let lastScroll = window.scrollY;
window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (Math.abs(y - lastScroll) < 6) return;
    const compact = y > 80 && y > lastScroll && !nav.classList.contains('is-open');
    document.body.classList.toggle('is-compact', compact);
    lastScroll = y;
}, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

// Knopf «nach oben»: erscheint, sobald man eine Bildschirmhöhe gescrollt hat

const toTop = document.getElementById('to-top');
function updateToTop() {
    toTop.classList.toggle('is-visible', window.scrollY > window.innerHeight);
}
window.addEventListener('scroll', updateToTop, { passive: true });
updateToTop();


/* --- Pfotenspur: erscheint vor dem Leser, verblasst hinter ihm --- */
const trail = document.getElementById('trail');
let paws = [];

function buildTrail() {
    trail.style.height = '0px';
    const height = document.documentElement.scrollHeight;
    const width = document.documentElement.clientWidth;
    trail.style.height = `${height}px`;
    trail.innerHTML = '';
    paws = [];

    const pageY = (rect) => rect.top + window.scrollY;

    // Die Spur beginnt beim Knopf "Folge der Spur" und endet vor dem Footer
    const startButton = document.querySelector('.hero .button').getBoundingClientRect();
    const startX = startButton.left + startButton.width / 2;
    const startY = pageY(startButton) + startButton.height + 40;
    const endY = pageY(document.querySelector('footer').getBoundingClientRect()) - 30;

    // Alles, worüber keine Pfote laufen soll: Text, Grafiken, Karten, Fotos
    const selector = 'main p, main h1, main h2, main h3, main li, main label, main figure, main details, '
        + 'main .info-card, main .list-card, main .hero-numbers, main .polaroids, main .button, main .sim';
    const pad = 22;
    const scrolly = document.querySelector('.scrolly');
    const stepsBox = scrolly.querySelector('.steps').getBoundingClientRect();
    const chartScrolly = document.querySelector('.chart-scrolly');
    // Grafik und Karten nebeneinander (Desktop)?
    const chartSideBySide = chartScrolly.querySelector('.chart-steps').getBoundingClientRect().left >
        chartScrolly.querySelector('figure').getBoundingClientRect().right;

    // Text zählt Zeile für Zeile (nur so breit wie der Text wirklich ist), Kästen als Ganzes
    const isText = (element) => element.matches('p, h1, h2, h3, li, label') && !element.matches('.info-card, .fazit-question');   // Ausgangsfrage samt Strich als Ganzes
    const range = document.createRange();
    const blocks = [];
    document.querySelectorAll(selector).forEach(element => {
        if (scrolly.contains(element)) return;   // Simulation: eigene Regel weiter unten
        if (chartSideBySide && element.closest('.chart-scrolly figure, .chart-scrolly .info-card')) return;   // Kapitel 1: ebenso
        if (isText(element) && element.closest('figure, .info-card, .list-card, details, .polaroids, .sim')) return;

        let rects = [element.getBoundingClientRect()];
        if (isText(element)) {
            range.selectNodeContents(element);
            rects = [...range.getClientRects()];
        }
        rects.forEach(r => {
            if (r.width < 2) return;
            const area = element.classList.contains('sim') ? element.parentElement.getBoundingClientRect() : r;
            blocks.push({ left: r.left - pad, right: r.right + pad, top: pageY(area) - pad, bottom: pageY(area) + area.height + pad });
        });
    });

    // Simulation: gerade nach unten durch die Mitte der Kartenspalte. Auf den Karten selbst keine Pfote.
    // Auf dem Handy ist die Kartenspalte die ganze Breite, die Simulation deckt die Pfoten oben ab.
    const cards = [];
    {
        const middle = stepsBox.left + stepsBox.width / 2;
        const box = scrolly.getBoundingClientRect();
        // links erst ab kurz vor der ersten Karte sperren, damit die Spur unter dem Titel in den Gang findet
        const firstCard = scrolly.querySelector('.info-card').getBoundingClientRect();
        blocks.push({ left: -1, right: middle - 30, top: pageY(firstCard) - 60, bottom: pageY(box) + box.height });
        blocks.push({ left: middle + 30, right: width + 1, top: pageY(box), bottom: pageY(box) + box.height });
        scrolly.querySelectorAll('.info-card').forEach(card => {
            const r = card.getBoundingClientRect();
            cards.push({ left: r.left - 16, right: r.right + 16, top: pageY(r) - 30, bottom: pageY(r) + r.height + 30 });
        });
    }

    // Kapitel 1: ebenfalls gerade nach unten durch die Mitte der Kartenspalte (Karten rechts, Grafik links)
    if (chartSideBySide) {
        const stepsCol = chartScrolly.querySelector('.chart-steps').getBoundingClientRect();
        const middle = stepsCol.left + stepsCol.width / 2;
        const box = chartScrolly.getBoundingClientRect();
        const firstCard = chartScrolly.querySelector('.info-card').getBoundingClientRect();
        const lastCard = [...chartScrolly.querySelectorAll('.info-card')].pop().getBoundingClientRect();
        const bottom = pageY(lastCard) + lastCard.height + 30;
        blocks.push({ left: -1, right: middle - 30, top: pageY(box), bottom: bottom });
        blocks.push({ left: middle + 30, right: width + 1, top: pageY(firstCard) - 60, bottom: bottom });
        chartScrolly.querySelectorAll('.info-card').forEach(card => {
            const r = card.getBoundingClientRect();
            cards.push({ left: r.left - 16, right: r.right + 16, top: pageY(r) - 30, bottom: pageY(r) + r.height + 30 });
        });
    }

    // Raster: alle 70 px eine Reihe, alle 20 px eine Spalte
    const rowGap = 70;
    const colGap = 20;
    const maxStep = 40;
    const cols = [];
    for (let x = 16; x < width - 16; x += colGap) cols.push(x);
    const rows = [];
    for (let y = startY; y < endY; y += rowGap) rows.push(y);
    if (rows.length === 0) return;

    const isFree = (x, y) => !blocks.some(b => x > b.left && x < b.right && y > b.top && y < b.bottom);
    const free = rows.map(y => cols.map(x => isFree(x, y)));
    const clearance = free.map(row => row.map((isOpen, c) => {
        if (!isOpen) return 0;
        let left = c;
        while (left > 0 && row[left - 1]) left--;
        let right = c;
        while (right < row.length - 1 && row[right + 1]) right++;
        return Math.min(c - left, right - c) * colGap;
    }));
    // Zwischen zwei Reihen an drei Höhen prüfen, damit ein Querweg nie über Text führt
    const blockedBetween = rows.map(y => {
        let count = 0;
        return cols.map(x => (count += [0.25, 0.5, 0.75].every(f => isFree(x, y - rowGap * f)) ? 0 : 1));
    });
    const clearBetween = (r, a, b) => {
        const [from, to] = a < b ? [a, b] : [b, a];
        return blockedBetween[r][to] - (from > 0 ? blockedBetween[r][from - 1] : 0) === 0;
    };

    const wave = (y) => width / 2 + Math.sin(y / 600) * width * 0.42;
    const contentLeft = Math.max(0, (width - 1120) / 2);
    // Beim Titel der Simulation darf die Spur links am Rand vorbei, damit sie nicht
    // rechts um den langen Titel herum muss und dann quer über die Seite springt
    const simTitle = document.querySelector('#simulation h2').getBoundingClientRect();
    const firstCardTop = pageY(scrolly.querySelector('.info-card').getBoundingClientRect());
    const nearSimTitle = (y) => y > pageY(simTitle) - 2 * rowGap && y < firstCardTop;
    const inMargin = (x, y) => !nearSimTitle(y) && (x < contentLeft + 20 || x > width - contentLeft - 20);

    // Weg suchen. Zustand: Spalte + letzte Richtung (0 links, 1 gerade, 2 rechts).
    // Ein Richtungswechsel links ↔ rechts kostet viel: so gibt es Bögen statt Zickzack.
    const cost = rows.map(() => cols.map(() => [Infinity, Infinity, Infinity]));
    const parent = rows.map(() => cols.map(() => [null, null, null]));

    rows.forEach((y, r) => {
        let bestPrevious = Infinity;
        if (r > 0) cost[r - 1].forEach(states => states.forEach(v => { if (v < bestPrevious) bestPrevious = v; }));

        cols.forEach((x, c) => {
            if (!free[r][c]) return;
            const here = Math.abs(x - wave(y)) * 0.4 + (inMargin(x, y) ? 400 : 0) + Math.max(0, 200 - clearance[r][c]) * 4;

            if (r === 0) {
                // erste Pfote möglichst direkt unter dem Knopf
                cost[0][c][1] = Math.abs(x - startX) * 20 + here;
                return;
            }

            for (let p = Math.max(0, c - maxStep); p <= Math.min(cols.length - 1, c + maxStep); p++) {
                if (!clearBetween(r, p, c)) continue;
                const move = Math.sign(c - p) + 1;
                for (let d = 0; d < 3; d++) {
                    const before = cost[r - 1][p][d];
                    if (!isFinite(before)) continue;
                    // gerade weiter: die letzte Richtung bleibt gemerkt
                    const direction = move === 1 ? d : move;
                    const turn = (d === 0 && move === 2) || (d === 2 && move === 0) ? 600 : 0;
                    const value = before + Math.abs(c - p) * colGap * 0.3 + turn + here;
                    if (value < cost[r][c][direction]) {
                        cost[r][c][direction] = value;
                        parent[r][c][direction] = [p, d];
                    }
                }
            }
            // Kein Weg von oben: Spur beginnt hier neu (sehr teuer, nur im Notfall)
            if (cost[r][c].every(v => !isFinite(v))) {
                cost[r][c][1] = (isFinite(bestPrevious) ? bestPrevious : 0) + 1e6 + here;
            }
        });
    });

    // Weg von unten nach oben zurückverfolgen
    const bestIn = (r) => {
        let min = Infinity;
        let found = null;
        cost[r].forEach((states, c) => states.forEach((v, d) => { if (v < min) { min = v; found = [c, d]; } }));
        return found;
    };
    const path = [];
    let state = null;
    for (let r = rows.length - 1; r >= 0; r--) {
        if (!state) state = bestIn(r);
        if (!state) continue;
        const [c, d] = state;
        const from = parent[r][c][d];
        path.unshift({ x: cols[c], y: rows[r], start: !from });
        state = from;
    }

    // Weg glätten (gleitender Mittelwert), nur wo die geglättete Stelle frei ist
    const smooth = path.map((point, index) => {
        if (point.start) return point;
        const near = path.slice(Math.max(0, index - 2), index + 3).filter(p => Math.abs(p.y - point.y) <= rowGap * 2);
        const x = near.reduce((sum, p) => sum + p.x, 0) / near.length;
        return isFree(x, point.y) ? { ...point, x: x } : point;
    });

    // Lange Querwege mit Zwischenschritten füllen
    const steps = [];
    smooth.forEach((point, index) => {
        const before = index > 0 && !point.start ? smooth[index - 1] : null;
        if (before) {
            const parts = Math.max(1, Math.ceil(Math.hypot(point.x - before.x, point.y - before.y) / 65));
            for (let k = 1; k < parts; k++) {
                steps.push({ x: before.x + (point.x - before.x) * k / parts, y: before.y + (point.y - before.y) * k / parts, start: false });
            }
        }
        steps.push(point);
    });

    // Etwas Abstand zwischen den Pfoten: nur etwa alle 105 px eine Pfote
    const spaced = [];
    let walked = 0;
    steps.forEach((point, index) => {
        const before = index > 0 && !point.start ? steps[index - 1] : null;
        walked += before ? Math.hypot(point.x - before.x, point.y - before.y) : Infinity;
        if (walked >= 105) {
            spaced.push({ ...point, start: point.start || walked === Infinity });
            walked = 0;
        }
    });

    // Pfoten setzen: in Laufrichtung gedreht, linker und rechter Fuss leicht versetzt
    spaced.forEach((point, index) => {
        const next = spaced[index + 1] && !spaced[index + 1].start ? spaced[index + 1] : null;
        const before = index > 0 && !point.start ? spaced[index - 1] : null;
        const dx = next ? next.x - point.x : before ? point.x - before.x : 0;
        const dy = next ? next.y - point.y : before ? point.y - before.y : 1;
        const length = Math.hypot(dx, dy) || 1;
        const side = index % 2 ? 1 : -1;

        const x = point.x + (-dy / length) * side * 6;
        const y = point.y + (dx / length) * side * 6;
        const angle = Math.atan2(dx, -dy) * 180 / Math.PI;

        const onText = blocks.some(b => x > b.left + 16 && x < b.right - 16 && y > b.top + 16 && y < b.bottom - 16);
        const onCard = cards.some(b => x > b.left && x < b.right && y > b.top && y < b.bottom);
        if (onText || onCard) return;

        const paw = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        paw.innerHTML = '<use href="#paw"/>';
        paw.style.left = `${x}px`;
        paw.style.top = `${y}px`;
        paw.style.setProperty('--r', `${angle}deg`);
        trail.appendChild(paw);
        paws.push({ element: paw, y: y });
    });

    updateTrail();
}

function updateTrail() {
    const front = window.scrollY + window.innerHeight * 0.8;   // hier erscheinen Pfoten
    const back = front - window.innerHeight * 1.1;              // dahinter verblassen sie

    paws.forEach(paw => {
        paw.element.classList.toggle('on', paw.y < front && paw.y > back);
        paw.element.classList.toggle('gone', paw.y <= back);
    });
}

window.addEventListener('scroll', updateTrail, { passive: true });
window.addEventListener('resize', buildTrail);
window.addEventListener('load', buildTrail);

let trailTimer;
new ResizeObserver(() => {
    clearTimeout(trailTimer);
    trailTimer = setTimeout(buildTrail, 200);
}).observe(document.querySelector('main'));


/* --- Simulation: ein Tierheim im Zeitraffer --- */
const canvas = document.getElementById('sim');
const ctx = canvas.getContext('2d');
let hardValue = 0;   // Anteil Hunde, die lange bleiben (stellen die Textkarten ein)

let dogs = [];
let arrivals = 0;
let lastTime = 0;
let spawnTimer = 0;
let visible = false;
let flash = 0;

function resizeCanvas() {
    const box = canvas.getBoundingClientRect();
    canvas.width = box.width * devicePixelRatio;
    canvas.height = box.height * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function shelterBox() {
    const box = canvas.getBoundingClientRect();
    return { x: box.width * 0.26, y: 40, width: box.width * 0.48, height: box.height - 56, canvasWidth: box.width, canvasHeight: box.height };
}

function drawDog(x, y, size, fur, ear) {
    ctx.fillStyle = ear;
    ctx.beginPath(); ctx.ellipse(x - size * 0.85, y, size * 0.38, size * 0.75, 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + size * 0.85, y, size * 0.38, size * 0.75, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = fur;
    ctx.beginPath(); ctx.arc(x, y, size, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff6ea';
    ctx.beginPath(); ctx.ellipse(x, y + size * 0.42, size * 0.52, size * 0.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = COLORS.bordeaux;
    ctx.beginPath(); ctx.arc(x - size * 0.38, y - size * 0.12, size * 0.14, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + size * 0.38, y - size * 0.12, size * 0.14, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, y + size * 0.24, size * 0.2, size * 0.14, 0, 0, Math.PI * 2); ctx.fill();
}

function addDog() {
    const shelter = shelterBox();
    const staysLong = Math.random() * 100 < hardValue;

    dogs.push({
        x: -12,
        y: shelter.canvasHeight / 2,
        targetX: shelter.x + 20 + Math.random() * (shelter.width - 40),
        targetY: shelter.y + 20 + Math.random() * (shelter.height - 40),
        state: 'kommt',
        staysLong: staysLong,
        stay: staysLong ? 24 + Math.random() * 14 : 1.6 + Math.random() * 2.4,   // Sekunden im Heim
        time: 0,
    });
    arrivals++;
}

function moveDogs(seconds) {
    const shelter = shelterBox();

    spawnTimer += seconds;
    if (spawnTimer > 0.55) {
        spawnTimer = 0;
        addDog();
    }

    dogs.forEach(dog => {
        if (dog.state === 'kommt' || dog.state === 'geht') {
            dog.x += (dog.targetX - dog.x) * seconds * 3 + (dog.state === 'geht' ? 40 * seconds : 0);
            dog.y += (dog.targetY - dog.y) * seconds * 3;
            if (dog.state === 'kommt' && Math.abs(dog.targetX - dog.x) < 2) dog.state = 'im Heim';
        } else {
            dog.time += seconds;
            if (dog.time > dog.stay) {
                dog.state = 'geht';
                dog.targetX = shelter.canvasWidth + 30;
                dog.targetY = shelter.canvasHeight / 2;
            }
        }
    });

    dogs = dogs.filter(dog => dog.x < shelter.canvasWidth + 20);
}

function drawSimulation() {
    const shelter = shelterBox();
    ctx.clearRect(0, 0, shelter.canvasWidth, shelter.canvasHeight);

    ctx.strokeStyle = COLORS.bordeaux;
    ctx.lineWidth = 2;
    ctx.strokeRect(shelter.x, shelter.y, shelter.width, shelter.height);

    ctx.fillStyle = COLORS.brown;
    ctx.font = `bold ${isSmall() ? 11 : 13}px Roboto, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Ankunft', shelter.x / 2, 26);
    ctx.fillText('Tierheim', shelter.x + shelter.width / 2, 26);
    ctx.fillText(isSmall() ? 'Zuhause' : 'Neues Zuhause', shelter.x + shelter.width + (shelter.canvasWidth - shelter.x - shelter.width) / 2, 26);

    dogs.forEach(dog => {
        // auf kleinen Bildschirmen kleinere Hunde, damit sie im Heim-Kasten bleiben
        const scale = isSmall() ? 0.7 : 1;
        if (dog.staysLong) drawDog(dog.x, dog.y, 11 * scale, COLORS.brown, COLORS.bordeaux);
        else drawDog(dog.x, dog.y, 9 * scale, COLORS.peach, COLORS.orange);
    });

    if (flash > 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${flash * 0.7})`;
        ctx.fillRect(shelter.x, shelter.y, shelter.width, shelter.height);
    }

    setText('count-bestand', dogs.filter(dog => dog.state !== 'geht').length);
    setText('count-aufnahmen', arrivals);
}

function frame(now) {
    const seconds = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (visible && !REDUCE_MOTION) {
        moveDogs(seconds);
        flash = Math.max(0, flash - seconds * 1.2);
    }

    drawSimulation();
    requestAnimationFrame(frame);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);
requestAnimationFrame(frame);

new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(canvas);

function setHard(value) {
    hardValue = Number(value);
    document.getElementById('hard-fill').style.width = `${hardValue / 50 * 100}%`;   // 50 % = ganzer Balken
    setText('hard-value', `${value} von 100`);

    // Was man gerade sieht, in einem Satz
    const v = Number(value);
    let text = 'Alle finden schnell ein Zuhause. Das Heim bleibt fast leer, obwohl laufend Hunde ankommen.';
    if (v > 0) text = 'Nur wenige bleiben lange. Das Heim bleibt ziemlich leer.';
    if (v >= 20) text = 'Mehr Hunde bleiben lange. Das Heim füllt sich, obwohl nicht mehr Hunde ankommen.';
    if (v >= 35) text = 'Viele bleiben lange. Die Hunde stauen sich im Heim, obwohl gleich viele ankommen wie vorher.';
    setText('hard-text', text);
}


const steps = document.querySelectorAll('.step');

const stepObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const step = entry.target;

        steps.forEach(other => other.classList.toggle('is-active', other === step));
        setHard(step.dataset.hard);

        const mark = step.dataset.mark;
        document.getElementById('pill-bestand').classList.toggle('is-lit', mark === 'bestand' || mark === 'beide');
        document.getElementById('pill-aufnahmen').classList.toggle('is-lit', mark === 'aufnahmen' || mark === 'beide');

        if (step.dataset.foto) flash = 1;
    });
}, { rootMargin: '-45% 0px -45% 0px' });

steps.forEach(step => stepObserver.observe(step));


/* --- Hundebilder --- */

const BREEDS = {
    'mountain-bernese': 'Berner Sennenhund',
    'appenzeller': 'Appenzeller Sennenhund',
    'entlebucher': 'Entlebucher Sennenhund',
    'mix': 'Mischling',
    'chihuahua': 'Chihuahua',
    'pomeranian': 'Zwergspitz',
};

function breedName(url) {
    const slug = (url.split('/breeds/')[1] ?? '').split('/')[0];
    if (BREEDS[slug]) return BREEDS[slug];

    const [breed, sub] = slug.split('-');
    return [sub, breed].filter(Boolean).map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
}

function showDog(polaroid, url) {
    polaroid.querySelector('img').src = url;
    polaroid.querySelector('img').alt = `Symbolbild: ${breedName(url)}`;
    polaroid.querySelector('.breed').textContent = breedName(url);
}

// Polaroids wie ein Karussell: links = vorheriger Hund, Mitte = aktueller, rechts = nächster.
// Breite des Fotostapels: Anteil der Spaltenbreite (--stack-share aus der CSS), höchstens 400 px
const polaroidArea = document.querySelector('.polaroid-area');

function updateStackWidth() {
    const share = parseFloat(getComputedStyle(polaroidArea).getPropertyValue('--stack-share')) || 1;
    const width = Math.min(polaroidArea.clientWidth * share, 400);
    polaroidArea.style.setProperty('--stack-w', `${width}px`);
}

new ResizeObserver(updateStackWidth).observe(polaroidArea);
updateStackWidth();

function setupPolaroids(stack, images) {
    const count = images.length;
    let current = 0;   // Nummer des Hundes in der Mitte
    let busy = false;

    const card = {
        left: stack.querySelector('.polaroid--left'),
        center: stack.querySelector('.polaroid--center'),
        right: stack.querySelector('.polaroid--right'),
    };

    const image = (n) => images[((n % count) + count) % count]['image_dog'];

    function setPosition(element, position) {
        element.classList.remove('polaroid--left', 'polaroid--center', 'polaroid--right');
        element.classList.add(`polaroid--${position}`);
    }

    showDog(card.left, image(current - 1));
    showDog(card.center, image(current));
    showDog(card.right, image(current + 1));

    function turn(direction) {
        if (busy) return;
        busy = true;

        const forward = direction === 'vor';
        const leaving = forward ? card.left : card.right;
        current += forward ? 1 : -1;

        leaving.classList.add(forward ? 'fly-left' : 'fly-right');
        if (forward) {
            setPosition(card.right, 'center');
            setPosition(card.center, 'left');
            [card.left, card.center, card.right] = [card.center, card.right, leaving];
        } else {
            setPosition(card.left, 'center');
            setPosition(card.center, 'right');
            [card.left, card.center, card.right] = [leaving, card.left, card.center];
        }

        setTimeout(() => {
            leaving.classList.add('enter');
            leaving.classList.remove('fly-left', 'fly-right');
            setPosition(leaving, forward ? 'right' : 'left');
            showDog(leaving, image(forward ? current + 1 : current - 1));

            leaving.offsetWidth;   // Browser neu rechnen lassen, damit das Einblenden startet
            leaving.classList.remove('enter');
            busy = false;
        }, REDUCE_MOTION ? 0 : 500);
    }

    // Handy: alle 10 Sekunden automatisch der nächste Hund
    const small = matchMedia('(max-width: 860px)');
    let timer;
    function restartTimer() {
        clearInterval(timer);
        if (small.matches && !REDUCE_MOTION) timer = setInterval(() => turn('vor'), 10000);
    }
    restartTimer();
    small.addEventListener('change', restartTimer);

    // Handy: Hinweis-Blase nach dem Antippen 2 Sekunden zeigen (es gibt dort kein Hovern)
    let noteTimer;
    stack.addEventListener('touchstart', () => {
        stack.parentElement.classList.add('show-note');
        clearTimeout(noteTimer);
        noteTimer = setTimeout(() => stack.parentElement.classList.remove('show-note'), 2000);
    }, { passive: true });

    // Handy: nach links wischen = nächster Hund, nach rechts = vorheriger
    let touchX = null;
    let swiped = false;
    stack.addEventListener('touchstart', (event) => { touchX = event.touches[0].clientX; }, { passive: true });
    stack.addEventListener('touchend', (event) => {
        if (touchX === null) return;
        const dx = event.changedTouches[0].clientX - touchX;
        touchX = null;
        if (Math.abs(dx) < 40) return;
        swiped = true;   // der Klick danach soll nicht nochmals blättern
        turn(dx < 0 ? 'vor' : 'zurück');
        restartTimer();
    });

    stack.addEventListener('click', (event) => {
        if (swiped) {
            swiped = false;
            return;
        }
        const clicked = event.target.closest('.polaroid');
        turn(clicked === card.left ? 'zurück' : 'vor');
        restartTimer();
    });

    stack.addEventListener('keydown', (event) => {
        restartTimer();
        if (event.key === 'ArrowLeft') turn('zurück');
        if (event.key === 'ArrowRight' || event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            turn('vor');
        }
    });
}


/* --- Start: Daten laden, Zahlen, Grafiken, Pfotenspur und Hundebilder einsetzen --- */
try {
    const data = await loadData(ENDPUNKT);

    const december = data.filter(row => row.month === 12);
    const since2018 = december.filter(row => row.year >= 2018);
    const last = december[december.length - 1];

    rows2018 = since2018;
    realChange = Math.round(percentChange(since2018[0].total_dogs_shelter, last.total_dogs_shelter));

    setText('kpi-bestand', formatNumber(last.total_dogs_shelter));
    setText('pin-real', `Tatsächlich: ${formatPercent(realChange)}`);
} catch (error) {
    console.error('Daten konnten nicht geladen werden:', error);
}

updateHeimeText();
setText('kpi-aufnahmen', formatNumber(STS.total[STS.total.length - 1]));   // dieselbe Zahl wie in Grafik 3

// Grafiken neu zeichnen, wenn zwischen schmalem und breitem Bildschirm gewechselt wird
let wasSmall = isSmall();
window.addEventListener('resize', () => {
    if (isSmall() === wasSmall) return;
    wasSmall = isSmall();
    if (Chart.getChart('chart-widerspruch')) drawChart('chart-widerspruch', createWiderspruchChart);
    if (Chart.getChart('chart-heime')) drawChart('chart-heime', createHeimeChart);
    if (Chart.getChart('chart-sts')) drawChart('chart-sts', createStsChart);
});

setupChart('chart-widerspruch', createWiderspruchChart);
setupChart('chart-heime', createHeimeChart);
setupChart('chart-sts', createStsChart);
buildTrail();

try {
    const images = await loadData(`${ENDPUNKT}?dataset=images`);
    setupPolaroids(document.getElementById('polaroids'), images);
} catch (error) {
    console.error('Bilder konnten nicht geladen werden:', error);
}
