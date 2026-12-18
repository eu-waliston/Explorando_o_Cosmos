
/* ══════════════════════════════════════════════════════════════════════
   COSMOS EXPLORER — Sistema de Exploração Espacial Educacional
   ──────────────────────────────────────────────────────────────────────
   ARQUITETURA DE EXPANSÃO:
   Todo o conteúdo é orientado a dados (data-driven). Para adicionar uma
   nova galáxia, basta inserir um objeto em GALAXIES e seus sistemas em
   SYSTEMS. Nenhuma alteração no motor 3D é necessária.
   ══════════════════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────────────────────────
   1. BANCO DE DADOS DO UNIVERSO  (fonte única de verdade)
   ───────────────────────────────────────────────────────────────────── */

const GALAXIES = {
    'milky-way': {
        id: 'milky-way',
        name: 'Via Láctea',
        type: 'Galáxia Espiral Barrada',
        color: 0x8fb4ff,
        position: [0, 0, 0],
        scale: 1,
        stats: {
            'Diâmetro': '100.000 – 120.000 anos-luz',
            'Número de estrelas': '100 – 400 bilhões',
            'Idade': '~13,6 bilhões de anos',
            'Distância do centro galáctico (Sol)': '~26.000 anos-luz'
        },
        description: 'Nossa galáxia natal. Uma espiral barrada gigantesca com quatro braços principais. O Sistema Solar está localizado no Braço de Órion, a cerca de 26 mil anos-luz do centro.',
        facts: [
            'O Sol completa uma volta ao redor do centro galáctico em ~225 milhões de anos — um "ano galáctico".',
            'Existe um buraco negro supermassivo no centro, chamado Sagitário A*, com 4 milhões de massas solares.',
            'A Via Láctea colidirá com Andrômeda em cerca de 4,5 bilhões de anos.'
        ],
        systems: ['solar', 'alpha-centauri']
    },

    'andromeda': {
        id: 'andromeda',
        name: 'Andrômeda (M31)',
        type: 'Galáxia Espiral',
        color: 0xffb08f,
        position: [-900, 120, -650],
        scale: 1.25,
        stats: {
            'Diâmetro': '~220.000 anos-luz',
            'Número de estrelas': '~1 trilhão',
            'Distância da Terra': '~2,5 milhões de anos-luz',
            'Idade': '~10 bilhões de anos'
        },
        description: 'A galáxia espiral mais próxima da Via Láctea e a maior do Grupo Local. É visível a olho nu em noites escuras, na constelação de Andrômeda.',
        facts: [
            'É a galáxia mais distante visível a olho nu da Terra.',
            'Está se aproximando da Via Láctea a ~110 km/s.',
            'Possui cerca de 1 trilhão de estrelas — mais que o dobro da Via Láctea.'
        ],
        systems: []   // ← Espaço reservado para expansão futura
    },

    'triangulum': {
        id: 'triangulum',
        name: 'Triangulum (M33)',
        type: 'Galáxia Espiral',
        color: 0x9ff0d0,
        position: [720, -90, 820],
        scale: 0.65,
        stats: {
            'Diâmetro': '~60.000 anos-luz',
            'Número de estrelas': '~40 bilhões',
            'Distância da Terra': '~2,9 milhões de anos-luz',
            'Idade': '~13 bilhões de anos'
        },
        description: 'A terceira maior galáxia do Grupo Local. É uma galáxia espiral "floculenta", com braços menos definidos que os da Via Láctea.',
        facts: [
            'Pode ser uma galáxia satélite de Andrômeda.',
            'Contém uma das maiores regiões de formação estelar conhecidas: NGC 604.',
            'É muito difícil de observar a olho nu devido ao seu baixo brilho superficial.'
        ],
        systems: []   // ← Espaço reservado para expansão futura
    }
};

/* ── SISTEMAS ESTELARES ──────────────────────────────────────────────── */
const SYSTEMS = {
    'solar': {
        id: 'solar',
        galaxyId: 'milky-way',
        name: 'Sistema Solar',
        starId: 'sol',
        description: 'Nosso lar cósmico: uma estrela anã amarela e oito planetas, além de planetas anões, luas, asteroides e cometas.',
        bodies: ['sol', 'mercurio', 'venus', 'terra', 'marte', 'jupiter', 'saturno', 'urano', 'netuno']
    },
    'alpha-centauri': {
        id: 'alpha-centauri',
        galaxyId: 'milky-way',
        name: 'Sistema Alpha Centauri',
        starId: 'proxima',
        description: 'O sistema estelar mais próximo do Sol, a 4,37 anos-luz. Proxima Centauri é uma anã vermelha que abriga planetas conhecidos.',
        bodies: ['proxima', 'proxima-b', 'proxima-c']
    }
};

/* ── CORPOS CELESTES ─────────────────────────────────────────────────── */
/*  radius  → raio visual (unidades de cena)
    distance→ distância orbital (unidades de cena)
    period  → velocidade orbital relativa
    texture → tipo de textura procedural: 'sun' | 'rocky' | 'earth' | 'gas' | 'ice'
    tilt    → inclinação axial em graus                                       */
