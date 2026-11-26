import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from './server/node_modules/pdfkit/js/pdfkit.js';

const outputPath = path.resolve('EconoScope_Judge_Pitch_and_Business_Model.pdf');
const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 40, bottom: 45, left: 45, right: 45 },
  bufferPages: true,
  autoFirstPage: true
});

const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

// Styling helpers
const primaryColor = '#0f172a'; // Deep navy
const accentTeal = '#0284c7';   // Ocean blue
const emeraldGreen = '#059669'; // Emerald
const amberGold = '#d97706';    // Amber/Gold
const darkSlate = '#334155';    // Body text
const lightSlate = '#64748b';   // Secondary text
const bgBoxColor = '#f8fafc';   // Light card fill
const borderBoxColor = '#cbd5e1';// Card border

function drawHeader() {
  doc.rect(45, 35, 505, 3).fill(accentTeal);
  doc.moveDown(0.3);
}

function drawSectionHeading(title, subtitle) {
  doc.moveDown(0.8);
  const y = doc.y;
  doc.rect(45, y, 4, 18).fill(accentTeal);
  doc.font('Helvetica-Bold').fontSize(14).fillColor(primaryColor).text(title, 55, y + 2);
  if (subtitle) {
    doc.font('Helvetica-Oblique').fontSize(8.5).fillColor(lightSlate).text(subtitle, 55, y + 17);
    doc.y = y + 30;
  } else {
    doc.y = y + 24;
  }
  doc.moveDown(0.3);
}

function drawCallout(title, text, borderColor = accentTeal, fillColor = bgBoxColor) {
  const startY = doc.y;
  doc.font('Helvetica').fontSize(9);
  const textHeight = doc.heightOfString(text, { width: 480 });
  const boxHeight = textHeight + 28;

  if (startY + boxHeight > 780) {
    doc.addPage();
  }

  const y = doc.y;
  doc.roundedRect(45, y, 505, boxHeight, 4).fillAndStroke(fillColor, borderBoxColor);
  doc.rect(45, y, 4, boxHeight).fill(borderColor);
  doc.font('Helvetica-Bold').fontSize(10).fillColor(primaryColor).text(title, 55, y + 6);
  doc.font('Helvetica').fontSize(9).fillColor(darkSlate).text(text, 55, y + 20, { width: 485, lineGap: 2 });
  doc.y = y + boxHeight + 8;
}

// ==========================================
// PAGE 1: TITLE & EXECUTIVE JUDGE PITCH
// ==========================================

// Document Title Block
doc.rect(45, 40, 505, 78).fill(primaryColor);
doc.font('Helvetica-Bold').fontSize(20).fillColor('#ffffff').text('ECONOSCOPE', 60, 52);
doc.font('Helvetica-Bold').fontSize(10.5).fillColor(amberGold).text('Geospatial Economic Intelligence & Enterprise Formalisation Platform', 60, 75);
doc.font('Helvetica').fontSize(8.5).fillColor('#94a3b8').text('IDEAS 5.0 (Idea to Impact 2026) · Team Chakravyuh · PCCE, Goa · Confidential Executive Brief', 60, 92);

doc.y = 130;

// Subtitle / Core Philosophy
drawCallout(
  'CORE THESIS & ADMINISTRATIVE PHILOSOPHY',
  '"A flag is a zone-level anomaly to validate, never an accusation against an enterprise or individual. EconoScope shifts state capacity from arbitrary punitive raids to evidence-backed enterprise formalisation, spatial fairness, and trade facilitation."',
  emeraldGreen,
  '#f0fdf4'
);

drawSectionHeading('1. The 90-Second Judge Pitch', 'How EconoScope solves a multi-thousand crore regional governance blind spot');

doc.font('Helvetica-Bold').fontSize(10).fillColor(primaryColor).text('The Dilemma:');
doc.font('Helvetica').fontSize(9).fillColor(darkSlate).text(
  'Governments across India\'s fast-moving coastal belts and emerging transit corridors face a critical economic blind spot: billions in informal commercial activity exist completely off the tax and licensing radar. Traditional state capacity offers only two flawed choices:\n' +
  '• Blanket Door-to-Door Censuses: Cost tens of lakhs per taluka, take 12-18 months to conduct, and become obsolete before policy reports are published.\n' +
  '• Arbitrary Enforcement Raids: Cause adversarial friction, disproportionately penalize micro-enterprises, and generate zero long-term tax compliance.',
  { lineGap: 2.5 }
);
doc.moveDown(0.5);

