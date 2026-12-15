#!/usr/bin/env node
/**
 * ViMag — Export Catalog (PDF) generator
 *
 * Reads the product list straight from js/main.js (single source of truth),
 * lays it out as an A4 brochure in the website's emerald / gold theme, and
 * prints it to PDF with headless Google Chrome.
 *
 *   node tools/build-catalog.mjs
 *
 * Output: assets/ViMag-Export-Catalog.pdf
 *
 * Needs: macOS (uses `sips` to shrink photos), Google Chrome, internet access
 * for the Google Fonts the site uses (Plus Jakarta Sans + Inter).
 * Override the browser with CHROME=/path/to/chrome.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_PDF = path.join(ROOT, 'assets', 'ViMag-Export-Catalog.pdf');
const CHROME =
  process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

/* ----------------------------------------------------------------------------
   1. Load product data from js/main.js
   -------------------------------------------------------------------------- */
const mainSrc = fs.readFileSync(path.join(ROOT, 'js', 'main.js'), 'utf8');
const dataStart = mainSrc.indexOf('const CATEGORY_LABELS');
const dataEnd = mainSrc.indexOf('// DOM References');
if (dataStart < 0 || dataEnd < 0) throw new Error('Could not locate product data in js/main.js');
const { CATEGORY_LABELS, PRODUCTS } = new Function(
  `${mainSrc.slice(dataStart, dataEnd)}; return { CATEGORY_LABELS, PRODUCTS };`
)();

const CATEGORY_ORDER = Object.keys(CATEGORY_LABELS);

/* ----------------------------------------------------------------------------
   2. Work folder + web-sized photos (keeps the PDF small enough to email)
   -------------------------------------------------------------------------- */
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'vimag-catalog-'));
const IMG = path.join(WORK, 'img');
fs.mkdirSync(IMG);
fs.copyFileSync(path.join(ROOT, 'assets', 'logo.svg'), path.join(WORK, 'logo.svg'));

function shrink(src, dest, px, quality) {
  const r = spawnSync(
    'sips',
    ['-Z', String(px), '-s', 'format', 'jpeg', '-s', 'formatOptions', String(quality), src, '--out', dest],
    { stdio: 'ignore' }
  );
  if (r.status !== 0) throw new Error(`sips failed for ${src}`);
}

for (const p of PRODUCTS) {
  p.images.forEach((url, i) => {
    const rel = url.split('?')[0]; // drop the cache-busting ?v=… suffix
    const big = i === 0;
    shrink(path.join(ROOT, rel), path.join(IMG, `${p.id}-${i + 1}.jpg`), big ? 900 : 480, big ? 62 : 56);
  });
}
const img = (p, n) => `img/${p.id}-${n}.jpg`;

/* ----------------------------------------------------------------------------
   3. Helpers + page templates
   -------------------------------------------------------------------------- */
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const EMAIL = 'exports@vimagglobaltrade.com';
const FIRST_PRODUCT_PAGE = 4;
const pageOf = (p) => FIRST_PRODUCT_PAGE + PRODUCTS.indexOf(p);
const TOTAL_PAGES = FIRST_PRODUCT_PAGE + PRODUCTS.length + 1; // + packaging page, + contact page
const PACKAGING_PAGE = FIRST_PRODUCT_PAGE + PRODUCTS.length;

const pageHeader = (label) => `
  <header class="ph">
    <div class="ph-brand">
      <img src="logo.svg" alt="" />
      <div><b>ViMag</b><span>GLOBAL TRADE</span></div>
    </div>
    <span class="ph-label">${esc(label)}</span>
  </header>`;

const pageFooter = (n) => `
  <footer class="pf">
    <span>${EMAIL} &nbsp;•&nbsp; Rajkot &amp; Mahuva, Gujarat, India &nbsp;•&nbsp; Mundra Port (INMUN1)</span>
    <span class="pf-num">${String(n).padStart(2, '0')} / ${TOTAL_PAGES}</span>
  </footer>`;

