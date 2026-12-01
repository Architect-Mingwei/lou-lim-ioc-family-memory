import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "data.js"), "utf8"), context);
vm.runInNewContext(fs.readFileSync(path.join(root, "i18n.js"), "utf8"), context);

const data = context.window.GARDEN_ATLAS;
const i18n = context.window.GARDEN_I18N;
const events = data.events;
const placeIds = new Set(data.places.map((place) => place.id));
const ids = new Set();

if (data.minYear > data.maxYear) throw new Error("Invalid year range");
if (data.maxYear !== 2025) throw new Error("Timeline range must match the paper title");
if (!data.baseMap?.image) throw new Error("Fixed base map is not configured");
if (!fs.existsSync(path.join(root, "assets", `${data.baseMap.image}.webp`))) {
  throw new Error(`Missing fixed base map: ${data.baseMap.image}`);
}
if (!Array.isArray(data.baseMap.bounds) || data.baseMap.bounds.length !== 4) {
  throw new Error("Invalid fixed-map geographic bounds");
}
if (!Array.isArray(data.baseMap.regionBounds) || data.baseMap.regionBounds.length !== 4) {
  throw new Error("Invalid regional-map geographic bounds");
}
if (!data.baseMap.tileUrl?.includes("/World_Topo_Map/")) {
  throw new Error("Terrain tile layer is not configured");
}
if (!fs.existsSync(path.join(root, "assets", "lingnan-fixed-base.webp"))) {
  throw new Error("Missing regional fixed base map");
}
if (!fs.existsSync(path.join(root, "vendor", "leaflet.js"))) {
  throw new Error("Missing local Leaflet runtime");
}
const placeOutlinesPath = path.join(root, "assets", "place-outlines.geojson");
if (!fs.existsSync(placeOutlinesPath)) {
  throw new Error("Missing place outline layer");
}
const placeOutlineIds = new Set(
  JSON.parse(fs.readFileSync(placeOutlinesPath, "utf8")).features.map(
    (feature) => feature.properties.id
  )
);
if (data.defaultYear < data.minYear || data.defaultYear > data.maxYear) {
  throw new Error("Default year outside range");
}
if (!i18n || i18n.defaultLocale !== "tc") throw new Error("Traditional Chinese must be the default");
if (!i18n.locales.includes("tc") || !i18n.locales.includes("sc") || !i18n.locales.includes("en")) {
  throw new Error("Expected tc, sc, and en locales");
}

const englishData = i18n.localize(data, "en");
const simplifiedData = i18n.localize(data, "sc");
if (englishData.title === data.title || /[\u3400-\u9fff]/.test(englishData.title)) {
  throw new Error("English title translation is incomplete");
}
if (simplifiedData.title !== "一座园林的家族记忆") {
  throw new Error("Simplified Chinese title conversion failed");
}
const untranslated = [];
const collectChinese = (value, pathLabel = "root") => {
  if (typeof value === "string") {
    if (/[\u3400-\u9fff]/.test(value)) untranslated.push(`${pathLabel}: ${value}`);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectChinese(item, `${pathLabel}[${index}]`));
    return;
  }
  if (value && typeof value === "object") {
    Object.entries(value).forEach(([key, item]) => collectChinese(item, `${pathLabel}.${key}`));
  }
};
collectChinese(englishData, "en");
if (untranslated.length) throw new Error(`Incomplete English translations: ${untranslated[0]}`);

for (let i = 0; i < events.length; i += 1) {
  const event = events[i];
  if (ids.has(event.id)) throw new Error(`Duplicate event id: ${event.id}`);
  ids.add(event.id);
  if (event.year < data.minYear || event.year > data.maxYear) {
    throw new Error(`Event outside range: ${event.id}`);
  }
  if (!data.categories[event.category]) throw new Error(`Unknown category: ${event.id}`);
  if (!data.sources[event.sourceId]) throw new Error(`Unknown source: ${event.id}`);
  if (event.placeId && !placeIds.has(event.placeId)) {
    throw new Error(`Unknown place: ${event.id}`);
  }
  if (!event.placeId && !event.placeText) {
    throw new Error(`Missing non-site place description: ${event.id}`);
  }
  if (!["A", "B"].includes(event.evidence)) throw new Error(`Unknown evidence: ${event.id}`);
  if (event.image && !fs.existsSync(path.join(root, "assets", event.image))) {
    throw new Error(`Missing image: ${event.image}`);
  }
  if (i > 0 && events[i - 1].year > event.year) {
    throw new Error("Events must be sorted by year");
  }
}

for (const period of data.periods) {
  if (!fs.existsSync(path.join(root, "assets", `${period.plan}.webp`))) {
    throw new Error(`Missing plan: ${period.plan}`);
  }
}

for (const place of data.places) {
  if (place.outlineId && !placeOutlineIds.has(place.outlineId)) {
    throw new Error(`Missing outline for place: ${place.id}`);
  }
}

for (const place of data.familyPlaces) {
  if (!Number.isFinite(place.lon) || !Number.isFinite(place.lat)) {
    throw new Error(`Invalid family place: ${place.id}`);
  }
}

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const id of [
  "map-viewport",
  "chronicle-pane",
  "scrubber-dock",
  "year-slider",
  "search-input",
  "act-play",
  "locale-select",
  "family-dialog",
  "sources-dialog"
]) {
  if (!html.includes(`id="${id}"`)) throw new Error(`Missing page element: ${id}`);
}
if (!html.includes('lang="zh-Hant"')) throw new Error("Page must default to Traditional Chinese");
if (!html.includes('src="i18n.js"')) throw new Error("Language dictionary is not loaded");

console.log(`selftest ok: ${events.length} events, ${data.people.length} people, ${i18n.locales.length} locales`);