doc.font('Helvetica-Bold').fontSize(10).fillColor(primaryColor).text('The EconoScope Breakthrough:');
doc.font('Helvetica').fontSize(9).fillColor(darkSlate).text(
  'EconoScope partitions the entire territory into 549 spatial zones (modeled as Uber H3 Hexagons, Resolution 7) and fuses space-borne and ground-truth economic signals against official commercial registers:\n' +
  '1. NOAA/NASA VIIRS Night-Time Lights (proxy for electrified commercial radiance)\n' +
  '2. Copernicus Sentinel-2 Built-Up Index (physical building & footprint expansion)\n' +
  '3. OpenStreetMap Amenities (banks, retail hubs, logistics depots, power substations)\n' +
  '4. Tourism & Directory Density (independent footfall and live web listings)\n' +
  '5. Digital Payment & Commercial Power Velocity (active transaction density)',
  { lineGap: 2.5 }
);
doc.moveDown(0.5);

doc.font('Helvetica-Bold').fontSize(10).fillColor(primaryColor).text('How It Works in Practice:');
doc.font('Helvetica').fontSize(9).fillColor(darkSlate).text(
  'Rather than comparing every zone to a statewide average, EconoScope uses Unsupervised Peer Grouping (k-means) so a beach village (Mandrem) is strictly compared with similar beach tourism zones, not rural mining towns. Using Gelman & Hill Empirical Bayes Partial Pooling, it calculates the "Expected Commercial Footprint" with rigorous confidence bands. If independent sensors reveal high commercial velocity but registered businesses are missing, the zone is flagged.\n\n' +
  'Field officers receive GPS-enabled PWA validation packs to inspect the zone, conduct Udyam formalization camps, and bring informal units into the credit and banking net. Field findings feed directly back into the model to recalibrate predictions.',
  { lineGap: 2.5 }
);

// ==========================================
// PAGE 2: 5 STANDOUT WOW FACTORS
// ==========================================
doc.addPage();
drawHeader();

drawSectionHeading('2. The 5 "WOW Factors" for Judges', 'Architectural, statistical, and operational innovations that set EconoScope apart');

const wowFactors = [
  {
    num: 'WOW 1',
    title: 'Algorithmic Fairness via Empirical Bayes & Non-Parametric Peer Grouping',
    highlight: 'No false positives; beach shacks are never compared to steel mills.',
    body: 'Traditional models raise false alarms because commercial density varies drastically by geography. EconoScope groups zones by infrastructure traits, terrain, and tourism density. It then applies Gelman & Hill (2007) Empirical Bayes Shrinkage, dynamically pulling small or noisy peer groups toward the grand prior. Most critically: if sensor coverage is below 60%, EconoScope refuses to guess and explicitly outputs "Insufficient Data" rather than generating an arbitrary flag.'
  },
  {
    num: 'WOW 2',
    title: 'Interactive Counterfactual Policy Simulation Engine',
    highlight: 'Turning enforcement from punitive policing into measurable fiscal ROI.',
    body: 'Every zone evidence card includes an interactive slider (0% to +100% formalization expansion). Policymakers can simulate the exact fiscal yield and municipal trade-licensing revenue gains before spending a single rupee deploying field officers. It models residual gap normalization and expected municipal returns, providing CFOs and revenue ministers with clear return-on-investment forecasts.'
  },
  {
    num: 'WOW 3',
    title: 'Uber H3 Hexagonal Grid (Resolution 7) Discrete Global Partitioning',
    highlight: 'Eliminating Cartesian diagonal distortion and coastal boundary errors.',
    body: 'Square grid systems suffer from 1.414x diagonal distance distortion and create jagged coastal quantization along Goa\'s 105 km shoreline. EconoScope implements Uber\'s discrete global grid H3 at Resolution 7 (~5.16 km² area, 1.22 km edge length). All six adjacent neighbours are exactly equidistant, allowing spatial lag statistics (Local Moran\'s I and Getis-Ord Gi*) to compute true geographic autocorrelation without boundary skew.'
  },
  {
    num: 'WOW 4',
    title: 'Automated Disparity Rate Limiter & Governance Circuit Breakers',
    highlight: 'Algorithmic safeguards preventing geographic or demographic over-policing.',
    body: 'To prevent systemic harassment of vulnerable communities, EconoScope features an automated Bias Circuit Breaker: it continuously monitors assignment quotas and strictly caps any taluka\'s field inspections at <= 2.5x its population share. Combined with append-only immutable audit logs, cryptographic SHA-256 watermarks on PDF exports, and mandatory senior sign-offs for sensitive mining/eco-zones, ethics are hardcoded into the platform.'
  },
  {
    num: 'WOW 5',
    title: 'Offline-First PWA Field Tooling + Dual-Engine Realtime Architecture',
    highlight: 'Zero-latency local edge performance with live cloud collaboration.',
    body: 'Field teams operating in remote hinterlands (Netravali, Cotigao) work seamlessly without cellular reception using a Service Worker PWA with local IndexedDB mutation queues and turn-by-turn GPS QR codes. When back online, data syncs across a dual architecture: native Node.js 22 SQLite WAL mode (<150 MB RAM, sub-millisecond query latency) and Supabase Cloud PostgreSQL with real-time WebSocket event streaming.'
  }
];