const BODIES = {
    /* ───── SISTEMA SOLAR ───── */
    sol: {
        id: 'sol', name: 'Sol', type: 'Estrela — Anã Amarela (G2V)',
        radius: 4.5, distance: 0, period: 0, tilt: 7,
        color: 0xffc93c, texture: 'sun', emissive: 0xffaa00,
        stats: {
            'Diâmetro': '1.392.700 km',
            'Temperatura da superfície': '5.500 °C',
            'Temperatura do núcleo': '~15 milhões °C',
            'Idade': '4,6 bilhões de anos',
            'Composição': '~73% Hidrogênio, ~25% Hélio'
        },
        description: 'A estrela que sustenta a vida na Terra. Produz energia por fusão nuclear, convertendo hidrogênio em hélio em seu núcleo.',
        facts: [
            'Representa 99,86% de toda a massa do Sistema Solar.',
            'Cabem cerca de 1,3 milhão de Terras dentro do Sol.',
            'A luz solar leva 8 minutos e 20 segundos para chegar à Terra.'
        ]
    },
    mercurio: {
        id: 'mercurio', name: 'Mercúrio', type: 'Planeta Rochoso',
        radius: 0.72, distance: 13, period: 0.58, tilt: 0,
        color: 0x9c8f84, texture: 'rocky',
        stats: { 'Diâmetro': '4.879 km', 'Distância do Sol': '57,9 milhões km', 'Ano': '88 dias terrestres', 'Dia': '58,6 dias terrestres', 'Luas': '0' },
        description: 'O menor planeta do Sistema Solar e o mais próximo do Sol. Sua superfície é coberta de crateras, similar à Lua.',
        facts: [
            'Tem as maiores variações de temperatura: de -180 °C a 430 °C.',
            'Um dia em Mercúrio dura mais que um ano!',
            'Seu núcleo de ferro ocupa cerca de 85% do raio do planeta.'
        ]
    },
    venus: {
        id: 'venus', name: 'Vênus', type: 'Planeta Rochoso',
        radius: 1.08, distance: 16, period: 0.42, tilt: 177,
        color: 0xe6c07a, texture: 'rocky', atmosphere: 0xffddaa,
        stats: { 'Diâmetro': '12.104 km', 'Distância do Sol': '108,2 milhões km', 'Ano': '225 dias terrestres', 'Dia': '243 dias terrestres', 'Luas': '0' },
        description: 'O planeta mais quente do Sistema Solar, envolto em uma densa atmosfera de dióxido de carbono que cria um efeito estufa descontrolado.',
        facts: [
            'Gira no sentido oposto ao da maioria dos planetas.',
            'A pressão atmosférica na superfície é 92 vezes maior que a da Terra.',
            'É o objeto mais brilhante do céu depois do Sol e da Lua.'
        ]
    },
    terra: {
        id: 'terra', name: 'Terra', type: 'Planeta Rochoso — Nosso Lar',
        radius: 1.1, distance: 18, period: 0.34, tilt: 23.4,
        color: 0x2e6fd6, texture: 'earth', atmosphere: 0x66aaff,
        moons: [{ name: 'Lua', radius: 0.30, distance: 2.4, period: 1.6, color: 0xbfbfbf }],
        stats: { 'Diâmetro': '12.742 km', 'Distância do Sol': '149,6 milhões km', 'Ano': '365,25 dias', 'Dia': '23h 56min', 'Luas': '1' },
        description: 'O único planeta conhecido a abrigar vida. Possui água líquida em abundância, atmosfera rica em oxigênio e campo magnético protetor.',
        facts: [
            '71% da superfície é coberta por água.',
            'É o único planeta do Sistema Solar com placas tectônicas ativas.',
            'Viaja pelo espaço a cerca de 107.000 km/h ao redor do Sol.'
        ]
    },
    marte: {
        id: 'marte', name: 'Marte', type: 'Planeta Rochoso',
        radius: 0.84, distance: 21, period: 0.26, tilt: 25.2,
        color: 0xc1440e, texture: 'rocky', atmosphere: 0xcc6633,
        moons: [
            { name: 'Fobos', radius: 0.16, distance: 1.9, period: 1.1, color: 0x9a8a7a },
            { name: 'Deimos', radius: 0.12, distance: 2.5, period: 1.5, color: 0x8a7a6a }
        ],
        stats: { 'Diâmetro': '6.779 km', 'Distância do Sol': '227,9 milhões km', 'Ano': '687 dias terrestres', 'Dia': '24h 37min', 'Luas': '2' },
        description: 'O "Planeta Vermelho", assim chamado devido ao óxido de ferro em sua superfície. Abriga o Monte Olimpo, o maior vulcão do Sistema Solar.',
        facts: [
            'O Monte Olimpo tem cerca de 22 km de altura — quase 3 vezes o Monte Everest.',
            'Possui calotas polares de gelo de água e dióxido de carbono.',
            'É o principal alvo das missões de exploração humana.'
        ]
    },
    jupiter: {
        id: 'jupiter', name: 'Júpiter', type: 'Gigante Gasoso',
        radius: 3.27, distance: 36, period: 0.13, tilt: 3.1,
        color: 0xd8a878, texture: 'gas', atmosphere: 0xddbb99,
        moons: [
            { name: 'Io', radius: 0.28, distance: 4.6, period: 1.2, color: 0xffd966 },
            { name: 'Europa', radius: 0.25, distance: 5.4, period: 1.6, color: 0xd9e4f0 },
            { name: 'Ganimedes', radius: 0.40, distance: 6.4, period: 2.1, color: 0xb8a894 },
            { name: 'Calisto', radius: 0.38, distance: 7.5, period: 2.7, color: 0x8a8272 }
        ],
        stats: { 'Diâmetro': '139.820 km', 'Distância do Sol': '778,5 milhões km', 'Ano': '11,86 anos terrestres', 'Dia': '9h 56min', 'Luas': '95' },
        description: 'O maior planeta do Sistema Solar, um gigante gasoso com uma enorme tempestade chamada Grande Mancha Vermelha, que existe há séculos.',
        facts: [
            'Cabem mais de 1.300 Terras dentro de Júpiter.',
            'Gira tão rápido que seu dia dura menos de 10 horas.',
            'Sua lua Europa pode conter um oceano subterrâneo de água líquida.'
        ]
    },
    saturno: {
        id: 'saturno', name: 'Saturno', type: 'Gigante Gasoso',
        radius: 3.02, distance: 48, period: 0.09, tilt: 26.7,
        color: 0xe8d5a3, texture: 'gas', atmosphere: 0xeee0b0, rings: true,
        moons: [
            { name: 'Titã', radius: 0.36, distance: 5.6, period: 2.2, color: 0xd9a04a },
            { name: 'Encélado', radius: 0.18, distance: 4.4, period: 1.4, color: 0xe8f0f8 }
        ],
        stats: { 'Diâmetro': '116.460 km', 'Distância do Sol': '1,43 bilhão km', 'Ano': '29,46 anos terrestres', 'Dia': '10h 42min', 'Luas': '146' },
        description: 'Famoso por seu espetacular sistema de anéis, compostos de bilhões de partículas de gelo e rocha. É o planeta menos denso do Sistema Solar.',
        facts: [
            'Os anéis se estendem por cerca de 282.000 km, mas têm apenas ~10 m de espessura.',
            'Saturno é menos denso que a água — flutuaria em um oceano gigante.',
            'Sua lua Encélado lança gêiseres de água do polo sul.'
        ]
    },
    urano: {
        id: 'urano', name: 'Urano', type: 'Gigante de Gelo',
        radius: 2.05, distance: 67, period: 0.05, tilt: 97.8,
        color: 0x9fe3e8, texture: 'ice', atmosphere: 0xaaeef2,
        stats: { 'Diâmetro': '50.724 km', 'Distância do Sol': '2,87 bilhões km', 'Ano': '84 anos terrestres', 'Dia': '17h 14min', 'Luas': '28' },
        description: 'Um gigante de gelo com uma coloração azul-esverdeada, causada pelo metano em sua atmosfera. Gira "deitado" devido à sua extrema inclinação axial.',
        facts: [
            'Gira de lado, com inclinação de 98° — provavelmente por uma colisão antiga.',
            'Foi o primeiro planeta descoberto com telescópio, em 1781.',
            'Cada polo passa 42 anos na luz e 42 anos na escuridão.'
        ]
    },
    netuno: {
        id: 'netuno', name: 'Netuno', type: 'Gigante de Gelo',
        radius: 2.02, distance: 84, period: 0.03, tilt: 28.3,
        color: 0x3b5fd9, texture: 'ice', atmosphere: 0x5580ff,
        stats: { 'Diâmetro': '49.244 km', 'Distância do Sol': '4,5 bilhões km', 'Ano': '164,8 anos terrestres', 'Dia': '16h 6min', 'Luas': '16' },
        description: 'O planeta mais distante do Sol. Possui os ventos mais rápidos do Sistema Solar, chegando a 2.100 km/h.',
        facts: [
            'Foi descoberto por cálculos matemáticos antes de ser observado.',
            'Leva 165 anos terrestres para completar uma órbita.',
            'Sua lua Tritão orbita no sentido contrário à rotação do planeta.'
        ]
    },

    /* ───── SISTEMA ALPHA CENTAURI ───── */
    proxima: {
        id: 'proxima', name: 'Proxima Centauri', type: 'Estrela — Anã Vermelha (M5.5Ve)',
        radius: 2.0, distance: 0, period: 0, tilt: 0,
        color: 0xff6b4a, texture: 'sun', emissive: 0xff4422,
        stats: {
            'Diâmetro': '~200.000 km',
            'Temperatura da superfície': '~3.000 °C',
            'Distância da Terra': '4,24 anos-luz',
            'Idade': '~4,85 bilhões de anos'
        },
        description: 'A estrela mais próxima do Sol. É uma anã vermelha pequena e fria, mas extremamente ativa, com erupções estelares frequentes.',
        facts: [
            'É invisível a olho nu da Terra devido ao seu baixo brilho.',
            'Sua luminosidade é cerca de 1/600 da luminosidade do Sol.',
            'Ainda permanecerá estável por trilhões de anos.'
        ]
    },
    'proxima-b': {
        id: 'proxima-b', name: 'Proxima Centauri b', type: 'Exoplaneta Rochoso',
        radius: 0.85, distance: 9, period: 0.5, tilt: 0,
        color: 0x9c8f84, texture: 'rocky',
        stats: { 'Massa': '~1,17 massas terrestres', 'Distância da estrela': '~7,5 milhões km', 'Ano': '11,2 dias terrestres', 'Temperatura estimada': '-39 °C' },
        description: 'O exoplaneta mais próximo do Sistema Solar. Está na zona habitável de sua estrela, onde água líquida poderia existir.',
        facts: [
            'Foi descoberto em 2016 pelo Observatório Europeu do Sul.',
            'Está tão perto de sua estrela que provavelmente tem rotação sincronizada.',
            'Um dos principais alvos na busca por vida extraterrestre.'
        ]
    },
    'proxima-c': {
        id: 'proxima-c', name: 'Proxima Centauri c', type: 'Super-Terra / Mini-Netuno',
        radius: 1.05, distance: 15, period: 0.3, tilt: 0,
        color: 0x7a8fd9, texture: 'ice',
        stats: { 'Massa': '~7 massas terrestres', 'Distância da estrela': '~1,5 UA', 'Ano': '~5,2 anos terrestres', 'Temperatura estimada': '-234 °C' },
        description: 'Um planeta gelado muito mais distante de Proxima Centauri. É um mundo frio, fora da zona habitável.',
        facts: [
            'Sua existência foi confirmada em 2020.',
            'É provavelmente um "mini-Netuno" com atmosfera densa de hidrogênio.',
            'Leva mais de 5 anos terrestres para orbitar sua estrela.'
        ]
    }
};