const cover = () => {
  const mosaic = ['turmeric-haldi', 'dehydrated-garlic-powder', 'cumin-seeds-jeera', 'red-chilli', 'dehydrated-white-onion', 'dehydrated-vegetables']
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);
  return `
  <section class="page cover">
    <div class="cover-glow"></div>
    <div class="cover-top">
      <img src="logo.svg" alt="" class="cover-logo" />
      <div class="cover-brand"><b>ViMag</b><span>GLOBAL TRADE</span></div>
    </div>
    <div class="cover-main">
      <div class="eyebrow-badge"><i></i>GUJARAT AGRO &amp; SPICE EXPORT DESK • MUNDRA PORT (INMUN1)</div>
      <h1>Farm-Direct <em>Indian Dehydrated Ingredients</em>, Spices &amp; Fresh Produce.</h1>
      <p class="cover-sub">Sourced directly from Mahuva’s dehydration belt and Gujarat’s premier spice clusters with pre-shipment NABL lab verification and seamless FCL/LCL global dispatch.</p>
      <div class="cover-title-row">
        <span class="cover-rule"></span>
        <span class="cover-title">EXPORT PRODUCT CATALOG 2026</span>
      </div>
    </div>
    <div class="cover-mosaic">
      ${mosaic.map((p) => `<div style="background-image:url('${img(p, 1)}')"></div>`).join('')}
    </div>
    <div class="cover-foot">
      <span>100% Natural • No Preservatives • No Artificial Colors • Export-Grade Processing</span>
      <span>${EMAIL}</span>
    </div>
  </section>`;
};

const about = () => `
  <section class="page">
    ${pageHeader('Company Overview')}
    <div class="body">
      <span class="eyebrow">WHY VIMAG</span>
      <h2 class="h2">Built for International Food Processors, Spice Packers &amp; Importers</h2>
      <p class="lead">ViMag Global Trade exports farm-direct Indian dehydrated onion and garlic, whole and ground spices, and fresh produce from Mahuva and Gujarat via Mundra Port (INMUN1).</p>

      <div class="trust-grid">
        <div class="trust"><b>5 Product Verticals</b><span>${PRODUCTS.length} Export-Ready Lines</span></div>
        <div class="trust"><b>Mahuva &amp; Gujarat Belt</b><span>Direct Processor Origin</span></div>
        <div class="trust"><b>Mundra Port (INMUN1)</b><span>FOB, CIF &amp; CFR Execution</span></div>
        <div class="trust"><b>LCL &amp; 20ft/40ft FCL</b><span>Dry &amp; Reefer Containers</span></div>
      </div>

      <span class="eyebrow" style="margin-top:9mm">QUALITY &amp; EXECUTION</span>
      <h2 class="h2">How We Deliver</h2>
      <div class="steps">
        ${[
          ['01', 'Audited Origin Sourcing', 'Direct procurement from vetted Mahuva dehydration plants and premier Gujarat spice belts for consistent crop traceability.'],
          ['02', 'Independent Lab Verification', 'Pre-shipment NABL-accredited COA covering moisture content, microbiological profile, ash values, and heavy metals.'],
          ['03', 'Moisture-Lock Packaging', 'Export packing in 25 kg LDPE-lined bags, heavy-duty corrugated cartons, and ventilated mesh bags tailored to transit conditions.'],
          ['04', 'Port-to-Port Execution', 'Supervised container stuffing, export documentation, phytosanitary clearance, and timely vessel dispatch via Mundra Port (INMUN1).']
        ]
          .map(([n, t, c]) => `<div class="step"><em>${n}</em><h3>${t}</h3><p>${c}</p></div>`)
          .join('')}
      </div>

      <div class="purity"><b>ViMag Processing Standard:</b> 100% Natural • No Preservatives • No Artificial Colors • Export-Grade Processing.</div>
    </div>
    ${pageFooter(2)}
  </section>`;

