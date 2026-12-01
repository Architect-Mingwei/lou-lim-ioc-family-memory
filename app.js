(() => {
  "use strict";

  const rawData = window.GARDEN_ATLAS;
  const i18n = window.GARDEN_I18N;
  if (!rawData) throw new Error("GARDEN_ATLAS data not loaded");
  if (!i18n) throw new Error("GARDEN_I18N data not loaded");

  const $ = (selector) => document.querySelector(selector);
  const params = new URLSearchParams(window.location.search);
  const storedLocale = (() => {
    try {
      return window.localStorage.getItem("garden-locale");
    } catch {
      return null;
    }
  })();
  const initialLocale =
    i18n.normalizeLocale(params.get("lang")) ||
    i18n.normalizeLocale(storedLocale) ||
    i18n.defaultLocale;
  let data = i18n.localize(rawData, initialLocale);
  let events = [...data.events].sort((a, b) => a.year - b.year);
  let places = new Map(data.places.map((place) => [place.id, place]));
  let sources = data.sources;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let parcelGeometry = null;
  let parcelFrame = null;
  let placeOutlineFeatures = new Map();
  let leafletMap = null;
  let terrainLayer = null;
  let leafletBoundaryLayer = null;
  let leafletBoundaryShape = null;
  let leafletEventOutlineLayer = null;
  let activeEventOutlineBounds = null;
  let leafletMarkerLayer = null;
  let leafletRegionLayer = null;
  let leafletActiveMarker = null;
  let tileErrorShown = false;

  const state = {
    locale: initialLocale,
    year: data.defaultYear,
    eventId: null,
    activeCategories: new Set(Object.keys(data.categories)),
    scale: 1,
    tx: 0,
    ty: 0,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    originX: 0,
    originY: 0,
    playTimer: null,
    playIndex: 0,
    speed: 0.5,
    mapMode: "macau"
  };

  const dom = {
    shell: $("#atlas-shell"),
    workspace: $("#workspace"),
    mapViewport: $("#map-viewport"),
    mapStage: $("#map-stage"),
    mapCanvas: $("#map-canvas"),
    leafletMap: $("#leaflet-map"),
    baseMap: $("#base-map"),
    boundaryLayer: $("#map-boundary-layer"),
    boundaryFull: $("#map-boundary-full"),
    boundaryCurrent: $("#map-boundary-current"),
    boundaryLabelFull: $("#map-boundary-label-full"),
    boundaryLabelCurrent: $("#map-boundary-label-current"),
    regionalMap: $("#regional-map"),
    regionalBaseImage: $("#regional-base-image"),
    regionRoutes: $("#region-routes"),
    regionNodes: $("#region-nodes"),
    modeButtons: [...document.querySelectorAll("#map-mode-switch button")],
    hotspots: $("#hotspots"),
    periodKicker: $("#map-period-kicker"),
    periodTitleMap: $("#map-period-title"),
    periodNote: $("#map-period-note"),
    periodLabel: $("#period-label"),
    periodTitle: $("#period-title"),
    periodArgument: $("#period-argument"),
    eventYear: $("#event-year"),
    eventCategory: $("#event-category"),
    eventEvidence: $("#event-evidence"),
    eventTitle: $("#event-title"),
    eventSummary: $("#event-summary"),
    eventPerson: $("#event-person"),
    eventPlace: $("#event-place"),
    eventSource: $("#event-source"),
    eventSourceLink: $("#event-source-link"),
    eventCount: $("#event-count"),
    eventList: $("#event-list"),
    familyChain: $("#family-chain"),
    familyTimeline: $("#family-timeline"),
    familyDialog: $("#family-dialog"),
    genealogyTree: $("#genealogy-tree"),
    sourcesDialog: $("#sources-dialog"),
    planDialog: $("#plan-dialog"),
    planDialogTitle: $("#plan-dialog-title"),
    planDialogImage: $("#plan-dialog-image"),
    planDialogCaption: $("#plan-dialog-caption"),
    sourceList: $("#source-list"),
    layerPopover: $("#layer-popover"),
    layersButton: $("#act-layers"),
    searchInput: $("#search-input"),
    searchResults: $("#search-results"),
    balloon: $("#map-event-balloon"),
    balloonYear: $("#balloon-year"),
    balloonTitle: $("#balloon-title"),
    balloonPlace: $("#balloon-place"),
    balloonSummary: $("#balloon-summary"),
    yearSlider: $("#year-slider"),
    yearInput: $("#year-input"),
    yearBubble: $("#year-bubble"),
    yearBubbleText: $("#year-bubble-text"),
    progress: $("#timeline-progress"),
    thumb: $("#timeline-thumb"),
    periodBands: $("#period-bands"),
    eventTicks: $("#event-ticks"),
    yearAxis: $("#year-axis"),
    zoomLabel: $("#zoom-label"),
    playButton: $("#act-play"),
    playIcon: $("#play-icon"),
    speedButton: $("#act-speed"),
    toast: $("#toast"),
    togglePane: $("#act-toggle-pane"),
    layerMarkers: $("#layer-markers"),
    layerLabels: $("#layer-labels"),
    layerBoundary: $("#layer-boundary"),
    localeSelect: $("#locale-select"),
    languageLabel: $("#language-label")
  };

  const staticTextNodes = [];
  const staticAttributes = [];
  const translatableAttributes = ["aria-label", "placeholder", "title", "alt"];
  const initialTitle = document.title;
  const descriptionMeta = document.querySelector('meta[name="description"]');
  const initialDescription = descriptionMeta?.content || "";

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const yearPercent = (year) =>
    ((year - data.minYear) / (data.maxYear - data.minYear)) * 100;
  const mercatorY = (latitude) =>
    Math.log(Math.tan(Math.PI / 4 + (latitude * Math.PI) / 360));
  const projectGeo = (longitude, latitude, bounds) => {
    const [west, south, east, north] = bounds;
    const top = mercatorY(north);
    const bottom = mercatorY(south);
    return {
      x: (longitude - west) / (east - west),
      y: (top - mercatorY(latitude)) / (top - bottom)
    };
  };
  const geoToMap = (longitude, latitude) =>
    projectGeo(longitude, latitude, data.baseMap.bounds);
  const mapToGeo = (x, y) => {
    const [west, , east, north] = data.baseMap.bounds;
    const top = mercatorY(north);
    const bottom = mercatorY(data.baseMap.bounds[1]);
    const latitude = (2 * Math.atan(Math.exp(top - y * (top - bottom))) - Math.PI / 2) * 180 / Math.PI;
    return [west + x * (east - west), latitude];
  };
  const baseZoom = () => (state.mapMode === "macau" ? 17 : 9);

  function initLeafletMap() {
    if (!window.L || !dom.leafletMap) return;
    leafletMap = window.L.map(dom.leafletMap, {
      zoomControl: false,
      attributionControl: false,
      minZoom: 8,
      maxZoom: 19,
      zoomSnap: 0.25,
      wheelPxPerZoomLevel: 90,
      zoomAnimation: false,
      fadeAnimation: false,
      markerZoomAnimation: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      boxZoom: false,
      keyboard: false,
      touchZoom: false,
      preferCanvas: true
    });
    setLeafletView(false);
    terrainLayer = window.L.tileLayer(data.baseMap.tileUrl, {
      minZoom: 8,
      maxZoom: 19,
      detectRetina: true,
      crossOrigin: true
    }).addTo(leafletMap);
    terrainLayer.on("tileerror", () => {
      if (tileErrorShown) return;
      tileErrorShown = true;
      showToast(tx("地形底圖載入失敗，已顯示本地研究底圖"));
    });
    leafletBoundaryLayer = window.L.layerGroup();
    leafletEventOutlineLayer = window.L.layerGroup();
    leafletMarkerLayer = window.L.layerGroup();
    leafletRegionLayer = window.L.layerGroup();
    dom.mapCanvas.classList.add("leaflet-active");
    leafletMap.on("zoomend", () => {
      state.scale = clamp(2 ** (leafletMap.getZoom() - baseZoom()), 0.25, 8);
      dom.zoomLabel.textContent = `${Math.round(state.scale * 100)}%`;
    });
    leafletMap.on("movestart zoomstart", () => {
      dom.shell.classList.add("is-map-moving");
    });
    leafletMap.on("moveend zoomend", () => {
      window.setTimeout(() => dom.shell.classList.remove("is-map-moving"), 60);
      positionBalloon();
    });
  }

  function setLeafletView(animated = false) {
    if (!leafletMap) return;
    leafletMap.setMinZoom(state.mapMode === "macau" ? 13 : 8);
    if (state.mapMode === "region") {
      const [west, south, east, north] = data.baseMap.regionBounds;
      leafletMap.fitBounds(
        [[south, west], [north, east]],
        { padding: [18, 18], animate: animated && !reducedMotion.matches }
      );
      return;
    }
    leafletMap.setView([22.20072, 113.54785], 17, {
      animate: animated && !reducedMotion.matches
    });
  }

  function syncLeafletLayers() {
    if (!leafletMap) return;
    const showMacau = state.mapMode === "macau";
    if (dom.leafletMap) {
      dom.leafletMap.classList.toggle("map-mode-region", !showMacau);
    }
    const add = (layer) => {
      if (layer && !leafletMap.hasLayer(layer)) layer.addTo(leafletMap);
    };
    const remove = (layer) => {
      if (layer && leafletMap.hasLayer(layer)) leafletMap.removeLayer(layer);
    };
    if (showMacau) {
      if (dom.layerBoundary.checked) add(leafletBoundaryLayer);
      else remove(leafletBoundaryLayer);
      add(leafletEventOutlineLayer);
      add(leafletMarkerLayer);
      remove(leafletRegionLayer);
    } else {
      remove(leafletBoundaryLayer);
      remove(leafletEventOutlineLayer);
      remove(leafletMarkerLayer);
      add(leafletRegionLayer);
    }
  }

  function clearLeafletLayerGroup(group) {
    if (!group) return;
    group.eachLayer((layer) => {
      layer.closeTooltip?.();
      layer.unbindTooltip?.();
    });
    group.clearLayers();
  }

  const eventById = (id) => events.find((event) => event.id === id);
  const tx = (value) => i18n.localizeText(value, state.locale);
  const tf = (source, variables) => i18n.t(state.locale, source, variables);
  const shortPersonName = (value) => String(value).split(/[｜|]/)[0].trim();
  const currentPeriod = () =>
    [...data.periods].reverse().find((period) => state.year >= period.from) || data.periods[0];

  function captureStaticContent() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (node.parentElement?.closest("script, style, [data-i18n-skip]")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) {
      staticTextNodes.push({ node: walker.currentNode, value: walker.currentNode.nodeValue });
    }
    document.querySelectorAll(translatableAttributes.map((name) => `[${name}]`).join(",")).forEach((element) => {
      if (element.closest("[data-i18n-skip]")) return;
      translatableAttributes.forEach((attribute) => {
        if (element.hasAttribute(attribute)) {
          staticAttributes.push({
            element,
            attribute,
            value: element.getAttribute(attribute)
          });
        }
      });
    });
  }

  function applyStaticContent() {
    staticTextNodes.forEach(({ node, value }) => {
      const leading = value.match(/^\s*/)?.[0] || "";
      const trailing = value.match(/\s*$/)?.[0] || "";
      const core = value.trim();
      node.nodeValue = `${leading}${i18n.localizeText(core, state.locale)}${trailing}`;
    });
    staticAttributes.forEach(({ element, attribute, value }) => {
      element.setAttribute(attribute, i18n.localizeText(value, state.locale));
    });
    document.title = i18n.localizeText(initialTitle, state.locale);
    if (descriptionMeta) {
      descriptionMeta.content = i18n.localizeText(initialDescription, state.locale);
    }
    document.documentElement.lang =
      state.locale === "tc" ? "zh-Hant" : state.locale === "sc" ? "zh-Hans" : "en";
    if (dom.localeSelect) {
      dom.localeSelect.value = state.locale;
      dom.localeSelect.setAttribute("aria-label", tf("選擇語言"));
    }
    if (dom.languageLabel) dom.languageLabel.textContent = tx("語言");
    dom.playButton.setAttribute("aria-label", tx(state.playTimer ? "暫停" : "播放"));
    dom.speedButton.setAttribute("aria-label", tf("播放速度 {speed} 倍", { speed: state.speed }));
    dom.togglePane.textContent = tx(
      dom.workspace.classList.contains("is-pane-collapsed") ? "展開編年" : "收起編年"
    );
  }

  function setLocale(locale, options = {}) {
    state.locale = i18n.normalizeLocale(locale) || i18n.defaultLocale;
    try {
      window.localStorage.setItem("garden-locale", state.locale);
    } catch {
      // Language still changes for this page view when storage is unavailable.
    }
    data = i18n.localize(rawData, state.locale);
    events = [...data.events].sort((a, b) => a.year - b.year);
    places = new Map(data.places.map((place) => [place.id, place]));
    sources = data.sources;
    applyStaticContent();
    renderStaticChrome();
    renderSources();
    renderGenealogy();
    render({ source: options.source || "locale" });
    if (dom.searchInput.value) renderSearch(dom.searchInput.value);
    requestAnimationFrame(() => {
      fitMapCanvas();
      positionBalloon();
    });
    if (options.updateUrl !== false) updateUrl();
  }

  function eventAtYear(year, eventId = null) {
    if (eventId) {
      const exact = eventById(eventId);
      if (exact) return exact;
    }
    return (
      [...events].reverse().find((event) => event.year <= year) ||
      events[0]
    );
  }

  function currentEvent() {
    return eventAtYear(state.year, state.eventId);
  }

  function formatYear(year) {
    return String(year);
  }

  function setYear(year, options = {}) {
    state.year = clamp(Number(year) || data.minYear, data.minYear, data.maxYear);
    const event = options.eventId
      ? eventById(options.eventId)
      : eventAtYear(state.year);
    state.eventId = event ? event.id : null;
    render({ source: options.source || "timeline" });
    updateUrl();
  }

  function selectEvent(eventId, options = {}) {
    const event = eventById(eventId);
    if (!event) return;
    state.eventId = event.id;
    state.year = event.year;
    render({ source: options.source || "event" });
    updateUrl();
  }

  function findPeriod(year) {
    return [...data.periods].reverse().find((period) => year >= period.from) || data.periods[0];
  }

  function render(options = {}) {
    const period = findPeriod(state.year);
    const event = currentEvent();
    if (!event) return;

    dom.periodLabel.textContent = period.label;
    dom.periodTitle.textContent = period.title;
    dom.periodArgument.textContent = period.argument;
    dom.periodKicker.textContent = period.label;
    dom.periodTitleMap.textContent = period.title;
    dom.periodNote.textContent =
      state.mapMode === "region" ? tf("嶺南家族活動網絡（示意）") : data.baseMap.title;
    dom.periodNote.title =
      state.mapMode === "region" ? tf("空間關係示意") : data.baseMap.note;

    dom.mapCanvas.classList.toggle("map-mode-region", state.mapMode === "region");
    dom.mapCanvas.classList.toggle("map-mode-macau", state.mapMode === "macau");
    dom.regionalMap.hidden = state.mapMode !== "region";
    dom.modeButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.mapMode === state.mapMode));
    });
    syncLeafletLayers();

    if (state.mapMode === "macau") {
      const mapPath = `assets/${data.baseMap.image}.webp`;
      const mapLabel = data.baseMap.title;
      dom.baseMap.alt = tf("{mapTitle}。{mapNote}", {
        mapTitle: mapLabel,
        mapNote: data.baseMap.note
      });
      if (!dom.baseMap.src.endsWith(data.baseMap.image + ".webp")) {
        dom.baseMap.src = mapPath;
        dom.baseMap.addEventListener("load", fitMapCanvas, { once: true });
      }
    }

    renderEvent(event);
    renderFamilyChain(event);
    renderFamilyTimeline();
    renderPeriodEvents(period, event);
    renderMarkers(event);
    renderBoundaryOverlay();
    renderEventOutline(event);
    renderRegionNetwork();
    if (state.mapMode === "region" && event.placeId) dom.balloon.hidden = true;
    renderTimeline(event);
    positionBalloon();
    if (options.source === "search") {
      dom.eventDetail?.scrollIntoView?.({ block: "nearest", behavior: reducedMotion.matches ? "auto" : "smooth" });
    }
  }

  function renderEvent(event) {
    const category = data.categories[event.category];
    const placeRecord = event.placeId ? places.get(event.placeId) : null;
    const placeName = placeRecord?.name || event.placeText;
    const placeLabel = placeName && placeRecord?.outlineNote
      ? `${placeName} · ${placeRecord.outlineNote}`
      : placeName;
    dom.eventYear.textContent = event.date;
    dom.eventCategory.textContent = category.label;
    dom.eventCategory.style.setProperty("--category-pale", `${category.color}18`);
    dom.eventCategory.style.setProperty("--category-text", category.color);
    dom.eventEvidence.textContent = tf("{level} 級證據", { level: event.evidence });
    dom.eventTitle.textContent = event.title;
    dom.eventSummary.textContent = event.summary;
    dom.eventPerson.textContent = event.person;
    dom.eventPlace.textContent = placeLabel || tx("園地整體");

    const source = sources[event.sourceId];
    dom.eventSource.textContent = source?.short || tx("來源待補");
    if (source?.url) {
      dom.eventSourceLink.href = source.url;
      dom.eventSourceLink.hidden = false;
    } else {
      dom.eventSourceLink.hidden = true;
      dom.eventSourceLink.removeAttribute("href");
    }


    dom.balloonYear.textContent = event.date;
    dom.balloonTitle.textContent = event.title;
    dom.balloonPlace.textContent = placeLabel || "";
    dom.balloonSummary.textContent = event.summary;
    dom.balloon.classList.toggle("is-managed", Boolean(leafletMap));
    dom.balloon.classList.toggle("is-nonsite", !event.placeId && Boolean(event.placeText));
    dom.balloon.hidden =
      !(event.placeId || event.placeText) || !dom.layerMarkers.checked;
  }

  function renderBoundaryOverlay() {
    dom.mapCanvas.classList.toggle("is-public-era", state.year >= 1974);
    if (!parcelGeometry) return;
    if (leafletMap && window.L) {
      const publicEra = state.year >= 1974;
      const toLatLngs = (coords) => coords.map(([lon, lat]) => [lat, lon]);
      const latLngs = toLatLngs(publicEra ? parcelGeometry.current : parcelGeometry.full);
      const style = {
        color: publicEra ? "#1f4b3f" : "#7c533f",
        weight: publicEra ? 3.5 : 3,
        dashArray: publicEra ? null : "8 6",
        fillColor: publicEra ? "#315d4d" : "#7c533f",
        fillOpacity: publicEra ? 0.3 : 0.14,
        interactive: false
      };
      const label = tx(publicEra ? "現園邊界" : "宅園範圍（推定）");
      if (!leafletBoundaryShape) {
        leafletBoundaryShape = window.L.polygon(latLngs, style)
          .bindTooltip(label, {
            permanent: true,
            direction: "top",
            className: "boundary-leaflet-tooltip"
          })
          .addTo(leafletBoundaryLayer);
      } else {
        leafletBoundaryShape.setLatLngs(latLngs);
        leafletBoundaryShape.setStyle(style);
        leafletBoundaryShape.setTooltipContent(label);
      }
      return;
    }

    const toSvgPoints = (coords) =>
      coords
        .map(([lon, lat]) => {
          const point = geoToMap(lon, lat);
          const x = point.x * 1000;
          const y = point.y * 1000;
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(" ");

    const fullFrame = mapBounds(parcelGeometry.full);
    const currentFrame = mapBounds(parcelGeometry.current);
    dom.boundaryFull.setAttribute("points", toSvgPoints(parcelGeometry.full));
    dom.boundaryCurrent.setAttribute("points", toSvgPoints(parcelGeometry.current));
    dom.boundaryLabelFull.setAttribute("x", `${fullFrame.x * 1000}`);
    dom.boundaryLabelFull.setAttribute("y", `${Math.max(18, fullFrame.y * 1000 - 5)}`);
    dom.boundaryLabelCurrent.setAttribute("x", `${currentFrame.x * 1000}`);
    dom.boundaryLabelCurrent.setAttribute(
      "y",
      `${Math.min(988, (currentFrame.y + currentFrame.h) * 1000 + 12)}`
    );
  }

  function mapBounds(coords) {
    const points = coords.map(([lon, lat]) => geoToMap(lon, lat));
    const xs = points.map((point) => point.x);
    const ys = points.map((point) => point.y);
    const x = Math.min(...xs);
    const y = Math.min(...ys);
    return {
      x,
      y,
      w: Math.max(...xs) - x,
      h: Math.max(...ys) - y
    };
  }

  function renderEventOutline(activeEvent) {
    if (!leafletEventOutlineLayer || !leafletMap) return;
    clearLeafletLayerGroup(leafletEventOutlineLayer);
    delete dom.mapCanvas.dataset.eventOutline;
    activeEventOutlineBounds = null;
    if (state.mapMode !== "macau" || !activeEvent.placeId) return;
    const place = places.get(activeEvent.placeId);
    if (!place) return;

    const style = {
      color: "#b5452f",
      weight: 3,
      opacity: 0.95,
      fillColor: "#b5452f",
      fillOpacity: 0.1,
      dashArray: "6 4",
      interactive: false
    };
    const label = place.outlineNote
      ? tf("{place}｜{note}", { place: place.name, note: place.outlineNote })
      : place.name;

    if (place.outlineId && placeOutlineFeatures.has(place.outlineId)) {
      const source = placeOutlineFeatures.get(place.outlineId);
      const layer = window.L.geoJSON(source, {
        style: (feature) => ({
          ...style,
          fill: feature.geometry.type.includes("Polygon")
        }),
        interactive: false
      });
      layer.eachLayer((item) => {
        item.bindTooltip(label, {
          direction: "top",
          sticky: true,
          className: "place-outline-tooltip"
        });
      });
      leafletEventOutlineLayer.addLayer(layer);
      activeEventOutlineBounds = layer.getBounds();
      dom.mapCanvas.dataset.eventOutline = place.outlineId;
      return;
    }

    if (place.outlineRadius) {
      const center = parcelFrame || { ...geoToMap(113.543, 22.200), w: 0.001, h: 0.001 };
      const [longitude, latitude] = mapToGeo(
        center.x + (place.x / 100) * center.w,
        center.y + (place.y / 100) * center.h
      );
      const circle = window.L.circle([latitude, longitude], {
        ...style,
        radius: place.outlineRadius
      }).bindTooltip(label, {
        direction: "top",
        sticky: true,
        className: "place-outline-tooltip"
      });
      leafletEventOutlineLayer.addLayer(circle);
      activeEventOutlineBounds = circle.getBounds();
      dom.mapCanvas.dataset.eventOutline = `${place.id}:approximate`;
    }
  }

  function renderRegionNetwork() {
    if (!dom.regionNodes || !dom.regionRoutes) return;
    const SVG_NS = "http://www.w3.org/2000/svg";
    if (leafletMap && window.L) {
      clearLeafletLayerGroup(leafletRegionLayer);
      const nodesById = new Map(data.familyPlaces.map((place) => [place.id, place]));
      data.familyRoutes.forEach((route) => {
        const from = nodesById.get(route.from);
        const to = nodesById.get(route.to);
        if (!from || !to) return;
        const active =
          state.year >= route.fromYear && state.year >= from.from && state.year <= to.to;
        if (!active) return;
        window.L.polyline(
          [[from.lat, from.lon], [to.lat, to.lon]],
          {
            color: "#b5452f",
            weight: 2.5,
            opacity: 0.86,
            dashArray: "8 6",
            interactive: false
          }
        )
          .bindTooltip(route.label, {
            permanent: true,
            direction: "center",
            className: "region-route-tooltip"
          })
          .addTo(leafletRegionLayer);
      });
      data.familyPlaces.forEach((place) => {
        const visible = state.year >= place.from && state.year <= place.to;
        const color =
          place.kind === "core" ? "#315d4d" : place.kind === "origin" ? "#7d5944" : "#b35c43";
        const marker = window.L.circleMarker([place.lat, place.lon], {
          radius: place.kind === "core" ? 8 : 7,
          color: "#fff8ed",
          weight: 2,
          fillColor: color,
          fillOpacity: visible ? 1 : 0.28,
          opacity: visible ? 1 : 0.35
        })
          .bindTooltip(place.name, {
            permanent: true,
            direction: "right",
            offset: [8, 0],
            className: "region-node-tooltip"
          })
          .addTo(leafletRegionLayer);
        const announce = () => {
          const source = sources[place.sourceId];
          showToast(
            tf("{name}｜{detail}｜{source}", {
              name: place.name,
              detail: place.detail,
              source: source?.short || tx("來源待核")
            })
          );
        };
        marker.on("click", announce);
        marker.on("add", () => {
          marker.getElement()?.setAttribute(
            "aria-label",
            tf("{name}：{detail}", { name: place.name, detail: place.detail })
          );
        });
      });
      return;
    }

    const project = (lon, lat) => {
      const point = projectGeo(lon, lat, data.baseMap.regionBounds);
      return { x: point.x * 1000, y: point.y * 1000 };
    };
    const nodePositions = new Map(
      data.familyPlaces.map((place) => [place.id, project(place.lon, place.lat)])
    );
    const nodesById = new Map(data.familyPlaces.map((place) => [place.id, place]));
    dom.regionRoutes.replaceChildren();
    dom.regionNodes.replaceChildren();

    data.familyRoutes.forEach((route) => {
      const from = nodesById.get(route.from);
      const to = nodesById.get(route.to);
      const p1 = nodePositions.get(route.from);
      const p2 = nodePositions.get(route.to);
      if (!from || !to || !p1 || !p2) return;
      const active =
        state.year >= route.fromYear && state.year >= from.from && state.year <= to.to;
      if (!active) return;
      const path = document.createElementNS(SVG_NS, "path");
      const bend = route.from === "chaolian" ? -38 : 34;
      path.setAttribute(
        "d",
        `M${p1.x} ${p1.y} Q${(p1.x + p2.x) / 2} ${(p1.y + p2.y) / 2 + bend} ${p2.x} ${p2.y}`
      );
      path.setAttribute("class", `region-route${active ? " is-active" : ""}`);
      dom.regionRoutes.append(path);
      const label = document.createElementNS(SVG_NS, "text");
      label.setAttribute("class", "region-route-label");
      label.setAttribute("x", String((p1.x + p2.x) / 2));
      label.setAttribute("y", String((p1.y + p2.y) / 2 + bend - 8));
      label.textContent = route.label;
      dom.regionRoutes.append(label);
    });

    data.familyPlaces.forEach((place) => {
      const pos = nodePositions.get(place.id);
      const visible = state.year >= place.from && state.year <= place.to;
      const group = document.createElementNS(SVG_NS, "g");
      group.setAttribute("class", `region-node${visible ? " is-active" : " is-dim"}`);
      group.setAttribute("tabindex", "0");
      group.setAttribute("role", "button");
      group.setAttribute("aria-label", tf("{name}：{detail}", {
        name: place.name,
        detail: place.detail
      }));
      const color =
        place.kind === "core" ? "#315d4d" : place.kind === "origin" ? "#7d5944" : "#b35c43";
      group.style.setProperty("--node-color", color);

      const pulse = document.createElementNS(SVG_NS, "circle");
      pulse.setAttribute("cx", String(pos.x));
      pulse.setAttribute("cy", String(pos.y));
      pulse.setAttribute("r", place.kind === "core" ? "16" : "13");
      pulse.setAttribute("fill", "none");
      pulse.setAttribute("stroke", color);
      pulse.setAttribute("stroke-opacity", "0.22");

      const dot = document.createElementNS(SVG_NS, "circle");
      dot.setAttribute("cx", String(pos.x));
      dot.setAttribute("cy", String(pos.y));
      dot.setAttribute("r", place.kind === "core" ? "11" : "9");

      const label = document.createElementNS(SVG_NS, "text");
      label.setAttribute("x", String(pos.x + 18));
      label.setAttribute("y", String(pos.y - 2));
      label.textContent = place.name;

      const detail = document.createElementNS(SVG_NS, "text");
      detail.setAttribute("class", "region-node-detail");
      detail.setAttribute("x", String(pos.x + 18));
      detail.setAttribute("y", String(pos.y + 18));
      const detailLimit = state.locale === "en" ? 32 : 17;
      detail.textContent = tf("{level}級 · {detail}", {
        level: place.evidence,
        detail: `${place.detail.slice(0, detailLimit)}${place.detail.length > detailLimit ? "…" : ""}`
      });

      group.append(pulse, dot, label, detail);
      const announce = () => {
        const source = sources[place.sourceId];
        showToast(tf("{name}｜{detail}｜{source}", {
          name: place.name,
          detail: place.detail,
          source: source?.short || tx("來源待核")
        }));
      };
      group.addEventListener("click", announce);
      group.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          announce();
        }
      });
      dom.regionNodes.append(group);
    });
  }

  function renderMarkers(activeEvent) {
    dom.hotspots.replaceChildren();
    if (!dom.layerMarkers.checked) {
      dom.balloon.hidden = true;
      if (leafletMap) clearLeafletLayerGroup(leafletMarkerLayer);
      return;
    }
    if (leafletMap && window.L) {
      dom.balloon.hidden = true;
      clearLeafletLayerGroup(leafletMarkerLayer);
      leafletActiveMarker = null;
      const center = parcelFrame || { ...geoToMap(113.543, 22.200), w: 0.001, h: 0.001 };
      const visiblePlaces = data.places;
      visiblePlaces.forEach((place) => {
        const placeEvents = events.filter(
          (event) => event.placeId === place.id && event.year <= state.year
        );
        const latest =
          place.id === activeEvent.placeId
            ? activeEvent
            : placeEvents[placeEvents.length - 1];
        if (!latest || !state.activeCategories.has(latest.category)) return;
        const mapPoint = {
          x: center.x + (place.x / 100) * center.w,
          y: center.y + (place.y / 100) * center.h
        };
        const [longitude, latitude] = mapToGeo(mapPoint.x, mapPoint.y);
        const category = data.categories[latest.category];
        const icon = window.L.divIcon({
          className: "leaflet-event-icon",
          html: `<span class="leaflet-event-dot${latest.id === activeEvent.id ? " is-active" : ""}" style="--category-color:${category.color}"></span>`,
          iconSize: [18, 18],
          iconAnchor: [9, 9]
        });
        const marker = window.L.marker([latitude, longitude], {
          icon,
          keyboard: true,
          title: `${latest.date} ${latest.title}`
        })
          .bindTooltip(place.name, {
            direction: "right",
            offset: [9, 0],
            className: "event-leaflet-tooltip"
          })
          .addTo(leafletMarkerLayer);
        marker.on("click", () => selectEvent(latest.id, { source: "map" }));
        marker.on("add", () => {
          marker.getElement()?.setAttribute(
            "aria-label",
            tf("{name}：{title}", { name: place.name, title: latest.title })
          );
        });
        if (latest.id === activeEvent.id) leafletActiveMarker = marker;
      });
      if (leafletActiveMarker || (!activeEvent.placeId && activeEvent.placeText)) {
        dom.balloon.hidden = false;
        requestAnimationFrame(positionBalloon);
      }
      return;
    }

    const center = geoToMap(113.543, 22.200);
    const frame = parcelFrame || { ...center, w: 0.001, h: 0.001 };
    const visiblePlaces = data.places;

    visiblePlaces.forEach((place) => {
      const placeEvents = events.filter(
        (event) => event.placeId === place.id && event.year <= state.year
      );
      const latest =
        place.id === activeEvent.placeId
          ? activeEvent
          : placeEvents[placeEvents.length - 1];
      if (!latest) return;
      if (!state.activeCategories.has(latest.category)) return;

      const marker = document.createElement("button");
      marker.type = "button";
      marker.className = `hotspot${activeEvent.id === latest.id ? " is-active" : ""}`;
      const x = frame.x + (place.x / 100) * frame.w;
      const y = frame.y + (place.y / 100) * frame.h;
      marker.style.left = `${x * 100}%`;
      marker.style.top = `${y * 100}%`;
      marker.style.setProperty("--category-color", data.categories[latest.category].color);
      marker.dataset.placeId = place.id;
      marker.setAttribute("aria-label", tf("{name}：{title}", {
        name: place.name,
        title: latest.title
      }));
      marker.addEventListener("pointerdown", (event) => event.stopPropagation());

      const dot = document.createElement("span");
      dot.className = "hotspot-dot";
      const label = document.createElement("span");
      label.className = "hotspot-label";
      label.textContent = place.name;
      marker.append(dot, label);
      marker.addEventListener("click", (event) => {
        event.stopPropagation();
        selectEvent(latest.id, { source: "map" });
      });
      dom.hotspots.append(marker);
    });

    requestAnimationFrame(positionBalloon);
  }

  function renderTimeline(activeEvent) {
    const pct = yearPercent(state.year);
    dom.yearSlider.value = state.year;
    dom.yearInput.value = state.year;
    dom.progress.style.width = `${pct}%`;
    dom.thumb.style.left = `${pct}%`;
    dom.yearBubble.style.left = `${pct}%`;
    dom.yearBubble.style.transform =
      pct < 12 ? "translateX(0)" : pct > 88 ? "translateX(-100%)" : "translateX(-50%)";
    dom.yearBubbleText.textContent = tf("{year}年 · {title}", {
      year: formatYear(state.year),
      title: activeEvent.title
    });
    dom.eventTicks.querySelectorAll(".timeline-tick").forEach((tick) => {
      tick.classList.toggle("is-active", tick.dataset.eventId === activeEvent.id);
    });
  }

  function renderPeriodEvents(period, activeEvent) {
    const periodEvents = events.filter(
      (event) => event.year >= period.from && event.year <= period.to
    );
    dom.eventCount.textContent = tf("{count} 條", { count: periodEvents.length });
    dom.eventList.replaceChildren();
    periodEvents.forEach((event) => {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.className = event.id === activeEvent.id ? "is-active" : "";
      button.dataset.eventId = event.id;
      const time = document.createElement("time");
      time.textContent = event.date;
      const title = document.createElement("span");
      title.textContent = event.title;
      button.append(time, title);
      button.addEventListener("click", () => selectEvent(event.id, { source: "list" }));
      li.append(button);
      dom.eventList.append(li);
    });
  }

  function renderFamilyChain(activeEvent) {
    dom.familyChain.replaceChildren();
    const visible = data.people.filter((person) => {
      if (person.start != null && person.end != null) {
        return state.year >= person.start && state.year <= person.end;
      }
      return person.markerYear === state.year;
    });
    if (!visible.length) {
      const note = document.createElement("span");
      note.className = "family-empty";
      note.textContent = tx("此年沒有可確認的在世主幹人物");
      dom.familyChain.append(note);
      return;
    }
    visible.forEach((person) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "family-node is-current";
      button.textContent = shortPersonName(person.name);
      button.addEventListener("click", openFamilyDialog);
      dom.familyChain.append(button);
    });
  }

  function renderFamilyTimeline() {
    dom.familyTimeline.replaceChildren();
    data.people.forEach((person) => {
      const row = document.createElement("div");
      const visible =
        person.start != null && person.end != null
          ? state.year >= person.start && state.year <= person.end
          : state.year === person.markerYear;
      row.className = `family-axis-row${visible ? " is-visible" : ""}`;
      row.dataset.personId = person.id;

      const label = document.createElement("span");
      label.className = "family-axis-name";
      label.innerHTML = `<b>${tf("{generation}世", { generation: person.generation })}</b>${shortPersonName(person.name)}`;

      const lane = document.createElement("div");
      lane.className = "family-axis-lane";

      if (person.start != null && person.end != null) {
        const start = Math.max(person.start, data.minYear);
        const end = Math.min(person.end, data.maxYear);
        const bar = document.createElement("span");
        bar.className = "family-life-bar";
        bar.style.left = `${yearPercent(start)}%`;
        bar.style.width = `${Math.max(0.7, yearPercent(end) - yearPercent(start))}%`;
        if (state.year >= person.start && state.year <= person.end) {
          bar.classList.add("is-living");
        }
        const dates = document.createElement("span");
        dates.className = "family-axis-dates";
        dates.textContent = person.dates;
        dates.style.left = `${yearPercent(start)}%`;
        lane.append(bar, dates);
      } else {
        const marker = document.createElement("span");
        marker.className = "family-uncertain-node";
        marker.style.left = `${yearPercent(person.markerYear)}%`;
        marker.title = tx("生卒年待考");
        const dates = document.createElement("span");
        dates.className = "family-axis-dates";
        dates.textContent = person.markerYear === 1947 ? tx("1947修譜") : tx("生卒待考");
        dates.style.left = `${yearPercent(person.markerYear)}%`;
        lane.append(marker, dates);
      }

      row.append(label, lane);
      dom.familyTimeline.append(row);
    });
  }

  function renderStaticChrome() {
    dom.periodBands.replaceChildren();
    data.periods.forEach((period) => {
      const band = document.createElement("span");
      band.className = "period-band";
      const left = yearPercent(period.from);
      const right = yearPercent(period.to + 1);
      band.style.left = `${left}%`;
      band.style.width = `${right - left}%`;
      band.style.setProperty("--band-color", period.from < 1927 ? "#c4d7cd" : period.from < 1973 ? "#ead3c9" : "#ecdfbf");
      dom.periodBands.append(band);
    });

    dom.eventTicks.replaceChildren();
    const sameYear = new Map();
    events.forEach((event) => {
      const group = sameYear.get(event.year) || [];
      group.push(event.id);
      sameYear.set(event.year, group);
    });
    events.forEach((event) => {
      const tick = document.createElement("button");
      tick.type = "button";
      tick.className = "timeline-tick";
      tick.dataset.eventId = event.id;
      tick.style.left = `${yearPercent(event.year)}%`;
      const group = sameYear.get(event.year);
      if (group.length > 1) {
        const offset = (group.indexOf(event.id) - (group.length - 1) / 2) * 8;
        tick.style.setProperty("--tick-shift", `${offset}px`);
      }
      tick.style.setProperty("--tick-color", data.categories[event.category].color);
      tick.title = tf("{date} {title}", { date: event.date, title: event.title });
      tick.setAttribute("aria-label", tick.title);
      tick.addEventListener("click", () => selectEvent(event.id, { source: "tick" }));
      dom.eventTicks.append(tick);
    });

    const axisYears = [1870, 1900, 1925, 1950, 1975, 2000, 2025];
    dom.yearAxis.replaceChildren();
    axisYears.forEach((year) => {
      const label = document.createElement("span");
      label.className = "axis-label";
      label.style.left = `${yearPercent(year)}%`;
      label.textContent = year;
      dom.yearAxis.append(label);
    });
  }

  function renderSources() {
    dom.sourceList.replaceChildren();
    Object.values(sources)
      .filter((source, index, list) => list.findIndex((item) => item.short === source.short) === index)
      .forEach((source) => {
        const li = document.createElement("li");
        if (source.url) {
          const link = document.createElement("a");
          link.href = source.url;
          link.target = "_blank";
          link.rel = "noopener";
          link.textContent = `${source.citation} ${source.rights || ""}`;
          li.append(link);
        } else {
          const text = document.createElement("span");
          text.textContent = `${source.citation} ${source.rights || ""}`;
          li.append(text);
        }
        dom.sourceList.append(li);
      });
  }

  function renderGenealogy() {
    const order = ["lujiu", "lianruo", "xuanzhong", "yiruo", "xingyuan"];
    const people = order.map((id) => data.people.find((person) => person.id === id)).filter(Boolean);
    dom.genealogyTree.replaceChildren();
    people.forEach((person, index) => {
      const row = document.createElement("div");
      row.className = "generation-row";
      const gen = document.createElement("span");
      gen.className = "generation-number";
      gen.textContent = person.generation;
      const card = document.createElement("div");
      card.className = "person-card";
      const name = document.createElement("strong");
      name.textContent = person.name;
      const detail = document.createElement("span");
      detail.textContent = `${person.dates} · ${person.role}`;
      card.append(name, detail);
      row.append(gen, card);
      dom.genealogyTree.append(row);
    });
  }

  function renderSearch(query) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      dom.searchResults.hidden = true;
      dom.searchResults.replaceChildren();
      return;
    }

    const searchable = [
      ...events.map((event) => ({
        type: "event",
        label: event.title,
        meta: `${event.date} · ${data.categories[event.category].label}`,
        text: [event.title, event.summary, event.person, event.date].join(" "),
        eventId: event.id
      })),
      ...data.people.map((person) => ({
        type: "person",
        label: person.name,
        meta: tx("譜系人物"),
        text: [person.name, person.role, person.dates].join(" "),
        personId: person.id
      })),
      ...data.places.map((place) => ({
        type: "place",
        label: place.name,
        meta: tx("空間節點"),
        text: [place.name, place.description].join(" "),
        placeId: place.id
      }))
    ];

    const results = searchable
      .filter((item) => item.text.toLowerCase().includes(normalized))
      .slice(0, 12);
    dom.searchResults.replaceChildren();

    if (!results.length) {
      const empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = tx("沒有找到相關人物、園景或事件");
      dom.searchResults.append(empty);
    } else {
      results.forEach((result) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "search-result";
        const badge = document.createElement("span");
        badge.className = "search-result-year";
        badge.textContent =
          result.type === "event"
            ? tx("事件")
            : result.type === "person"
              ? tx("人物")
              : tx("地點");
        const body = document.createElement("strong");
        body.textContent = result.label;
        const meta = document.createElement("small");
        meta.textContent = result.meta;
        button.append(badge, body, meta);
        button.addEventListener("click", () => {
          dom.searchResults.hidden = true;
          dom.searchInput.value = "";
          if (result.type === "event") {
            selectEvent(result.eventId, { source: "search" });
          } else if (result.type === "person") {
            openFamilyDialog();
          } else {
            const placeEvent = [...events]
              .reverse()
              .find((event) => event.placeId === result.placeId && event.year <= state.year);
            if (placeEvent) selectEvent(placeEvent.id, { source: "search" });
          }
        });
        dom.searchResults.append(button);
      });
    }
    dom.searchResults.hidden = false;
  }

  function openFamilyDialog() {
    if (typeof dom.familyDialog.showModal === "function") {
      dom.familyDialog.showModal();
    } else {
      dom.familyDialog.setAttribute("open", "");
    }
  }

  function openSourcesDialog() {
    if (typeof dom.sourcesDialog.showModal === "function") {
      dom.sourcesDialog.showModal();
    } else {
      dom.sourcesDialog.setAttribute("open", "");
    }
  }

  function openPlanDialog() {
    const period = findPeriod(state.year);
    dom.planDialogTitle.textContent = period.planTitle;
    dom.planDialogImage.src = `assets/${period.plan}.webp`;
    dom.planDialogImage.alt = period.planTitle;
    dom.planDialogCaption.textContent = period.planCaption;
    if (typeof dom.planDialog.showModal === "function") {
      dom.planDialog.showModal();
    } else {
      dom.planDialog.setAttribute("open", "");
    }
  }

  function updateUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set("year", String(state.year));
    url.searchParams.set("lang", state.locale);
    if (state.mapMode === "region") {
      url.searchParams.set("view", "region");
    } else {
      url.searchParams.delete("view");
    }
    const event = currentEvent();
    if (state.eventId && event && event.year === state.year) {
      url.searchParams.set("event", state.eventId);
    } else {
      url.searchParams.delete("event");
    }
    history.replaceState(null, "", url);
  }

  function restoreUrl() {
    const params = new URLSearchParams(window.location.search);
    const year = Number(params.get("year"));
    const eventId = params.get("event");
    state.mapMode = params.get("view") === "region" ? "region" : "macau";
    const event = eventId ? eventById(eventId) : null;
    if (event) {
      state.eventId = event.id;
      state.year = event.year;
    } else if (Number.isFinite(year) && year >= data.minYear && year <= data.maxYear) {
      state.year = year;
    }
  }

  function fitMapCanvas() {
    if (leafletMap) {
      dom.mapCanvas.style.width = "100%";
      dom.mapCanvas.style.height = "100%";
      dom.mapCanvas.style.left = "0";
      dom.mapCanvas.style.top = "0";
      leafletMap.invalidateSize({ animate: false });
      return;
    }
    const stageRect = dom.mapStage.getBoundingClientRect();
    const naturalW =
      state.mapMode === "region"
        ? dom.regionalBaseImage.naturalWidth || 3205
        : dom.baseMap.naturalWidth || 4195;
    const naturalH =
      state.mapMode === "region"
        ? dom.regionalBaseImage.naturalHeight || 1815
        : dom.baseMap.naturalHeight || 2165;
    const ratio = naturalW / naturalH;
    const availableW = Math.max(280, stageRect.width - (window.innerWidth < 900 ? 22 : 58));
    const availableH = Math.max(260, stageRect.height - (window.innerWidth < 900 ? 112 : 90));
    let width = availableW;
    let height = width / ratio;
    if (height > availableH) {
      height = availableH;
      width = height * ratio;
    }
    dom.mapCanvas.style.width = `${width}px`;
    dom.mapCanvas.style.height = `${height}px`;
    dom.mapCanvas.style.left = `${(stageRect.width - width) / 2}px`;
    dom.mapCanvas.style.top = `${(stageRect.height - height) / 2}px`;
    applyTransform();
  }

  function applyTransform(animated = false) {
    if (leafletMap) {
      dom.zoomLabel.textContent = `${Math.round(state.scale * 100)}%`;
      return;
    }
    dom.mapCanvas.classList.toggle("is-animated", animated && !reducedMotion.matches);
    dom.mapCanvas.style.transform = `translate3d(${state.tx}px, ${state.ty}px, 0) scale(${state.scale})`;
    dom.zoomLabel.textContent = `${Math.round(state.scale * 100)}%`;
  }

  function clampPan() {
    if (leafletMap) return;
    const maxShiftX = dom.mapCanvas.offsetWidth * (state.scale - 1) / 2;
    const maxShiftY = dom.mapCanvas.offsetHeight * (state.scale - 1) / 2;
    state.tx = clamp(state.tx, -maxShiftX, maxShiftX);
    state.ty = clamp(state.ty, -maxShiftY, maxShiftY);
  }

  function setZoom(nextScale, animated = false) {
    if (leafletMap) {
      state.scale = clamp(nextScale, 0.25, 8);
      const targetZoom = clamp(baseZoom() + Math.log2(state.scale), 8, 19);
      leafletMap.setZoom(targetZoom, { animate: animated && !reducedMotion.matches });
      dom.zoomLabel.textContent = `${Math.round(state.scale * 100)}%`;
      return;
    }
    state.scale = clamp(nextScale, 1, 3.5);
    clampPan();
    applyTransform(animated);
    if (state.mapMode === "macau" && state.scale >= 1.7) renderMarkers(currentEvent());
  }

  function resetMap() {
    if (leafletMap) {
      state.scale = 1;
      state.tx = 0;
      state.ty = 0;
      dom.zoomLabel.textContent = "100%";
      setLeafletView(true);
      return;
    }
    state.scale = 1;
    state.tx = 0;
    state.ty = 0;
    applyTransform(true);
  }

  function positionBalloon() {
    if (dom.balloon.hidden) return;
    if (leafletMap && dom.balloon.classList.contains("is-managed")) {
      const stageRect = dom.mapStage.getBoundingClientRect();
      const mapRect = dom.leafletMap.getBoundingClientRect();
      const cardWidth = dom.balloon.offsetWidth || 340;
      const cardHeight = dom.balloon.offsetHeight || 180;
      const offsetX = mapRect.left - stageRect.left;
      const offsetY = mapRect.top - stageRect.top;
      let markerPoint = null;
      if (leafletActiveMarker) {
        markerPoint = leafletMap.latLngToContainerPoint(leafletActiveMarker.getLatLng());
      }

      let boundary = {
        left: stageRect.width / 2 - 80,
        top: stageRect.height / 2 - 70,
        right: stageRect.width / 2 + 80,
        bottom: stageRect.height / 2 + 70
      };
      if (state.mapMode === "macau" && leafletBoundaryShape?.getBounds) {
        const bounds = leafletBoundaryShape.getBounds();
        const northWest = leafletMap.latLngToContainerPoint(bounds.getNorthWest());
        const southEast = leafletMap.latLngToContainerPoint(bounds.getSouthEast());
        boundary = {
          left: offsetX + Math.min(northWest.x, southEast.x),
          top: offsetY + Math.min(northWest.y, southEast.y),
          right: offsetX + Math.max(northWest.x, southEast.x),
          bottom: offsetY + Math.max(northWest.y, southEast.y)
        };
      }
      if (state.mapMode === "macau" && activeEventOutlineBounds?.isValid?.()) {
        const northWest = leafletMap.latLngToContainerPoint(activeEventOutlineBounds.getNorthWest());
        const southEast = leafletMap.latLngToContainerPoint(activeEventOutlineBounds.getSouthEast());
        const outline = {
          left: offsetX + Math.min(northWest.x, southEast.x),
          top: offsetY + Math.min(northWest.y, southEast.y),
          right: offsetX + Math.max(northWest.x, southEast.x),
          bottom: offsetY + Math.max(northWest.y, southEast.y)
        };
        boundary = {
          left: Math.min(boundary.left, outline.left),
          top: Math.min(boundary.top, outline.top),
          right: Math.max(boundary.right, outline.right),
          bottom: Math.max(boundary.bottom, outline.bottom)
        };
      }

      const boundaryObstacle = {
        left: boundary.left - 4,
        top: boundary.top - 4,
        right: boundary.right + 4,
        bottom: boundary.bottom + 4
      };
      const controlObstacles = [
        "#map-search",
        ".map-period-card",
        "#map-legend",
        "#map-mode-switch",
        "#act-toggle-pane",
        ".map-credit",
        "#boundary-overlay"
      ]
        .map((selector) => dom.mapStage.querySelector(selector))
        .filter((element) => element && getComputedStyle(element).display !== "none")
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            left: rect.left - stageRect.left,
            top: rect.top - stageRect.top,
            right: rect.right - stageRect.left,
            bottom: rect.bottom - stageRect.top
          };
        });

      const gap = 22;
      const candidates = [
        { left: boundary.right + gap, top: boundary.top - 8 },
        { left: boundary.left - cardWidth - gap, top: boundary.top - 8 },
        { left: (boundary.left + boundary.right - cardWidth) / 2, top: boundary.top - cardHeight - gap },
        { left: (boundary.left + boundary.right - cardWidth) / 2, top: boundary.bottom + gap },
        { left: boundary.right + gap, top: boundary.bottom - cardHeight + 8 },
        { left: boundary.left - cardWidth - gap, top: boundary.bottom - cardHeight + 8 }
      ].map((candidate) => ({
        left: clamp(candidate.left, 12, stageRect.width - cardWidth - 12),
        top: clamp(candidate.top, 12, stageRect.height - cardHeight - 12),
        width: cardWidth,
        height: cardHeight
      }));

      const overlap = (a, b) =>
        Math.max(0, Math.min(a.left + a.width, b.right) - Math.max(a.left, b.left)) *
        Math.max(0, Math.min(a.top + a.height, b.bottom) - Math.max(a.top, b.top));
      const eventIndex = Math.max(0, events.findIndex((event) => event.id === currentEvent().id));
      const rotation = leafletActiveMarker ? 0 : eventIndex % candidates.length;
      const ordered = candidates.map((candidate, index) => ({
        ...candidate,
        order: (index - rotation + candidates.length) % candidates.length,
        boundaryOverlap: overlap(candidate, boundaryObstacle),
        controlOverlap: controlObstacles.reduce((sum, obstacle) => sum + overlap(candidate, obstacle), 0),
        distance: markerPoint
          ? Math.hypot(
              candidate.left + cardWidth / 2 - (offsetX + markerPoint.x),
              candidate.top + cardHeight / 2 - (offsetY + markerPoint.y)
            )
          : 0
      }));
      ordered.sort((a, b) =>
        a.boundaryOverlap - b.boundaryOverlap ||
        a.order - b.order ||
        a.controlOverlap - b.controlOverlap ||
        a.distance - b.distance
      );
      const preferLeft = eventIndex % 2 === 1;
      const preferredSide = ordered
        .filter((candidate) =>
          candidate.boundaryOverlap === 0 &&
          (preferLeft
            ? candidate.left + cardWidth <= boundary.left
            : candidate.left >= boundary.right)
        )
        .sort((a, b) => {
          const preferTop = Math.floor(eventIndex / 2) % 2 === 0;
          return (
            (preferTop ? a.top - b.top : b.top - a.top) ||
            a.controlOverlap - b.controlOverlap
          );
        });
      const position = preferredSide[0] || ordered[0];
      dom.balloon.style.left = `${position.left}px`;
      dom.balloon.style.top = `${position.top}px`;
      return;
    }
    if (leafletMap && leafletActiveMarker) {
      const point = leafletMap.latLngToContainerPoint(leafletActiveMarker.getLatLng());
      const mapRect = dom.leafletMap.getBoundingClientRect();
      const stageRect = dom.mapStage.getBoundingClientRect();
      const relativeX = mapRect.left - stageRect.left + point.x;
      const relativeY = mapRect.top - stageRect.top + point.y;
      const cardWidth = dom.balloon.offsetWidth || 340;
      const cardHeight = dom.balloon.offsetHeight || 260;
      dom.balloon.classList.toggle("is-below", relativeY < cardHeight + 18);
      dom.balloon.style.left = `${clamp(
        relativeX,
        12,
        stageRect.width - cardWidth - 12
      )}px`;
      dom.balloon.style.top = `${clamp(
        relativeY,
        18,
        stageRect.height - 22
      )}px`;
      return;
    }
    dom.balloon.classList.remove("is-below");
    const marker = dom.hotspots.querySelector(".hotspot.is-active");
    if (!marker) {
      dom.balloon.hidden = true;
      return;
    }
    const stageRect = dom.mapStage.getBoundingClientRect();
    const rect = marker.getBoundingClientRect();
    const left = clamp(rect.left - stageRect.left, 12, stageRect.width - 260);
    const top = clamp(rect.top - stageRect.top, 88, stageRect.height - 22);
    dom.balloon.style.left = `${left}px`;
    dom.balloon.style.top = `${top}px`;
  }

  function previousEvent() {
    const index = events.findIndex((event) => event.id === currentEvent().id);
    const targetIndex = index <= 0 ? 0 : index - 1;
    selectEvent(events[targetIndex].id, { source: "step" });
  }

  function nextEvent() {
    const index = events.findIndex((event) => event.id === currentEvent().id);
    const targetIndex = index >= events.length - 1 ? events.length - 1 : index + 1;
    selectEvent(events[targetIndex].id, { source: "step" });
  }

  function setPlaying(playing) {
    if (playing) {
      const startIndex = events.findIndex((event) => event.id === currentEvent().id);
      state.playIndex = Math.max(0, startIndex);
      dom.playButton.setAttribute("aria-label", tx("暫停"));
      dom.playButton.setAttribute("aria-pressed", "true");
      dom.playIcon.innerHTML = '<path d="M5 3h4v14H5zM11 3h4v14h-4z"/>';
      state.playTimer = window.setInterval(() => {
        state.playIndex += 1;
        if (state.playIndex >= events.length) {
          setPlaying(false);
          return;
        }
        selectEvent(events[state.playIndex].id, { source: "autoplay" });
      }, 1800 / state.speed);
    } else {
      if (state.playTimer) window.clearInterval(state.playTimer);
      state.playTimer = null;
      dom.playButton.setAttribute("aria-label", tx("播放"));
      dom.playButton.setAttribute("aria-pressed", "false");
      dom.playIcon.innerHTML = '<path d="m6 4 9 6-9 6z"/>';
    }
  }

  function togglePlaying() {
    setPlaying(!state.playTimer);
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add("is-visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
      dom.toast.classList.remove("is-visible");
    }, 2200);
  }

  async function shareCurrentView() {
    updateUrl();
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(tx("當前時間與事件鏈接已複製"));
    } catch {
      showToast(tx("請從地址欄複製當前鏈接"));
    }
  }

  function toggleCategory(categoryButton) {
    const category = categoryButton.dataset.category;
    if (state.activeCategories.has(category)) {
      if (state.activeCategories.size === 1) return;
      state.activeCategories.delete(category);
      categoryButton.classList.add("is-off");
      categoryButton.setAttribute("aria-pressed", "false");
    } else {
      state.activeCategories.add(category);
      categoryButton.classList.remove("is-off");
      categoryButton.setAttribute("aria-pressed", "true");
    }
    renderMarkers(currentEvent());
  }

  function bindEvents() {
    dom.yearSlider.addEventListener("input", (event) => {
      setYear(event.target.value, { source: "slider" });
    });
    dom.yearInput.addEventListener("change", (event) => {
      setYear(event.target.value, { source: "year-input" });
    });
    dom.playButton.addEventListener("click", togglePlaying);
    dom.speedButton.addEventListener("click", () => {
      state.speed = state.speed === 0.5 ? 1 : state.speed === 1 ? 2 : 0.5;
      dom.speedButton.textContent = `${state.speed}×`;
      dom.speedButton.setAttribute("aria-label", tf("播放速度 {speed} 倍", { speed: state.speed }));
      if (state.playTimer) {
        setPlaying(false);
        setPlaying(true);
      }
    });
    $("#act-prev").addEventListener("click", previousEvent);
    $("#act-next").addEventListener("click", nextEvent);
    $("#act-reset-map").addEventListener("click", resetMap);
    $("#act-zoom-in").addEventListener("click", () => setZoom(state.scale + 0.25, true));
    $("#act-zoom-out").addEventListener("click", () => setZoom(state.scale - 0.25, true));
    dom.modeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        state.mapMode = button.dataset.mapMode;
        resetMap();
        render();
        updateUrl();
        requestAnimationFrame(() => {
          fitMapCanvas();
          renderRegionNetwork();
        });
      });
    });
    $("#balloon-close").addEventListener("click", () => {
      dom.balloon.hidden = true;
    });
    $("#boundary-overlay").addEventListener("click", openPlanDialog);
    $("#boundary-overlay").addEventListener("pointerdown", (event) => event.stopPropagation());
    dom.layersButton.addEventListener("click", () => {
      const expanded = dom.layersButton.getAttribute("aria-expanded") === "true";
      dom.layersButton.setAttribute("aria-expanded", String(!expanded));
      dom.layerPopover.hidden = expanded;
    });
    dom.layerPopover.addEventListener("change", () => {
      dom.mapCanvas.classList.toggle("markers-hidden", !dom.layerMarkers.checked);
      dom.mapCanvas.classList.toggle("labels-hidden", !dom.layerLabels.checked);
      dom.mapCanvas.classList.toggle("boundary-hidden", !dom.layerBoundary.checked);
      syncLeafletLayers();
      renderMarkers(currentEvent());
      renderEvent(currentEvent());
    });
    $("#act-genealogy").addEventListener("click", openFamilyDialog);
    $("#act-open-family").addEventListener("click", openFamilyDialog);
    $("#act-sources").addEventListener("click", openSourcesDialog);
    $("#act-share").addEventListener("click", shareCurrentView);
    dom.localeSelect.addEventListener("change", (event) => {
      setLocale(event.target.value, { source: "locale-switch" });
    });
    dom.togglePane.addEventListener("click", () => {
      const collapsed = dom.workspace.classList.toggle("is-pane-collapsed");
      dom.mapViewport.classList.toggle("is-expanded", collapsed);
      dom.togglePane.setAttribute("aria-expanded", String(!collapsed));
      dom.togglePane.textContent = collapsed ? tx("展開編年") : tx("收起編年");
      window.setTimeout(fitMapCanvas, reducedMotion.matches ? 0 : 260);
      requestAnimationFrame(positionBalloon);
    });
    document.querySelectorAll("#map-legend button").forEach((button) => {
      button.setAttribute("aria-pressed", "true");
      button.addEventListener("click", () => toggleCategory(button));
    });
    dom.searchInput.addEventListener("input", (event) => renderSearch(event.target.value));
    dom.searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        dom.searchInput.value = "";
        renderSearch("");
        dom.searchInput.blur();
      }
      if (event.key === "Enter") {
        const first = dom.searchResults.querySelector(".search-result");
        if (first) first.click();
      }
    });
    document.addEventListener("pointerdown", (event) => {
      if (!dom.layerPopover.hidden && !dom.layerPopover.contains(event.target) && !dom.layersButton.contains(event.target)) {
        dom.layerPopover.hidden = true;
        dom.layersButton.setAttribute("aria-expanded", "false");
      }
      if (!dom.searchResults.hidden && !$("#map-search").contains(event.target)) {
        dom.searchResults.hidden = true;
      }
    });

    dom.mapCanvas.addEventListener("pointerdown", (event) => {
      if (leafletMap) return;
      if (event.button !== 0) return;
      state.dragging = true;
      state.dragStartX = event.clientX;
      state.dragStartY = event.clientY;
      state.originX = state.tx;
      state.originY = state.ty;
      dom.mapCanvas.classList.add("is-dragging");
      dom.mapCanvas.setPointerCapture(event.pointerId);
    });
    dom.mapCanvas.addEventListener("pointermove", (event) => {
      if (leafletMap) return;
      if (!state.dragging) return;
      state.tx = state.originX + event.clientX - state.dragStartX;
      state.ty = state.originY + event.clientY - state.dragStartY;
      clampPan();
      applyTransform();
      positionBalloon();
    });
    const endDrag = (event) => {
      if (leafletMap) return;
      state.dragging = false;
      dom.mapCanvas.classList.remove("is-dragging");
      if (event?.pointerId != null && dom.mapCanvas.hasPointerCapture(event.pointerId)) {
        dom.mapCanvas.releasePointerCapture(event.pointerId);
      }
    };
    dom.mapCanvas.addEventListener("pointerup", endDrag);
    dom.mapCanvas.addEventListener("pointercancel", endDrag);
    dom.mapCanvas.addEventListener("wheel", (event) => {
      if (leafletMap) return;
      event.preventDefault();
      setZoom(state.scale + (event.deltaY < 0 ? 0.16 : -0.16));
    }, { passive: false });
    dom.mapCanvas.addEventListener("dblclick", () => {
      if (!leafletMap) resetMap();
    });
    dom.mapStage.addEventListener("click", (event) => {
      if (event.target === dom.mapStage) dom.balloon.hidden = true;
    });

    document.addEventListener("keydown", (event) => {
      const tag = document.activeElement?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";
      if (event.key === "/" && !typing) {
        event.preventDefault();
        dom.searchInput.focus();
      } else if (event.key === " " && !typing) {
        event.preventDefault();
        togglePlaying();
      } else if (event.key === "ArrowLeft" && !typing) {
        event.preventDefault();
        shiftYear(event.shiftKey ? -10 : null, false);
      } else if (event.key === "ArrowRight" && !typing) {
        event.preventDefault();
        shiftYear(event.shiftKey ? 10 : null, true);
      } else if (["1", "2", "3"].includes(event.key) && !typing) {
        const layer = [
          dom.layerMarkers,
          dom.layerLabels,
          dom.layerBoundary
        ][Number(event.key) - 1];
        layer.checked = !layer.checked;
        layer.dispatchEvent(new Event("change", { bubbles: true }));
      } else if (event.key === "Escape") {
        dom.balloon.hidden = true;
      }
    });

    window.addEventListener("resize", () => {
      fitMapCanvas();
      positionBalloon();
    });
  }

  function shiftYear(offset, forward) {
    if (offset) {
      setYear(state.year + offset, { source: "keyboard" });
    } else if (forward) {
      nextEvent();
    } else {
      previousEvent();
    }
  }

  async function renderBoundary() {
    try {
      const response = await fetch("assets/parcels.geojson");
      if (!response.ok) return;
      const geojson = await response.json();
      const features = geojson.features;
      const all = features.flatMap((feature) => feature.geometry.coordinates[0]);
      const minLon = Math.min(...all.map((coord) => coord[0]));
      const maxLon = Math.max(...all.map((coord) => coord[0]));
      const minLat = Math.min(...all.map((coord) => coord[1]));
      const maxLat = Math.max(...all.map((coord) => coord[1]));
      const pad = 12;
      const width = 210 - pad * 2;
      const height = 145 - pad * 2;
      const toPoints = (coords) =>
        coords
          .map(([lon, lat]) => {
            const x = pad + ((lon - minLon) / (maxLon - minLon)) * width;
            const y = 145 - pad - ((lat - minLat) / (maxLat - minLat)) * height;
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(" ");
      const fullFeature = features.find((feature) => feature.properties.year === 1925);
      const currentFeature = features.find((feature) => feature.properties.year === 2026);
      parcelGeometry = {
        full: fullFeature.geometry.coordinates[0],
        current: currentFeature.geometry.coordinates[0]
      };
      parcelFrame = mapBounds([...parcelGeometry.full, ...parcelGeometry.current]);
      $("#boundary-full").setAttribute("points", toPoints(fullFeature.geometry.coordinates[0]));
      $("#boundary-current").setAttribute("points", toPoints(currentFeature.geometry.coordinates[0]));
      renderBoundaryOverlay();
      renderMarkers(currentEvent());
      positionBalloon();
    } catch {
      $("#boundary-overlay").hidden = true;
    }
  }

  async function loadPlaceOutlines() {
    try {
      const response = await fetch("assets/place-outlines.geojson");
      if (!response.ok) return;
      const geojson = await response.json();
      placeOutlineFeatures = new Map(
        geojson.features.map((feature) => [feature.properties.id, feature])
      );
      renderEventOutline(currentEvent());
      positionBalloon();
    } catch {
      placeOutlineFeatures = new Map();
    }
  }

  function init() {
    captureStaticContent();
    applyStaticContent();
    restoreUrl();
    initLeafletMap();
    renderStaticChrome();
    renderSources();
    renderGenealogy();
    bindEvents();
    render();
    renderBoundary();
    loadPlaceOutlines();
    fitMapCanvas();
    dom.baseMap.addEventListener("load", fitMapCanvas);
  }

  init();
})();