wowFactors.forEach((w) => {
  const y = doc.y;
  doc.roundedRect(45, y, 505, 68, 4).fillAndStroke(bgBoxColor, borderBoxColor);
  doc.rect(45, y, 4, 68).fill(accentTeal);
  doc.font('Helvetica-Bold').fontSize(10).fillColor(accentTeal).text(w.num + ': ' + w.title, 55, y + 6);
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(emeraldGreen).text('Key Impact: ' + w.highlight, 55, y + 19);
  doc.font('Helvetica').fontSize(8.5).fillColor(darkSlate).text(w.body, 55, y + 31, { width: 485, lineGap: 1.8 });
  doc.y = y + 74;
});

// ==========================================
// PAGE 3: BUSINESS MODEL & TARGET CUSTOMERS
// ==========================================
doc.addPage();
drawHeader();

drawSectionHeading('3. Business Model & Monetization Architecture', 'How EconoScope scales sustainably as a high-margin GovTech SaaS enterprise');

doc.font('Helvetica').fontSize(9).fillColor(darkSlate).text(
  'EconoScope operates a B2G (Business-to-Government) and enterprise GovTech model designed for recurring state-level contracts, low deployment friction, and high gross margins (>80%).',
  { lineGap: 2 }
);
doc.moveDown(0.5);

const bizStreams = [
  {
    stream: '1. Tiered State & Municipal SaaS Subscription (Core Revenue)',
    desc: 'Annual license per state or metropolitan development authority based on geographic zones covered:\n' +
          '• District Pilot Tier (up to 600 zones, e.g., Goa): ₹15–25 Lakhs / year ($20k–$30k)\n' +
          '• Full State Tier (large state, 5,000–15,000 H3 zones): ₹75 Lakhs – ₹1.5 Crore / year\n' +
          'Includes: Multi-sensor satellite feeds, monthly statistical engine runs, admin dashboards, and PWA field packs.'
  },
  {
    stream: '2. Integration, Customization & Data Pipeline Retainers',
    desc: 'One-time onboarding and integration fee for connecting local state utility feeds (DISCOM commercial power meter data, GSTN state logs, property tax registers, and municipal trade licensing portals): ₹20–40 Lakhs per state.'
  },
  {
    stream: '3. Outcome-Linked Formalisation Enablement (Gain-Share / Milestone Model)',
    desc: 'Performance-linked revenue sharing on incremental municipal revenue generated from unformalized units brought onto official rolls via targeted EconoScope outreach camps (typically 3–5% of incremental year-one license collections).'
  },
  {
    stream: '4. Managed Field Operations & Capacity Building Advisory',
    desc: 'Training municipal inspectors, running ethical audit reporting, and providing policy impact evaluations for multilateral development programs (World Bank, NITI Aayog, Asian Development Bank).'
  }
];