const contents = () => `
  <section class="page">
    ${pageHeader('Contents')}
    <div class="body">
      <span class="eyebrow">EXPORT PORTFOLIO</span>
      <h2 class="h2">B2B Agro &amp; Food-Ingredient Catalog</h2>
      <p class="lead">Review available mesh sizes, varieties, HS codes, and bulk packaging options. All commercial terms are quoted on request (FOB Mundra / CIF / CFR).</p>
      ${CATEGORY_ORDER.map((cat) => {
        const items = PRODUCTS.filter((p) => p.category === cat);
        return `
        <div class="toc-group">
          <h3>${esc(CATEGORY_LABELS[cat])} <span>${items.length}</span></h3>
          ${items
            .map(
              (p) => `<div class="toc-row"><span class="toc-name">${esc(p.title)}</span><span class="toc-hs">${esc(p.hsCode)}</span><i></i><span class="toc-pg">${String(pageOf(p)).padStart(2, '0')}</span></div>`
            )
            .join('')}
        </div>`;
      }).join('')}
      <div class="toc-group">
        <h3>Logistics &amp; Contact</h3>
        <div class="toc-row"><span class="toc-name">Export Packaging &amp; Global Reach</span><span class="toc-hs"></span><i></i><span class="toc-pg">${PACKAGING_PAGE}</span></div>
        <div class="toc-row"><span class="toc-name">Request Spec Sheets &amp; Quotations</span><span class="toc-hs"></span><i></i><span class="toc-pg">${TOTAL_PAGES}</span></div>
      </div>
    </div>
    ${pageFooter(3)}
  </section>`;

const productPage = (p) => `
  <section class="page">
    ${pageHeader(CATEGORY_LABELS[p.category])}
    <div class="body prod">
      <div class="prod-top">
        <div class="prod-main" style="background-image:url('${img(p, 1)}')"></div>
        <div class="prod-intro">
          <span class="origin">${esc(p.origin)}</span>
          <h1>${esc(p.title)}</h1>
          <div class="badges"><span class="badge gold">${esc(CATEGORY_LABELS[p.category])}</span><span class="badge dark">${esc(p.hsCode)}</span></div>
          <p>${esc(p.highlight)}</p>
          <div class="pack-box">
            <h4>Standard Export Packaging</h4>
            <p class="pack">${esc(p.packaging)}</p>
          </div>
        </div>
      </div>

      <div class="thumbs">
        ${[2, 3, 4, 5].map((n) => `<div style="background-image:url('${img(p, n)}')"></div>`).join('')}
      </div>

      <div class="forms">
        <h4>Available Forms &amp; Varieties</h4>
        <div class="chips">${p.allForms.map((f) => `<span class="chip">${esc(f)}</span>`).join('')}</div>
      </div>

      <div class="commercial">
        <div><span>COMMERCIAL TERMS</span><b>Price on Request / Request FOB &amp; CIF Quote</b><small>${EMAIL}</small></div>
        <em>NABL COA Available</em>
      </div>
    </div>
    ${pageFooter(pageOf(p))}
  </section>`;

const packaging = () => `
  <section class="page">
    ${pageHeader('Packaging & Global Reach')}
    <div class="body">
      <span class="eyebrow">EXPORT PACKAGING</span>
      <h2 class="h2">Built to Preserve Aroma, Crunch &amp; Shelf Stability</h2>
      <p class="lead">Every shipment is packed to protect low-moisture dehydrated ingredients, aromatic spices, and fresh produce across ocean and air freight corridors.</p>
      <div class="spec-list">
        ${[
          ['Dehydrated Onion, Garlic & Vegetables', '20 kg / 25 kg multi-ply kraft paper or PP bags with heat-sealed food-grade LDPE inner liner, or heavy-duty export cartons.'],
          ['Whole & Ground Indian Spices', '25 kg / 50 kg laminated PP / kraft bags, jute-lined sacks, or moisture-barrier bulk packs with batch traceability labels.'],
          ['Fresh Onion, Garlic & Produce', '5 kg / 10 kg / 20 kg / 25 kg ventilated red/white mesh bags and export-grade corrugated reefer cartons.'],
          ['Custom Private Label & OEM Packing', 'Custom bag weights, buyer branding, palletization, and fumigation certificates arranged to destination specifications.']
        ]
          .map(([t, c]) => `<div class="spec"><i></i><div><b>${esc(t)}</b><span>${esc(c)}</span></div></div>`)
          .join('')}
      </div>

      <div class="reach">
        <span class="eyebrow gold">GLOBAL REACH &amp; LOGISTICS</span>
        <h2 class="h2 light">Serving Food Manufacturers &amp; Importers Worldwide</h2>
        <p class="lead light">Flexible container loads dispatched from Mundra Port (INMUN1) and major Indian air-cargo gateways with transparent pre-shipment documentation.</p>
        <h5>Key Destination Markets</h5>
        <div class="pills">${['UAE & GCC', 'Southeast Asia', 'Europe', 'North America', 'Africa'].map((m) => `<span>${esc(m)}</span>`).join('')}</div>
        <h5>Supported Incoterms</h5>
        <div class="incoterms">
          <div><b>FOB Mundra</b><span>Port-Loaded (INMUN1)</span></div>
          <div><b>CIF</b><span>Cost, Insurance &amp; Freight</span></div>
          <div><b>CFR</b><span>Cost &amp; Freight</span></div>
        </div>
        <p class="reach-note">Supporting LCL trial pallets, 20ft FCL, 40ft HC, and temperature-controlled reefer loads.</p>
      </div>
    </div>
    ${pageFooter(PACKAGING_PAGE)}
  </section>`;