/* ─────────────────────────────────────────────────────────────────────
   2. TEXTURAS PROCEDURAIS (canvas → CanvasTexture)
   ───────────────────────────────────────────────────────────────────── */
const textureCache = {};

function makeCanvas(size) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    return c;
}

function blobs(ctx, size, count, colorFn, rMin, rMax) {
    for (let i = 0; i < count; i++) {
        const x = Math.random() * size, y = Math.random() * size;
        const r = rMin + Math.random() * (rMax - rMin);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        const col = colorFn();
        g.addColorStop(0, col);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
}

function getTexture(kind, colorHex) {
    const key = kind + '_' + colorHex;
    if (textureCache[key]) return textureCache[key];

    const S = 512;
    const c = makeCanvas(S);
    const ctx = c.getContext('2d');
    const base = new THREE.Color(colorHex);
    const hsl = {}; base.getHSL(hsl);

    const css = (l, s, h) => {
        const col = new THREE.Color();
        col.setHSL(h === undefined ? hsl.h : h, s === undefined ? hsl.s : s, l);
        return '#' + col.getHexString();
    };

    if (kind === 'sun') {
        const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
        g.addColorStop(0, css(0.72, 1.0));
        g.addColorStop(0.55, css(0.55, 1.0));
        g.addColorStop(1, css(0.38, 1.0));
        ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
        blobs(ctx, S, 180, () => `hsla(${hsl.h * 360},100%,${70 + Math.random() * 25}%,0.35)`, 8, 40);
        blobs(ctx, S, 90, () => `hsla(${hsl.h * 360 + 15},100%,${45 + Math.random() * 20}%,0.30)`, 12, 55);
    }
    else if (kind === 'gas') {
        // Bandas horizontais
        const bands = 26;
        for (let i = 0; i < bands; i++) {
            const y0 = (i / bands) * S;
            const h = S / bands + 2;
            const l = 0.35 + Math.sin(i * 1.7) * 0.16 + (Math.random() - 0.5) * 0.10;
            ctx.fillStyle = css(l, 0.55 + Math.random() * 0.2);
            ctx.fillRect(0, y0, S, h);
        }
        // Turbulência
        blobs(ctx, S, 140, () => `hsla(${hsl.h * 360},60%,${35 + Math.random() * 35}%,0.22)`, 10, 60);
        // Mancha característica
        blobs(ctx, S, 4, () => 'rgba(200,90,50,0.55)', 25, 60);
    }
    else if (kind === 'earth') {
        // Oceano
        const g = ctx.createLinearGradient(0, 0, 0, S);
        g.addColorStop(0, '#1a4fa8'); g.addColorStop(0.5, '#2e6fd6'); g.addColorStop(1, '#1a4fa8');
        ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
        // Continentes
        blobs(ctx, S, 55, () => `hsl(${90 + Math.random() * 45},${45 + Math.random() * 25}%,${28 + Math.random() * 22}%)`, 18, 75);
        blobs(ctx, S, 30, () => `hsl(${30 + Math.random() * 20},45%,${25 + Math.random() * 15}%)`, 12, 45);
        // Calotas polares
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.fillRect(0, 0, S, S * 0.07); ctx.fillRect(0, S * 0.93, S, S * 0.07);
        // Nuvens
        blobs(ctx, S, 70, () => `rgba(255,255,255,${0.12 + Math.random() * 0.22})`, 15, 65);
    }
    else if (kind === 'ice') {
        const g = ctx.createLinearGradient(0, 0, 0, S);
        g.addColorStop(0, css(0.55));
        g.addColorStop(0.5, css(0.68));
        g.addColorStop(1, css(0.48));
        ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
        blobs(ctx, S, 90, () => `hsla(${hsl.h * 360},70%,${65 + Math.random() * 25}%,0.20)`, 15, 70);
        // Faixas sutis
        for (let i = 0; i < 12; i++) {
            const y = Math.random() * S;
            ctx.fillStyle = `hsla(${hsl.h * 360},60%,${55 + Math.random() * 20}%,0.15)`;
            ctx.fillRect(0, y, S, 4 + Math.random() * 14);
        }
    }
    else { // rocky
        ctx.fillStyle = css(0.38);
        ctx.fillRect(0, 0, S, S);
        blobs(ctx, S, 220, () => `hsla(${hsl.h * 360},${hsl.s * 100}%,${22 + Math.random() * 42}%,0.55)`, 6, 38);
        blobs(ctx, S, 90, () => `hsla(${hsl.h * 360},${hsl.s * 100}%,${12 + Math.random() * 18}%,0.55)`, 4, 22);
        // Crateras
        for (let i = 0; i < 60; i++) {
            const x = Math.random() * S, y = Math.random() * S, r = 3 + Math.random() * 11;
            ctx.strokeStyle = `rgba(0,0,0,0.28)`; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = `rgba(255,255,255,0.08)`;
            ctx.beginPath(); ctx.arc(x - r * 0.18, y - r * 0.18, r * 0.75, 0, Math.PI * 2); ctx.fill();
        }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 8;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    textureCache[key] = tex;
    return tex;
}

/* Glow do Sol */
let glowTex = null;
function getGlowTexture() {
    if (glowTex) return glowTex;
    const c = makeCanvas(256);
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,255,225,1)');
    g.addColorStop(0.18, 'rgba(255,230,140,0.85)');
    g.addColorStop(0.45, 'rgba(255,160,60,0.28)');
    g.addColorStop(1, 'rgba(255,100,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
    glowTex = new THREE.CanvasTexture(c);
    return glowTex;
}

/* ─────────────────────────────────────────────────────────────────────
   3. MOTOR 3D
   ───────────────────────────────────────────────────────────────────── */
class CosmosEngine {
    constructor() {
        this.canvas = document.getElementById('scene');
        this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true });
        this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        this.renderer.setSize(innerWidth, innerHeight);

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 300000);
        this.camera.position.set(0, 60, 120);

        this.controls = new THREE.OrbitControls(this.camera, this.canvas);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.07;
        this.controls.minDistance = 4;
        this.controls.maxDistance = 6000;
        this.controls.target.set(0, 0, 0);

        this.clock = new THREE.Clock();
        this.content = new THREE.Group();
        this.scene.add(this.content);

        this.pickables = [];
        this.updaters = [];
        this.raycaster = new THREE.Raycaster();
        this.pointer = new THREE.Vector2();
        this.fly = null;

        this._addLights();
        this._addStarfield();

        // Input
        this.canvas.addEventListener('pointerdown', e => this._onDown(e));
        this.canvas.addEventListener('pointerup', e => this._onUp(e));
        addEventListener('resize', () => this._resize());

        this.renderer.setAnimationLoop(() => this._loop());
    }

    _addLights() {
        this.scene.add(new THREE.AmbientLight(0x404a6a, 1.1));
        const p = new THREE.PointLight(0xffffff, 1.6, 0, 2);
        p.position.set(0, 0, 0);
        this.scene.add(p);
        const d = new THREE.DirectionalLight(0x8899cc, 0.5);
        d.position.set(120, 200, 160);
        this.scene.add(d);
    }

    _addStarfield() {
        const N = 4000;
        const geo = new THREE.BufferGeometry();
        const pos = new Float32Array(N * 3);
        const col = new Float32Array(N * 3);
        const c = new THREE.Color();
        for (let i = 0; i < N; i++) {
            const r = 8000 + Math.random() * 12000;
            const th = Math.random() * Math.PI * 2;
            const ph = Math.acos(2 * Math.random() - 1);
            pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
            pos[i * 3 + 1] = r * Math.cos(ph);
            pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
            const t = Math.random();
            if (t < 0.15) c.setHSL(0.6, 0.6, 0.85);        // azuladas
            else if (t < 0.30) c.setHSL(0.08, 0.7, 0.85);  // alaranjadas
            else c.setHSL(0, 0, 0.95);
            col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
        }
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        const mat = new THREE.PointsMaterial({
            size: 2.2, sizeAttenuation: false, vertexColors: true,
            transparent: true, opacity: 0.9, depthWrite: false
        });
        this.scene.add(new THREE.Points(geo, mat));
    }

    /* ── Limpeza da cena ── */
    clearContent() {
        this.content.traverse(o => {
            if (o.geometry) o.geometry.dispose();
            if (o.material) {
                const mats = Array.isArray(o.material) ? o.material : [o.material];
                mats.forEach(m => {
                    if (m.map && !Object.values(textureCache).includes(m.map) && m.map !== glowTex) m.map.dispose();
                    m.dispose();
                });
            }
        });
        while (this.content.children.length) this.content.remove(this.content.children[0]);
        this.pickables = [];
        this.updaters = [];
    }

    /* ── Voo suave de câmera ── */
    flyTo(pos, look, dur = 1.1) {
        this.fly = {
            fromPos: this.camera.position.clone(),
            toPos: new THREE.Vector3(...pos),
            fromLook: this.controls.target.clone(),
            toLook: new THREE.Vector3(...look),
            t: 0, dur
        };
    }

    /* ══════════ VIEW: GRUPO LOCAL ══════════ */
    buildLocalGroup(onSelect) {
        this.clearContent();
        Object.values(GALAXIES).forEach(g => {
            const pointBudget = Math.max(2200, Math.floor(110000 / Math.max(1, Object.keys(GALAXIES).length)));
            const gal = this._makeSpiralGalaxy(g.color, 260 * g.scale, pointBudget);
            gal.position.set(...g.position);
            gal.rotation.z = 0.35;
            this.content.add(gal);

            // Colisor invisível
            const hit = new THREE.Mesh(
                new THREE.SphereGeometry(230 * g.scale, 16, 16),
                new THREE.MeshBasicMaterial({ visible: false })
            );
            hit.position.copy(gal.position);
            hit.userData.bodyId = g.id;
            hit.userData.kind = 'galaxy';
            this.content.add(hit);
            this.pickables.push(hit);

            // Rótulo
            const lbl = makeLabel(g.name, '#cfe0ff');
            lbl.position.set(g.position[0], g.position[1] + 260 * g.scale, g.position[2]);
            this.content.add(lbl);

            // Rotação lenta
            this.updaters.push((dt) => { gal.rotation.y += dt * 0.02; });
        });

        this.flyTo([0, 700, 1500], [0, 0, 0], 0.01);
    }

    /* ══════════ VIEW: GALÁXIA ══════════ */
    buildGalaxy(galaxy) {
        this.clearContent();
        const gal = this._makeSpiralGalaxy(galaxy.color, 420, 42000);
        gal.rotation.z = 0.32;
        this.content.add(gal);
        this.updaters.push(dt => { gal.rotation.y += dt * 0.045; });

        // Núcleo brilhante
        const core = new THREE.Mesh(
            new THREE.SphereGeometry(22, 24, 24),
            new THREE.MeshBasicMaterial({ color: 0xfff0c0, transparent: true, opacity: 0.95 })
        );
        this.content.add(core);
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({
            map: getGlowTexture(), color: 0xffdd88, transparent: true,
            blending: THREE.AdditiveBlending, depthWrite: false
        }));
        glow.scale.set(240, 240, 1);
        this.content.add(glow);

        // Marcador do sistema solar
        if (galaxy.id === 'milky-way') {
            const marker = new THREE.Mesh(
                new THREE.SphereGeometry(5, 12, 12),
                new THREE.MeshBasicMaterial({ color: 0x6ea8ff })
            );
            marker.position.set(150, 12, 90);
            marker.userData = { kind: 'system', systemId: 'solar' };
            this.content.add(marker);
            this.pickables.push(marker);
            const ring = new THREE.Mesh(
                new THREE.RingGeometry(11, 14, 32),
                new THREE.MeshBasicMaterial({ color: 0x6ea8ff, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
            );
            ring.position.copy(marker.position);
            ring.rotation.x = Math.PI / 2;
            this.content.add(ring);
            this.updaters.push(dt => {
                ring.lookAt(this.camera.position);
                const s = 1 + Math.sin(performance.now() * 0.003) * 0.18;
                ring.scale.set(s, s, s);
            });
            const lbl = makeLabel('☉ Sistema Solar', '#6ea8ff', 0.9);
            lbl.position.copy(marker.position).add(new THREE.Vector3(0, 34, 0));
            this.content.add(lbl);
        }

        this.flyTo([0, 480, 900], [0, 0, 0], 1.2);
    }

    _makeSpiralGalaxy(colorHex, radius, count) {
        const arms = 4;
        const geo = new THREE.BufferGeometry();
        const pos = new Float32Array(count * 3);
        const col = new Float32Array(count * 3);
        const base = new THREE.Color(colorHex);
        const c = new THREE.Color();

        for (let i = 0; i < count; i++) {
            // Distribuição radial concentrada no centro
            const r = Math.pow(Math.random(), 0.62) * radius;
            const arm = Math.floor(Math.random() * arms);
            const twist = 3.2;
            const angle = (r / radius) * twist + arm * (Math.PI * 2 / arms) + (Math.random() - 0.5) * 0.55;

            const spread = radius * 0.028 * (0.4 + Math.random());
            const x = Math.cos(angle) * r + (Math.random() - 0.5) * spread;
            const z = Math.sin(angle) * r + (Math.random() - 0.5) * spread;
            const y = (Math.random() - 0.5) * radius * 0.055 * (1 - r / radius * 0.7);

            pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;

            // Centro amarelado → braços azulados
            const t = Math.min(1, r / (radius * 0.55));
            c.copy(base).lerp(new THREE.Color(0xffe6a8), (1 - t) * 0.85);
            const bright = 0.65 + Math.random() * 0.5;
            col[i * 3] = c.r * bright; col[i * 3 + 1] = c.g * bright; col[i * 3 + 2] = c.b * bright;
        }

        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(col, 3));

        const mat = new THREE.PointsMaterial({
            size: 3.4, sizeAttenuation: true, vertexColors: true,
            transparent: true, opacity: 0.85, depthWrite: false,
            blending: THREE.AdditiveBlending
        });
        return new THREE.Points(geo, mat);
    }

    /* ══════════ VIEW: SISTEMA ESTELAR ══════════ */
    buildSystem(system, onSelect) {
        this.clearContent();
        const bodies = system.bodies.map(id => BODIES[id]).filter(Boolean);

        bodies.forEach(body => {
            const holder = new THREE.Group();   // pivô de revolução
            this.content.add(holder);

            // ── Corpo principal ──
            const tex = getTexture(body.texture || 'rocky', body.color);
            const mat = new THREE.MeshStandardMaterial({
                map: tex,
                color: 0xffffff,
                roughness: body.type.includes('Estrela') ? 0.5 : 0.85,
                metalness: 0.05,
                emissive: body.emissive ? new THREE.Color(body.emissive) : new THREE.Color(0x000000),
                emissiveIntensity: body.emissive ? 0.9 : 0
            });

            const mesh = new THREE.Mesh(new THREE.SphereGeometry(body.radius, 48, 48), mat);
            mesh.userData.bodyId = body.id;
            mesh.userData.kind = 'body';
            this.pickables.push(mesh);

            // Inclinação axial
            const tiltGroup = new THREE.Group();
            tiltGroup.rotation.z = THREE.MathUtils.degToRad(body.tilt || 0);
            tiltGroup.add(mesh);

            // Posição orbital
            if (body.distance > 0) {
                const posGroup = new THREE.Group();
                posGroup.position.x = body.distance;
                posGroup.add(tiltGroup);
                holder.add(posGroup);
                this._addOrbitLine(body.distance, body.color);
                this.updaters.push(dt => {
                    holder.rotation.y += dt * body.period * 1.6;
                });
            } else {
                holder.add(tiltGroup);
            }

            // Rotação própria
            const spin = 0.15 + Math.random() * 0.25;
            this.updaters.push(dt => { mesh.rotation.y += dt * spin; });

            // ── Anéis (Saturno) ──
            if (body.rings) {
                const ringGeo = new THREE.RingGeometry(body.radius * 1.45, body.radius * 2.35, 96);
                const ringMat = new THREE.MeshBasicMaterial({
                    color: 0xd9c79a, side: THREE.DoubleSide,
                    transparent: true, opacity: 0.55
                });
                const ring = new THREE.Mesh(ringGeo, ringMat);
                ring.rotation.x = Math.PI / 2 - 0.18;
                tiltGroup.add(ring);
                // Anel secundário mais fino
                const r2 = new THREE.Mesh(
                    new THREE.RingGeometry(body.radius * 2.45, body.radius * 2.62, 96),
                    new THREE.MeshBasicMaterial({ color: 0xbfae86, side: THREE.DoubleSide, transparent: true, opacity: 0.35 })
                );
                r2.rotation.x = Math.PI / 2 - 0.18;
                tiltGroup.add(r2);
            }

            // ── Atmosfera (glow suave) ──
            if (body.atmosphere) {
                const atm = new THREE.Mesh(
                    new THREE.SphereGeometry(body.radius * 1.06, 32, 32),
                    new THREE.MeshBasicMaterial({
                        color: body.atmosphere, transparent: true, opacity: 0.13,
                        side: THREE.BackSide, depthWrite: false
                    })
                );
                mesh.add(atm);
            }

            // ── Brilho do Sol ──
            if (body.emissive) {
                const glow = new THREE.Sprite(new THREE.SpriteMaterial({
                    map: getGlowTexture(), color: body.color,
                    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false
                }));
                glow.scale.set(body.radius * 7, body.radius * 7, 1);
                mesh.add(glow);

                const light = new THREE.PointLight(body.color, 2.4, 400, 2);
                this.content.add(light);
            }

            // ── Luas ──
            if (body.moons) {
                body.moons.forEach(m => {
                    const mPivot = new THREE.Group();
                    const parentPos = body.distance > 0
                        ? holder.children[0]   // posGroup
                        : holder;
                    parentPos.add(mPivot);

                    const mMesh = new THREE.Mesh(
                        new THREE.SphereGeometry(m.radius, 20, 20),
                        new THREE.MeshStandardMaterial({
                            color: m.color, roughness: 0.95, metalness: 0.02
                        })
                    );
                    mMesh.position.x = m.distance;
                    mMesh.userData = {
                        kind: 'moon',
                        moonId: m.id || (body.id + ':' + m.name.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/[^a-z0-9]+/g, '-')),
                        parentBodyId: body.id,
                        moon: m
                    };
                    this.pickables.push(mMesh);
                    mPivot.add(mMesh);

                    // Órbita da lua (linha)
                    const pts = [];
                    for (let i = 0; i <= 48; i++) {
                        const a = (i / 48) * Math.PI * 2;
                        pts.push(new THREE.Vector3(Math.cos(a) * m.distance, 0, Math.sin(a) * m.distance));
                    }
                    const orbit = new THREE.Line(
                        new THREE.BufferGeometry().setFromPoints(pts),
                        new THREE.LineBasicMaterial({ color: m.color, transparent: true, opacity: 0.18 })
                    );
                    parentPos.add(orbit);

                    this.updaters.push(dt => { mPivot.rotation.y += dt * m.period * 1.4; });
                });
            }
        });

        // Enquadramento inicial
        const maxD = Math.max(...bodies.map(b => b.distance || 0), 10);
        this.flyTo([maxD * 0.15, maxD * 0.75, maxD * 1.25], [0, 0, 0], 1.3);
    }

    _addOrbitLine(radius, color) {
        const pts = [];
        const seg = 128;
        for (let i = 0; i <= seg; i++) {
            const a = (i / seg) * Math.PI * 2;
            pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
        }
        const line = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(pts),
            new THREE.LineBasicMaterial({
                color: color, transparent: true, opacity: 0.22, depthWrite: false
            })
        );
        this.content.add(line);
    }

    /* ── Picking ── */
    _onDown(e) {
        this._downX = e.clientX; this._downY = e.clientY;
    }
    _onUp(e) {
        if (Math.hypot(e.clientX - this._downX, e.clientY - this._downY) > 6) return;
        const rect = this.canvas.getBoundingClientRect();
        this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hits = this.raycaster.intersectObjects(this.pickables, false);
        if (hits.length) {
            const o = hits[0].object;
            if (this.onPick) this.onPick(o.userData);
        }
    }

    _resize() {
        this.camera.aspect = innerWidth / innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(innerWidth, innerHeight);
    }

    _loop() {
        const dt = Math.min(this.clock.getDelta(), 0.06);
        if (document.hidden) return;

        // Voo suave
        if (this.fly) {
            this.fly.t += dt;
            const k = Math.min(1, this.fly.t / this.fly.dur);
            const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
            this.camera.position.lerpVectors(this.fly.fromPos, this.fly.toPos, e);
            this.controls.target.lerpVectors(this.fly.fromLook, this.fly.toLook, e);
            if (k >= 1) this.fly = null;
        }

        this.updaters.forEach(fn => fn(dt));
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
}