bizStreams.forEach((b) => {
  doc.font('Helvetica-Bold').fontSize(9.5).fillColor(primaryColor).text(b.stream);
  doc.font('Helvetica').fontSize(8.5).fillColor(darkSlate).text(b.desc, { lineGap: 2 });
  doc.moveDown(0.4);
});

drawSectionHeading('4. Target Customers & Market Sizing', 'Identifying buyers across central, state, and municipal governance');

const customers = [
  {
    entity: 'State Commercial Taxes & GST Departments',
    value: 'Identifies high-velocity commercial clusters operating below GST threshold or unregistered, broadening the formal tax base without increasing tax rates.'
  },
  {
    entity: 'Municipal Corporations & Urban Local Bodies (ULBs)',
    value: 'Directly powers trade licensing enumeration, shop & establishment registers, and municipal property tax re-assessments with verifiable spatial evidence.'
  },
  {
    entity: 'Ministry of MSME & State Industries Departments',
    value: 'Enables targeted Udyam registration facilitation drives, allowing micro-enterprises to access government credit guarantee schemes (PMEGP, MUDRA, CGTMSE).'
  },
  {
    entity: 'Multilateral Financial Institutions (World Bank / ADB / NITI Aayog)',
    value: 'Instruments for monitoring economic transition, post-mining recovery, and infrastructure corridor spillover effects (e.g., Mopa Airport Corridor).'
  }
];

customers.forEach((c) => {
  doc.font('Helvetica-Bold').fontSize(9).fillColor(accentTeal).text('• ' + c.entity + ': ', { continued: true });
  doc.font('Helvetica').fontSize(8.5).fillColor(darkSlate).text(c.value, { lineGap: 1.8 });
  doc.moveDown(0.25);
});

doc.moveDown(0.4);
doc.font('Helvetica-Bold').fontSize(9.5).fillColor(primaryColor).text('Market Opportunity (India GovTech TAM / SAM / SOM):');
doc.font('Helvetica').fontSize(8.5).fillColor(darkSlate).text(
  '• Total Addressable Market (TAM): ₹4,200 Cr ($500M) across 28 States, 8 UTs, and 4,500+ Urban Local Bodies in India for geospatial economic intelligence and tax base expansion.\n' +
  '• Serviceable Addressable Market (SAM): ₹850 Cr ($100M) focused on coastal tourism corridors, transit logistics nodes, and Tier-2/Tier-3 smart cities undergoing rapid transition.\n' +
  '• Serviceable Obtainable Market (SOM - Years 1–3): ₹35 Cr ($4.2M) starting with Goa pilot institutionalization, followed by coastal Maharashtra (Konkan) and Karnataka (Karwar/Mangaluru).',
  { lineGap: 2 }
);

// ==========================================
// PAGE 4: SUMMARY MATRIX & JUDGE Q&A DEFENSE
// ==========================================
doc.addPage();
drawHeader();

drawSectionHeading('5. Competitive Advantages vs. Legacy Systems', 'Why EconoScope outperforms traditional enumeration and commercial satellite providers');

const compMatrix = [
  ['Capability', 'Traditional Surveys', 'Satellite AI Vendors', 'EconoScope Platform'],
  ['Cost per Square Km', 'High (₹15,000–30,000)', 'Very High (High-res optical)', 'Ultra-Low (Open Satellite Fusion)'],
  ['Update Frequency', 'Decennial or Annual', 'Ad-hoc snapshot', 'Monthly Automated Continuous'],
  ['Algorithmic Fairness', 'Zero (Prone to bias)', 'Black box deep learning', 'Empirical Bayes + Bias Circuit Breaker'],
  ['Field Usability', 'Paper forms / Clipboards', 'Raw GIS shapefiles', 'PWA Offline + QR Field Packs'],
  ['Policy Simulation', 'None (Static reports)', 'None (Diagnostic only)', 'Interactive Counterfactual Simulator'],
  ['Governance Standards', 'Discretionary policing', 'Opaque confidence', 'Append-only audit + Watermarking']
];