const contact = () => `
  <section class="page back">
    <div class="cover-glow"></div>
    <div class="back-inner">
      <div class="back-brand">
        <img src="logo.svg" alt="" class="cover-logo" />
        <div class="cover-brand"><b>ViMag</b><span>GLOBAL TRADE</span></div>
      </div>
      <span class="eyebrow gold" style="display:block;margin-top:22mm">EXPORT TRADE DESK</span>
      <h2 class="back-title">Request Spec Sheets &amp; FOB / CIF Quotations</h2>
      <p class="back-lead">Share your target product, mesh/size grade, packaging preference, and destination port. Our Gujarat export desk responds with technical specifications and shipment schedules.</p>

      <div class="back-cards">
        <div><span>SOURCING &amp; EXPORT DESK</span><b>Rajkot &amp; Mahuva, Gujarat, India</b><small>Dispatch Port: Mundra Port (INMUN1)</small></div>
        <div><span>CORPORATE TRADE EMAIL</span><b>${EMAIL}</b><small>COA, Product Spec Sheets &amp; Commercial Proformas</small></div>
      </div>

      <p class="back-std">100% Natural • No Preservatives • No Artificial Colors • Export-Grade Processing</p>
      <p class="back-copy">&copy; 2026 ViMag Global Trade. All Rights Reserved. All commercial quotes issued on request (FOB / CIF / CFR).</p>
    </div>
  </section>`;

/* ----------------------------------------------------------------------------
   4. Stylesheet (same tokens as css/styles.css)
   -------------------------------------------------------------------------- */