/* Rótulo em sprite */
function makeLabel(text, color = '#cfe0ff', scaleMul = 1) {
    const S = 512;
    const c = makeCanvas(S);
    const ctx = c.getContext('2d');
    ctx.font = 'bold 68px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.9)';
    ctx.shadowBlur = 18;
    ctx.fillStyle = color;
    ctx.fillText(text, S / 2, S / 2);
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false });
    const sprite = new THREE.Sprite(mat);
    const w = 150 * scaleMul;
    sprite.scale.set(w, w * 0.5, 1);
    return sprite;
}

/* ─────────────────────────────────────────────────────────────────────
   4. APLICAÇÃO / INTERFACE
   ───────────────────────────────────────────────────────────────────── */
const engine = new CosmosEngine();

const state = {
    view: 'home',        // 'home' | 'galaxy' | 'system'
    galaxyId: null,
    systemId: null,
    bodyId: null
};

const $ = id => document.getElementById(id);

/* ══════════ NAVEGAÇÃO ══════════ */
function goHome() {
    state.view = 'home'; state.galaxyId = null; state.systemId = null; state.bodyId = null; state.moonId = null;
    closeInfo();
    engine.buildLocalGroup();
    engine.onPick = (u) => { if (u.kind === 'galaxy') goGalaxy(u.bodyId); };
    renderNav(); renderBreadcrumb();
}

