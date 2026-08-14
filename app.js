(function () {
  const data = window.RouteSiteData;
  if (!data) return;

  const stopMap = new Map(data.stops.map((stop) => [stop.id, stop]));
  const stopListEl = document.getElementById("stop-list");
  const resetButton = document.getElementById("reset-map");

  const map = L.map("map", {
    zoomControl: true,
    scrollWheelZoom: true,
    attributionControl: true,
    fadeAnimation: true,
    zoomAnimation: true,
    markerZoomAnimation: true,
  }).setView(data.map.initialView.center, data.map.initialView.zoom);

  L.tileLayer(data.map.tileUrl, {
    attribution: data.map.tileAttribution,
    subdomains: "abcd",
    maxZoom: 20,
  }).addTo(map);

  const routePoints = data.routeOrder.map((id) => stopMap.get(id).location);
  const routeLine = L.polyline(routePoints, {
    color: "#c06a40",
    weight: 2.8,
    opacity: 0.5,
    dashArray: "7 9",
    lineCap: "round",
    lineJoin: "round",
    smoothFactor: 1.3,
  }).addTo(map);

  const markerLayer = L.layerGroup().addTo(map);
  const markers = new Map();
  let activeStopId = null;
  let hoverTimer = null;

  const defaultBounds = L.latLngBounds(routePoints).pad(0.17);
  map.fitBounds(defaultBounds, {
    padding: [24, 24],
  });

  function buildNumberIcon(order, active) {
    return L.divIcon({
      className: `marker-label${active ? " is-active" : ""}`,
      html: `<span>${order}</span>`,
      iconSize: active ? [26, 26] : [22, 22],
      iconAnchor: active ? [13, 13] : [11, 11],
    });
  }

  data.routeOrder.forEach((stopId) => {
    const stop = stopMap.get(stopId);
    const marker = L.circleMarker(stop.location, {
      radius: 6,
      color: "rgba(255, 250, 243, 0.95)",
      weight: 1.6,
      fillColor: "#365579",
      fillOpacity: 0.9,
    }).addTo(markerLayer);

    const numberIcon = L.marker(stop.location, {
      interactive: false,
      zIndexOffset: 1000,
      icon: buildNumberIcon(stop.order, false),
    }).addTo(markerLayer);

    markers.set(stopId, { marker, numberIcon });
  });

  function refreshMarkerState(stopId) {
    data.routeOrder.forEach((id) => {
      const stop = stopMap.get(id);
      const { marker, numberIcon } = markers.get(id);
      const isActive = id === stopId;

      marker.setStyle({
        radius: isActive ? 7.5 : 6,
        fillColor: isActive ? "#274667" : "#365579",
        color: isActive ? "#fffdf9" : "rgba(255, 250, 243, 0.95)",
        weight: isActive ? 2 : 1.6,
      });

      numberIcon.setIcon(buildNumberIcon(stop.order, isActive));
    });
  }

  function moveMapToStop(stopId) {
    const stop = stopMap.get(stopId);
    map.stop();
    map.flyTo(stop.location, stop.focusZoom || 16.2, {
      animate: true,
      duration: 0.55,
      easeLinearity: 0.22,
    });
  }

  function resetMapView() {
    map.stop();
    map.flyToBounds(defaultBounds, {
      padding: [24, 24],
      duration: 0.6,
      easeLinearity: 0.22,
    });
  }

  function setActiveStop(stopId) {
    activeStopId = stopId;
    refreshMarkerState(stopId);

    if (!stopId) {
      resetMapView();
      return;
    }

    moveMapToStop(stopId);
  }

  function scheduleActiveStop(stopId) {
    window.clearTimeout(hoverTimer);
    hoverTimer = window.setTimeout(() => {
      if (activeStopId !== stopId) {
        setActiveStop(stopId);
      }
    }, 70);
  }

  function openDetail(stopId) {
    window.open(`./detail.html?stop=${encodeURIComponent(stopId)}`, "_blank");
  }

  stopListEl.innerHTML = data.routeOrder
    .map((stopId) => {
      const stop = stopMap.get(stopId);
      const homeImages = (stop.homeImages || []).slice(0, 3);
      const galleryMarkup = homeImages.length
        ? homeImages
            .map(
              (src, index) => `
                <figure class="stop-gallery-photo">
                  <img src="${src}" alt="${stop.title} 圖片 ${index + 1}" loading="lazy" />
                </figure>
              `
            )
            .join("")
        : `
            <span class="gallery-placeholder">圖片占位</span>
            <span class="gallery-placeholder">圖片占位</span>
            <span class="gallery-placeholder">圖片占位</span>
          `;
      return `
        <article class="stop-card" data-stop-id="${stop.id}" tabindex="0">
          <div class="stop-order">${stop.order}</div>
          <div class="stop-copy">
            <h3>${stop.title}</h3>
            <p class="stop-summary">${stop.cardSummary}</p>
            <div class="stop-gallery" aria-hidden="true">
              ${galleryMarkup}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  stopListEl.querySelectorAll(".stop-card").forEach((card) => {
    const stopId = card.dataset.stopId;
    card.addEventListener("mouseenter", () => scheduleActiveStop(stopId));
    card.addEventListener("focus", () => scheduleActiveStop(stopId));
    card.addEventListener("click", () => openDetail(stopId));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDetail(stopId);
      }
    });
  });

  stopListEl.addEventListener("mouseleave", () => {
    window.clearTimeout(hoverTimer);
    setActiveStop(null);
  });

  resetButton.addEventListener("click", () => {
    window.clearTimeout(hoverTimer);
    setActiveStop(null);
  });

  map.on("click", () => {
    if (activeStopId) {
      openDetail(activeStopId);
    }
  });

  refreshMarkerState(null);
  routeLine.bringToBack();
})();