const CSS = `
:root{--emerald:#0F5132;--emerald-mid:#146C43;--forest:#0A3622;--gold:#C89B3C;--gold-bright:#DFBA62;--gold-accessible:#855F12;--gold-tint:#F6EFE0;--offwhite:#F8F9FA;--slate:#1E293B;--muted:#475569;--line:rgba(15,81,50,.14);
--fh:'Plus Jakarta Sans',-apple-system,'Segoe UI',sans-serif;--fb:'Inter',-apple-system,'Segoe UI',sans-serif}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:var(--fb);color:var(--slate);font-size:9.6pt;line-height:1.5}
.page{position:relative;width:210mm;height:297mm;overflow:hidden;page-break-after:always;break-after:page;background:#fff}
.page:last-child{page-break-after:auto;break-after:auto}

/* running header / footer */
.ph{height:20mm;background:var(--forest);display:flex;align-items:center;justify-content:space-between;padding:0 16mm;border-bottom:1.2mm solid var(--gold)}
.ph-brand{display:flex;align-items:center;gap:3mm}
.ph-brand img{width:10mm;height:10mm}
.ph-brand b{display:block;font:800 13pt/1 var(--fh);color:#fff;letter-spacing:-.01em}
.ph-brand span{display:block;font:700 5.8pt/1 var(--fh);letter-spacing:.24em;color:var(--gold-bright);margin-top:1mm}
.ph-label{font:700 7.4pt var(--fh);letter-spacing:.14em;text-transform:uppercase;color:var(--gold-bright)}
.pf{position:absolute;left:16mm;right:16mm;bottom:8mm;display:flex;justify-content:space-between;padding-top:3mm;border-top:.25mm solid var(--line);font-size:7pt;color:var(--muted)}
.pf-num{font:700 7.4pt var(--fh);color:var(--emerald);letter-spacing:.06em}
.body{padding:11mm 16mm 0}

/* type */
.eyebrow{display:inline-block;margin-bottom:2mm;font:700 7.4pt var(--fh);letter-spacing:.14em;text-transform:uppercase;color:var(--gold-accessible)}
.eyebrow.gold{color:var(--gold-bright)}
.h2{font:800 19pt/1.18 var(--fh);color:var(--forest);letter-spacing:-.015em;margin-bottom:3mm}
.h2.light{color:#fff}
.lead{font-size:10pt;color:var(--muted);max-width:150mm;margin-bottom:6mm}
.lead.light{color:rgba(255,255,255,.82)}

/* cover + back */
.cover,.back{background:radial-gradient(circle at 85% 12%,rgba(200,155,60,.38),transparent 46%),linear-gradient(160deg,var(--forest) 0%,var(--emerald) 62%,#1C7C4F 100%);color:#fff}
.cover-glow{position:absolute;left:-30mm;bottom:-40mm;width:150mm;height:150mm;border-radius:50%;background:radial-gradient(circle,rgba(223,186,98,.16),transparent 65%)}
.cover-top{position:absolute;left:18mm;top:18mm;display:flex;align-items:center;gap:4mm}
.cover-logo{width:15mm;height:15mm}
.cover-brand b{display:block;font:800 20pt/1 var(--fh);color:#fff}
.cover-brand span{display:block;font:700 7pt/1 var(--fh);letter-spacing:.26em;color:var(--gold-bright);margin-top:1.4mm}
.cover-main{position:absolute;left:18mm;right:18mm;top:58mm}
.eyebrow-badge{display:inline-flex;align-items:center;gap:2.4mm;padding:2mm 4.4mm;border:.3mm solid rgba(223,186,98,.55);border-radius:99px;background:rgba(255,255,255,.07);font:700 6.6pt var(--fh);letter-spacing:.12em;color:var(--gold-bright)}
.eyebrow-badge i{width:1.8mm;height:1.8mm;border-radius:50%;background:var(--gold-bright)}
.cover h1{margin-top:9mm;font:800 31pt/1.12 var(--fh);letter-spacing:-.025em}
.cover h1 em{font-style:normal;color:var(--gold-bright)}
.cover-sub{margin-top:7mm;max-width:140mm;font-size:10.6pt;color:rgba(255,255,255,.82)}
.cover-title-row{display:flex;align-items:center;gap:4mm;margin-top:13mm}
.cover-rule{width:16mm;height:.9mm;background:var(--gold);border-radius:1mm}
.cover-title{font:800 10.5pt var(--fh);letter-spacing:.22em;color:#fff}
.cover-mosaic{position:absolute;left:18mm;right:18mm;bottom:24mm;display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}
.cover-mosaic div{aspect-ratio:4/3;border-radius:3mm;background-size:cover;background-position:center;border:.4mm solid rgba(223,186,98,.6)}
.cover-foot{position:absolute;left:18mm;right:18mm;bottom:10mm;display:flex;justify-content:space-between;font-size:7.2pt;color:rgba(255,255,255,.75)}
.cover-foot span:last-child{color:var(--gold-bright);font-weight:600}

/* about */
.trust-grid{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.trust{padding:5mm 6mm;border:.3mm solid var(--line);border-left:1.2mm solid var(--gold);border-radius:3mm;background:var(--offwhite)}
.trust b{display:block;font:800 11pt var(--fh);color:var(--forest)}
.trust span{font-size:8.6pt;color:var(--muted)}
.steps{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.step{padding:5mm 6mm;border:.3mm solid var(--line);border-radius:3mm;background:#fff;box-shadow:0 .6mm 2mm rgba(10,54,34,.06)}
.step em{font:800 17pt var(--fh);font-style:normal;color:var(--gold)}
.step h3{font:800 10.4pt var(--fh);color:var(--forest);margin:1mm 0 1.5mm}
.step p{font-size:8.6pt;color:var(--muted)}
.purity{margin-top:6mm;padding:4.4mm 6mm;border-radius:3mm;background:var(--gold-tint);border:.3mm solid rgba(200,155,60,.5);font-size:9.2pt;color:var(--forest)}

/* contents */
.toc-group{margin-bottom:5.2mm}
.toc-group h3{display:flex;align-items:center;gap:2.4mm;font:800 10.4pt var(--fh);color:var(--emerald);padding-bottom:1.4mm;border-bottom:.5mm solid var(--gold);margin-bottom:1.2mm}
.toc-group h3 span{font:700 7.4pt var(--fh);padding:.4mm 2.4mm;border-radius:99px;background:var(--gold-tint);color:var(--gold-accessible)}
.toc-row{display:flex;align-items:baseline;gap:3mm;padding:.9mm 0;font-size:9.2pt}
.toc-name{font-weight:600;color:var(--slate)}
.toc-hs{font-size:7.4pt;color:var(--muted)}
.toc-row i{flex:1;border-bottom:.3mm dotted rgba(15,81,50,.3);transform:translateY(-1mm)}
.toc-pg{font:700 8.8pt var(--fh);color:var(--emerald)}

/* product page */
.prod-top{display:flex;gap:7mm;align-items:stretch}
.prod-main{flex:0 0 108mm;height:108mm;border-radius:4mm;background-size:cover;background-position:center;border:.5mm solid rgba(200,155,60,.65);box-shadow:0 2mm 6mm rgba(10,54,34,.15)}
.prod-intro{flex:1;min-width:0}
.origin{display:block;font:700 7.2pt var(--fh);letter-spacing:.12em;text-transform:uppercase;color:var(--gold-accessible);margin-bottom:2mm}
.prod h1{font:800 19pt/1.14 var(--fh);color:var(--forest);letter-spacing:-.02em}
.badges{display:flex;flex-wrap:wrap;gap:1.8mm;margin:4mm 0}
.badge{padding:1mm 3mm;border-radius:99px;font:700 7pt var(--fh);letter-spacing:.03em}
.badge.gold{background:var(--gold-tint);color:var(--forest);border:.3mm solid rgba(200,155,60,.55)}
.badge.dark{background:var(--forest);color:#fff}
.prod-intro>p{font-size:9.2pt;color:var(--muted)}
.pack-box{margin-top:5mm;padding-top:4mm;border-top:.3mm solid var(--line)}
.thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin-top:5mm}
.thumbs div{aspect-ratio:1;border-radius:3mm;background-size:cover;background-position:center;border:.3mm solid var(--line)}
.prod h4{font:800 8pt var(--fh);letter-spacing:.12em;text-transform:uppercase;color:var(--emerald);margin-bottom:2.2mm}
.chips{display:flex;flex-wrap:wrap;gap:1.8mm}
.chip{padding:1mm 3mm;border-radius:99px;background:var(--offwhite);border:.3mm solid var(--line);font-size:8pt;font-weight:500}
.pack{font-size:8.6pt;color:var(--slate)}
.forms{margin-top:7mm}
.commercial{position:absolute;left:16mm;right:16mm;bottom:24mm;display:flex;justify-content:space-between;align-items:center;gap:6mm;padding:5mm 6mm;border-radius:3mm;background:var(--gold-tint);border:.3mm solid rgba(200,155,60,.5)}
.commercial span{display:block;font:700 6.8pt var(--fh);letter-spacing:.13em;color:var(--gold-accessible)}
.commercial b{display:block;font:800 11pt var(--fh);color:var(--forest)}
.commercial small{font-size:8pt;color:var(--muted)}
.commercial em{font:700 7.4pt var(--fh);font-style:normal;padding:1.4mm 3.6mm;border-radius:99px;background:var(--emerald);color:#fff;white-space:nowrap}

/* packaging page */
.spec-list{display:grid;gap:3.4mm}
.spec{display:flex;gap:4mm;padding:4mm 5mm;border:.3mm solid var(--line);border-radius:3mm;background:var(--offwhite)}
.spec i{flex:0 0 2.4mm;height:2.4mm;margin-top:1.6mm;border-radius:50%;background:var(--gold)}
.spec b{display:block;font:800 9.8pt var(--fh);color:var(--forest)}
.spec span{font-size:8.6pt;color:var(--muted)}
.reach{margin-top:8mm;padding:8mm 8mm 7mm;border-radius:4mm;color:#fff;background:radial-gradient(circle at 88% 8%,rgba(200,155,60,.34),transparent 50%),linear-gradient(150deg,var(--forest),var(--emerald))}
.reach .h2{font-size:16pt}
.reach .lead{margin-bottom:4mm;font-size:9.2pt}
.reach h5{font:700 7.2pt var(--fh);letter-spacing:.13em;text-transform:uppercase;color:var(--gold-bright);margin:4mm 0 2mm}
.pills{display:flex;flex-wrap:wrap;gap:2mm}
.pills span{padding:1.2mm 3.6mm;border-radius:99px;border:.3mm solid rgba(223,186,98,.55);background:rgba(255,255,255,.08);font:600 8pt var(--fh)}
.incoterms{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm}
.incoterms div{padding:3mm 4mm;border-radius:2.6mm;background:rgba(255,255,255,.09);border:.3mm solid rgba(255,255,255,.18)}
.incoterms b{display:block;font:800 9.6pt var(--fh);color:#fff}
.incoterms span{font-size:7.6pt;color:rgba(255,255,255,.78)}
.reach-note{margin-top:4mm;font-size:8.2pt;color:rgba(255,255,255,.82)}

/* back cover */
.back-inner{position:absolute;left:20mm;right:20mm;top:52mm}
.back-brand{display:flex;align-items:center;gap:4mm}
.back-title{font:800 27pt/1.15 var(--fh);letter-spacing:-.02em;margin:3mm 0 6mm}
.back-lead{max-width:135mm;font-size:10.8pt;color:rgba(255,255,255,.84)}
.back-cards{display:grid;gap:4mm;margin-top:12mm}
.back-cards div{padding:6mm 7mm;border-radius:4mm;background:rgba(255,255,255,.08);border:.3mm solid rgba(223,186,98,.5)}
.back-cards span{display:block;font:700 7pt var(--fh);letter-spacing:.14em;color:var(--gold-bright)}
.back-cards b{display:block;margin:1.4mm 0;font:800 14pt var(--fh)}
.back-cards small{font-size:8.8pt;color:rgba(255,255,255,.78)}
.back-std{margin-top:26mm;font:700 8.6pt var(--fh);letter-spacing:.06em;color:var(--gold-bright)}
.back-copy{margin-top:3mm;font-size:7.6pt;color:rgba(255,255,255,.65)}
`;