function goGalaxy(galaxyId) {
    const g = GALAXIES[galaxyId];
    if (!g) return;
    state.view = 'galaxy'; state.galaxyId = galaxyId; state.systemId = null; state.bodyId = null; state.moonId = null;
    closeInfo();
    engine.buildGalaxy(g);
    engine.onPick = (u) => {
        if (u.kind === 'system' && SYSTEMS[u.systemId]) goSystem(u.systemId);
        else if (u.kind === 'galaxy' && GALAXIES[u.bodyId]) goGalaxy(u.bodyId);
    };
    renderNav(); renderBreadcrumb();
}

function goSystem(systemId) {
    const s = SYSTEMS[systemId];
    if (!s) return;
    state.view = 'system'; state.galaxyId = s.galaxyId; state.systemId = systemId; state.bodyId = null; state.moonId = null;
    engine.buildSystem(s);
    engine.onPick = (u) => {
        if (u.kind === 'body') selectBody(u.bodyId);
        else if (u.kind === 'moon') selectMoon(u.moonId, u.parentBodyId, u.moon);
    };
    renderNav(); renderBreadcrumb();
}

/* ══════════ SELECIONAR CORPO ══════════ */
function selectBody(bodyId) {
    const b = BODIES[bodyId];
    if (!b) return;
    state.bodyId = bodyId;
    state.moonId = null;
    showInfo(b);
    renderNav();
    renderBreadcrumb();

    // Foco suave da câmera no corpo
    const target = engine.pickables.find(m => m.userData.bodyId === bodyId);
    if (target) {
        const wp = new THREE.Vector3();
        target.getWorldPosition(wp);
        const r = b.radius || 1;
        engine.flyTo([wp.x + r * 3.2, wp.y + r * 2.2, wp.z + r * 4.0], [wp.x, wp.y, wp.z], 0.9);
    }
}