// Draw Table
const tableTop = doc.y + 5;
const colWidths = [120, 125, 125, 135];
const rowHeight = 18;

compMatrix.forEach((row, rowIndex) => {
  const currentY = tableTop + (rowIndex * rowHeight);
  const isHeader = rowIndex === 0;

  if (isHeader) {
    doc.rect(45, currentY, 505, rowHeight).fill(primaryColor);
  } else if (rowIndex % 2 === 1) {
    doc.rect(45, currentY, 505, rowHeight).fill(bgBoxColor);
  }

  doc.rect(45, currentY, 505, rowHeight).stroke(borderBoxColor);

  let currentX = 45;
  row.forEach((cell, colIndex) => {
    doc.font(isHeader || colIndex === 3 ? 'Helvetica-Bold' : 'Helvetica')
       .fontSize(7.5)
       .fillColor(isHeader ? '#ffffff' : colIndex === 3 ? emeraldGreen : darkSlate)
       .text(cell, currentX + 5, currentY + 5, { width: colWidths[colIndex] - 10, ellipsis: true });
    currentX += colWidths[colIndex];
  });
});

doc.y = tableTop + (compMatrix.length * rowHeight) + 15;

drawSectionHeading('6. Anticipated Judge Questions & Bulletproof Answers', 'Prepared technical and commercial defenses for the presentation');

const qas = [
  {
    q: 'Q: "Are you accusing micro-vendors and small businesses of tax evasion?"',
    a: 'A: Absolutely not. EconoScope never identifies or tracks individual businesses or persons. It operates purely at the aggregate spatial zone level (H3 Hexagon, ~5.16 km²). Our mandate is "Outreach First"—bringing unformalized enterprises into government benefit programs (Udyam, MSME credit, subsidized power) through friendly facilitation camps.'
  },
  {
    q: 'Q: "Why did you build your own statistical engine instead of using black-box LLMs or deep learning?"',
    a: 'A: High-stakes public governance demands explainability and auditability. In a court or public audit, a deep learning black-box cannot explain why a zone was prioritized. EconoScope uses peer-standardized robust ridge regression with Gelman & Hill Empirical Bayes pooling where every single weight, variance shrinkage, and confidence factor is 100% mathematically decomposable.'
  },
  {
    q: 'Q: "How do you prevent harassment and over-policing of marginalized communities?"',
    a: 'A: We built an algorithmic Bias Circuit Breaker directly into the engine. It monitors the demographic and taluka distribution of field inspections and automatically halts assignments if any taluka exceeds 2.5x its population proportion. Furthermore, sensitive eco-zones or mining areas require senior administrator cryptographic sign-off.'
  }
];

qas.forEach((qa) => {
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(primaryColor).text(qa.q);
  doc.font('Helvetica').fontSize(8.2).fillColor(darkSlate).text(qa.a, { lineGap: 1.8 });
  doc.moveDown(0.35);
});

// Final Sign-off block
doc.moveDown(0.5);
doc.rect(45, doc.y, 505, 32).fillAndStroke('#f8fafc', borderBoxColor);
const signY = doc.y - 32;
doc.font('Helvetica-Bold').fontSize(8.5).fillColor(primaryColor).text('Developed by Team Chakravyuh · IDEAS 5.0 (Idea to Impact 2026)', 55, signY + 6);
doc.font('Helvetica').fontSize(7.5).fillColor(lightSlate).text('Padre Conceição College of Engineering (PCCE), Verna, Goa · Contact: team@econoscope.in · Built on Node.js 22 & Supabase', 55, signY + 18);

// ==========================================
// FOOTERS ON ALL PAGES
// ==========================================
const range = doc.bufferedPageRange();
for (let i = range.start; i < range.start + range.count; i++) {
  doc.switchToPage(i);
  doc.font('Helvetica').fontSize(7.5).fillColor('#94a3b8');
  doc.text(
    `EconoScope — Judge Pitch, WOW Factors & Business Model | IDEAS 5.0 | Page ${i + 1} of ${range.count}`,
    45,
    810,
    { align: 'center', width: 505 }
  );
}

doc.end();

stream.on('finish', () => {
  console.log('PDF generated successfully at:', outputPath);
});