/* ----------------------------------------------------------------------------
   5. Assemble + print
   -------------------------------------------------------------------------- */
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8" />
<title>ViMag Global Trade — Export Product Catalog 2026</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />
<style>${CSS}</style></head>
<body>
${cover()}${about()}${contents()}${PRODUCTS.map(productPage).join('')}${packaging()}${contact()}
</body></html>`;

const htmlPath = path.join(WORK, 'catalog.html');
fs.writeFileSync(htmlPath, html);

const run = spawnSync(
  CHROME,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--run-all-compositor-stages-before-draw',
    '--virtual-time-budget=25000',
    `--print-to-pdf=${OUT_PDF}`,
    pathToFileURL(htmlPath).href
  ],
  { encoding: 'utf8' }
);
if (run.status !== 0 || !fs.existsSync(OUT_PDF)) {
  console.error(run.stderr || run.stdout);
  throw new Error(`Chrome failed to create the PDF (work folder kept at ${WORK})`);
}

const kb = Math.round(fs.statSync(OUT_PDF).size / 1024);
console.log(`Catalog written: ${path.relative(process.cwd(), OUT_PDF)}  (${TOTAL_PAGES} pages, ${kb} KB)`);
console.log(`Work folder (HTML + shrunken photos): ${WORK}`);