/* ══════════ PAINEL DE INFORMAÇÕES ══════════ */
function showInfo(body) {
    const el = $('info-content');
    const statsHtml = Object.entries(body.stats || {}).map(([k, v]) =>
        `<div class="stat"><div class="k">${k}</div><div class="v">${v}</div></div>`
    ).join('');

    const factsHtml = (body.facts || []).map(f => `<div class="fact">${f}</div>`).join('');
    const qualityHtml = body.dataQuality ? `<div class="data-quality" data-status="${body.dataQuality.status || 'approximate'}"><strong>Confiabilidade dos dados:</strong> ${body.dataQuality.status || 'aproximada'}<p>${body.dataQuality.note || ''}</p></div>` : '';
    const sourcesHtml = (body.sources || []).map(source =>
        `<a class="source-link" href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label || 'Fonte científica'} ↗</a>`
    ).join('');

    el.innerHTML = `
    <div class="info-title">${body.name}</div>
    <div class="info-type">${body.type}</div>
    <div class="info-desc">${body.description}</div>
    ${statsHtml ? `<div class="info-stats">${statsHtml}</div>` : ''}
    ${factsHtml ? `<div class="facts-title">Curiosidades</div>${factsHtml}` : ''}
    ${qualityHtml}
    ${sourcesHtml ? `<div class="facts-title">Fontes científicas</div><div class="source-list">${sourcesHtml}</div>` : ''}
  `;
    $('infopanel').classList.add('open');
}

function showGalaxyInfo(g) {
    const statsHtml = Object.entries(g.stats || {}).map(([k, v]) =>
        `<div class="stat"><div class="k">${k}</div><div class="v">${v}</div></div>`
    ).join('');
    const factsHtml = (g.facts || []).map(f => `<div class="fact">${f}</div>`).join('');
    const qualityHtml = g.dataQuality ? `<div class="data-quality" data-status="${g.dataQuality.status || 'approximate'}"><strong>Confiabilidade dos dados:</strong> ${g.dataQuality.status || 'aproximada'}<p>${g.dataQuality.note || ''}</p></div>` : '';
    const sourcesHtml = (g.sources || []).map(source =>
        `<a class="source-link" href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label || 'Fonte científica'} ↗</a>`
    ).join('');

    $('info-content').innerHTML = `
    <div class="info-title">${g.name}</div>
    <div class="info-type">${g.type}</div>
    <div class="info-desc">${g.description}</div>
    <div class="info-stats">${statsHtml}</div>
    ${factsHtml ? `<div class="facts-title">Curiosidades</div>${factsHtml}` : ''}
    ${qualityHtml}
    ${sourcesHtml ? `<div class="facts-title">Fontes científicas</div><div class="source-list">${sourcesHtml}</div>` : ''}
  `;
    $('infopanel').classList.add('open');
}

function closeInfo() {
    $('infopanel').classList.remove('open');
    state.bodyId = null;
    state.moonId = null;
}

/* ══════════ RENDERIZAÇÃO DA NAVEGAÇÃO ══════════ */
function renderNav() {
    const title = $('sidebar-title');
    const tree = $('nav-tree');
    tree.innerHTML = '';

    if (state.view === 'home') {
        title.textContent = 'Grupo Local';
        Object.values(GALAXIES).forEach(g => {
            const item = document.createElement('div');
            item.className = 'nav-item';
            item.innerHTML = `
        <span class="dot" style="background:#${g.color.toString(16).padStart(6, '0')}"></span>
        <span class="label">${g.name}<span class="sub">${g.type}</span></span>
      `;
            item.onclick = () => goGalaxy(g.id);
            tree.appendChild(item);
        });
        const hint = document.createElement('div');
        hint.className = 'nav-hint';
        hint.innerHTML = '🌠 Clique em uma galáxia para explorá-la. <br><br>Novas galáxias podem ser adicionadas a qualquer momento.';
        tree.appendChild(hint);
        return;
    }

    if (state.view === 'galaxy') {
        const g = GALAXIES[state.galaxyId];
        title.textContent = g.name;
        if (!g.systems.length) {
            const hint = document.createElement('div');
            hint.className = 'nav-hint';
            hint.innerHTML = '🚀 <b>Em expansão</b><br><br>Este sistema está pronto para receber novos sistemas estelares. Basta adicioná-los ao banco de dados.';
            tree.appendChild(hint);
        } else {
            g.systems.forEach(sid => {
                const s = SYSTEMS[sid];
                const item = document.createElement('div');
                item.className = 'nav-item' + (state.systemId === sid ? ' active' : '');
                const star = BODIES[s.starId];
                const col = star ? star.color.toString(16).padStart(6, '0') : 'ffffff';
                item.innerHTML = `
          <span class="dot" style="background:#${col}"></span>
          <span class="label">${s.name}<span class="sub">${s.bodies.length} corpos</span></span>
        `;
                item.onclick = () => goSystem(sid);
                tree.appendChild(item);
            });
        }
        // Botão voltar
        const back = document.createElement('div');
        back.className = 'nav-item';
        back.innerHTML = `<span class="dot" style="background:#8b96b8"></span><span class="label">← Grupo Local</span>`;
        back.onclick = goHome;
        tree.appendChild(back);
        return;
    }

    if (state.view === 'system') {
        const s = SYSTEMS[state.systemId];
        title.textContent = s.name;
        s.bodies.forEach(bid => {
            const b = BODIES[bid];
            const item = document.createElement('div');
            item.className = 'nav-item' + (state.bodyId === bid ? ' active' : '');
            const col = b.color.toString(16).padStart(6, '0');
            item.innerHTML = `
        <span class="dot" style="background:#${col}"></span>
        <span class="label">${b.name}<span class="sub">${b.type}</span></span>
      `;
            item.onclick = () => selectBody(bid);
            tree.appendChild(item);
            (b.moons || []).forEach(moon => {
                const moonItem = document.createElement('button');
                moonItem.type = 'button';
                moonItem.className = 'nav-item nav-moon' + (state.moonId && state.moonId.endsWith(moon.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')) ? ' active' : '');
                moonItem.innerHTML = '<span class="dot" style="background:#aebbd0"></span><span class="label">↳ ' + moon.name + '<span class="sub">Lua de ' + b.name + '</span></span>';
                moonItem.onclick = () => selectMoon(moon.id || (b.id + ':' + moon.name.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/[^a-z0-9]+/g, '-')), b.id, moon);
                tree.appendChild(moonItem);
            });
        });
        const back = document.createElement('div');
        back.className = 'nav-item';
        back.innerHTML = `<span class="dot" style="background:#8b96b8"></span><span class="label">← ${GALAXIES[state.galaxyId].name}</span>`;
        back.onclick = () => goGalaxy(state.galaxyId);
        tree.appendChild(back);
    }
}

/* ══════════ BREADCRUMB ══════════ */
function renderBreadcrumb() {
    const bc = $('breadcrumb');
    bc.innerHTML = '';
    const parts = [];

    parts.push({ label: 'Grupo Local', action: goHome });

    if (state.galaxyId) {
        const g = GALAXIES[state.galaxyId];
        parts.push({ label: g.name, action: () => goGalaxy(g.id) });
    }
    if (state.systemId) {
        const s = SYSTEMS[state.systemId];
        parts.push({ label: s.name, action: () => goSystem(s.id) });
    }
    if (state.bodyId) {
        parts.push({ label: BODIES[state.bodyId].name, action: null });
    }
    if (state.moonId) {
        const moon = Object.values(BODIES).flatMap(body => (body.moons || []).map(item => ({ ...item, parentBodyId: body.id })))
            .find(item => item.id === state.moonId || (item.parentBodyId + ':' + item.name.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/[^a-z0-9]+/g, '-')) === state.moonId);
        if (moon) parts.push({ label: moon.name, action: null });
    }

    parts.forEach((p, i) => {
        if (i > 0) {
            const sep = document.createElement('span');
            sep.className = 'sep'; sep.textContent = '›';
            bc.appendChild(sep);
        }
        if (p.action && i < parts.length - 1) {
            const btn = document.createElement('button');
            btn.textContent = p.label;
            btn.onclick = p.action;
            bc.appendChild(btn);
        } else {
            const span = document.createElement('span');
            span.className = 'current';
            span.textContent = p.label;
            bc.appendChild(span);
        }
    });
}

/* ══════════ QUIZ ══════════ */
const QUIZ = [
    {
        q: 'Qual é o maior planeta do Sistema Solar?',
        options: ['Saturno', 'Júpiter', 'Netuno', 'Terra'],
        answer: 1,
        explain: 'Júpiter é o maior planeta — seu diâmetro é cerca de 11 vezes o da Terra, e cabem mais de 1.300 Terras dentro dele.'
    },
    {
        q: 'Qual planeta é conhecido como o "Planeta Vermelho"?',
        options: ['Vênus', 'Mercúrio', 'Marte', 'Urano'],
        answer: 2,
        explain: 'Marte tem essa cor por causa do óxido de ferro (ferrugem) em sua superfície.'
    },
    {
        q: 'Aproximadamente quanto tempo a luz do Sol leva para chegar à Terra?',
        options: ['8 minutos e 20 segundos', '1 hora', '8 segundos', '24 horas'],
        answer: 0,
        explain: 'A luz viaja a 300.000 km/s e a distância Terra–Sol é de ~150 milhões de km, resultando em ~8min20s.'
    },
    {
        q: 'Qual é a estrela mais próxima do Sol?',
        options: ['Alpha Centauri A', 'Próxima Centauri', 'Sirius', 'Betelgeuse'],
        answer: 1,
        explain: 'Próxima Centauri é uma anã vermelha a 4,24 anos-luz do Sol — a estrela mais próxima conhecida.'
    },
    {
        q: 'Qual é o nome da nossa galáxia?',
        options: ['Andrômeda', 'Triangulum', 'Via Láctea', 'Sombrero'],
        answer: 2,
        explain: 'A Via Láctea é uma galáxia espiral barrada que abriga o Sistema Solar, a cerca de 26 mil anos-luz do centro.'
    },
    {
        q: 'Qual planeta gira "deitado" devido à sua inclinação axial extrema?',
        options: ['Netuno', 'Urano', 'Saturno', 'Vênus'],
        answer: 1,
        explain: 'Urano tem inclinação de ~98°, provavelmente causada por uma colisão antiga com outro corpo celeste.'
    }
];

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function openQuiz() {
    quizIndex = 0; quizScore = 0; quizAnswered = false;
    $('modal').classList.add('open');
    renderQuiz();
}

function renderQuiz() {
    const card = $('modal-card');
    if (quizIndex >= QUIZ.length) {
        if (window.Cosmos && window.Cosmos.progress) window.Cosmos.progress.recordQuiz({ score: quizScore, total: QUIZ.length });
        card.innerHTML = `
      <h3>🎉 Desafio concluído!</h3>
      <p class="q-sub">Você acertou ${quizScore} de ${QUIZ.length} perguntas.</p>
      <div class="q-feedback" style="border-left-color:#50dc8c">
        ${quizScore === QUIZ.length ? 'Perfeito! Você é um verdadeiro astrônomo! 🌟' :
                quizScore >= QUIZ.length * 0.6 ? 'Muito bom! Continue explorando o cosmos. 🚀' :
                    'Continue estudando — o universo tem muito a revelar! 🔭'}
      </div>
      <button class="btn-primary" onclick="closeQuiz()">Explorar mais</button>
    `;
        return;
    }

    const item = QUIZ[quizIndex];
    quizAnswered = false;

    card.innerHTML = `
    <div class="q-progress">Pergunta ${quizIndex + 1} de ${QUIZ.length}</div>
    <h3>${item.q}</h3>
    <div style="height:18px"></div>
    ${item.options.map((o, i) =>
        `<button class="q-option" data-i="${i}">${o}</button>`
    ).join('')}
    <div id="q-feedback-slot"></div>
  `;

    card.querySelectorAll('.q-option').forEach(btn => {
        btn.onclick = () => answerQuiz(parseInt(btn.dataset.i), btn);
    });
}

function answerQuiz(i, btn) {
    if (quizAnswered) return;
    quizAnswered = true;
    const item = QUIZ[quizIndex];
    const card = $('modal-card');
    const opts = card.querySelectorAll('.q-option');

    opts.forEach((b, idx) => {
        b.style.cursor = 'default';
        if (idx === item.answer) b.classList.add('correct');
        else if (idx === i) b.classList.add('wrong');
    });

    if (i === item.answer) quizScore++;

    const slot = $('q-feedback-slot');
    slot.innerHTML = `
    <div class="q-feedback">${i === item.answer ? '✅ Correto! ' : '❌ Não foi dessa vez. '}${item.explain}</div>
    <button class="btn-primary" id="q-next">${quizIndex < QUIZ.length - 1 ? 'Próxima pergunta →' : 'Ver resultado'}</button>
  `;
    $('q-next').onclick = () => { quizIndex++; renderQuiz(); };
}

function closeQuiz() {
    $('modal').classList.remove('open');
}

/* ══════════ EVENTOS GLOBAIS ══════════ */
$('info-close').onclick = closeInfo;
$('quizbtn').onclick = openQuiz;
$('modal').onclick = e => { if (e.target.id === 'modal') closeQuiz(); };
addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeInfo(); closeQuiz(); }
});

/* ══════════ INICIALIZAÇÃO ══════════ */
function init() {
    goHome();
    renderBreadcrumb();
    // Esconde loading após o primeiro frame
    requestAnimationFrame(() => {
        setTimeout(() => {
            $('loading').classList.add('hide');
            setTimeout(() => $('loading').style.display = 'none', 600);
        }, 400);
    });
}

init();

/* Exposição para expansão / debug */
window.Cosmos = { GALAXIES, SYSTEMS, BODIES, engine, state, goHome, goGalaxy, goSystem, selectBody, renderNav, renderBreadcrumb, QUIZ, textureCache, getGlowTexture };
