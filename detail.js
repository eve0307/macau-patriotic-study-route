(function () {
  const data = window.RouteSiteData;
  if (!data) return;
  const sortedStops = [...data.stops].sort((a, b) => a.order - b.order);

  const params = new URLSearchParams(window.location.search);
  const stopId = params.get("stop");
  const stopIndex = sortedStops.findIndex((item) => item.id === stopId);
  const currentIndex = stopIndex >= 0 ? stopIndex : 0;
  const stop = sortedStops[currentIndex];
  const prevStop = sortedStops[currentIndex - 1] || null;
  const nextStop = sortedStops[currentIndex + 1] || null;
  const detailImages = stop.detailImages || [];
  const mediaVideo = stop.mediaVideo || "";
  const backgroundImage = stop.backgroundImage || "";
  document.body.classList.toggle("has-spot-background", Boolean(backgroundImage));
  if (backgroundImage) {
    document.body.style.setProperty("--detail-spot-image", `url("${backgroundImage}")`);
  } else {
    document.body.style.removeProperty("--detail-spot-image");
  }

  document.title = `${stop.title}｜研學點位詳情`;

  const content = document.getElementById("detail-content");
  const introParagraphs = [stop.detailLead, stop.intro]
    .filter(Boolean)
    .map((text) => `<p>${text}</p>`)
    .join("");

  const infoRows = (stop.detailTable || [
    { label: "歷史性質", value: stop.category },
    { label: "開設時間", value: "待補充" },
    { label: "歷史地址", value: "待補充" },
    { label: "相關人物", value: "待補充" },
    { label: "介紹", value: stop.intro || stop.detailLead || "待補充" },
  ])
    .map(
      (item) => `
        <div class="detail-info-row" role="row">
          <span role="rowheader">${item.label}</span>
          <div class="detail-info-value" role="cell">${item.value}</div>
        </div>
      `
    )
    .join("");

  const childSections = (stop.bodySections || [])
    .map(
      (child) => `
        <article class="detail-section-item">
          <h3>${child.heading}</h3>
          ${child.paragraphs.map(p => `<p>${p}</p>`).join("")}
          ${child.items.length ? `<ul>${child.items.map(p => `<li>${p}</li>`).join("")}</ul>` : ""}
        </article>
      `
    )
    .join("");

  const fallbackLabels = stop.placeholders.length
    ? stop.placeholders
    : ["圖片占位", "圖片占位", "圖片占位", "圖片占位"];

  const mediaItems = [
    ...(mediaVideo ? [{ type: "video", src: mediaVideo }] : []),
    ...((detailImages.length ? detailImages : fallbackLabels).map((item) => ({
      type: detailImages.length ? "image" : "placeholder",
      src: item,
    }))),
  ];

  const mediaCards = mediaItems
    .slice(0, Math.max(4, mediaItems.length || 4))
    .map((item, index) => {
      if (item.type === "video") {
        return `
          <button class="media-thumb media-thumb-video${index === 0 ? " is-active" : ""}" type="button" data-media-index="${index}" data-media-type="video" aria-label="播放${stop.title}點位影片">
            <video class="media-thumb-video-preview" muted playsinline preload="metadata">
              <source src="${item.src}" type="video/mp4" />
            </video>
          </button>
        `;
      }
      if (item.type === "image") {
        const photoIndex = mediaVideo ? index : index + 1;
        return `
          <button class="media-thumb${!mediaVideo && index === 0 ? " is-active" : ""}" type="button" data-media-index="${index}" data-media-type="image">
            <img src="${item.src}" alt="${stop.title} 縮圖 ${photoIndex}" loading="lazy" />
          </button>
        `;
      }
      if (detailImages.length) {
        return "";
      }
      return `
        <button class="media-thumb${index === 0 ? " is-active" : ""}" type="button" data-media-index="${index}" data-media-type="placeholder">
          <span>${item.src}</span>
        </button>
      `;
    })
    .join("");

  const stageMain = detailImages.length
    ? `<img id="detail-main-image" src="${detailImages[0]}" alt="${stop.title} 主圖" loading="eager" />`
    : `照片占位`;
  const stageSide = [1, 2]
    .map((idx) => {
      if (detailImages[idx]) {
        return `<span class="media-side-photo"><img src="${detailImages[idx]}" alt="${stop.title} 圖片 ${idx + 1}" loading="lazy" /></span>`;
      }
      return `<span>照片占位</span>`;
    })
    .join("");

  content.innerHTML = `
    <a class="detail-home-link" href="./route.html">← 返回研學路線</a>
    <section class="detail-layout">
      <div class="detail-main">
        ${backgroundImage ? `<div class="detail-hero-banner detail-hero-banner-generic" role="img" aria-label="${stop.title}背景圖"></div>` : ""}
        <div class="detail-media-stage" id="detail-media-stage">
          ${
            mediaVideo
              ? `
          <div class="detail-stage-card is-video" data-stage="video">
            <div class="media-chip">點位影片</div>
            <div class="media-stage-inner media-stage-inner-video">
              <video id="detail-video" class="detail-video" controls playsinline preload="metadata">
                <source src="${mediaVideo}" type="video/mp4" />
              </video>
            </div>
          </div>
          `
              : ""
          }
          <div class="detail-stage-card is-photo" data-stage="photo">
            <div class="media-chip">${detailImages.length ? "點位圖片" : "圖片輪播占位"}</div>
            <div class="media-stage-inner media-stage-inner-photo">
              <div class="media-gallery-large" id="detail-gallery-large">${stageMain}</div>
              <div class="media-gallery-side" id="detail-gallery-side">
                ${stageSide}
              </div>
            </div>
          </div>
        </div>

        <div class="media-thumb-row" id="media-thumb-row">
          ${mediaCards}
        </div>

        <section class="detail-article">
          <div class="detail-title-row">
            <div class="detail-order-badge">${stop.order}</div>
            <div>
              <h1>${stop.title}</h1>
              <div class="detail-tag">${stop.category}</div>
            </div>
          </div>

          <div class="detail-copy">
            ${introParagraphs}
          </div>

          <div class="detail-info-table" role="table" aria-label="基本資料">
            ${infoRows}
          </div>

          <div class="detail-section-list">
            ${childSections}
          </div>

          <nav class="detail-nav">
            <div class="detail-nav-card ${prevStop ? "" : "is-disabled"}">
              <span>上一個點位</span>
              ${
                prevStop
                  ? `<a href="./detail.html?stop=${encodeURIComponent(prevStop.id)}">${prevStop.title}</a>`
                  : `<strong>已是起點</strong>`
              }
            </div>
            <div class="detail-nav-card ${nextStop ? "" : "is-disabled"}">
              <span>下一個點位</span>
              ${
                nextStop
                  ? `<a href="./detail.html?stop=${encodeURIComponent(nextStop.id)}">${nextStop.title}</a>`
                  : `<strong>已是終點</strong>`
              }
            </div>
          </nav>
        </section>
      </div>

      <aside class="detail-map-column">
        <div id="detail-map" class="detail-map-canvas" aria-label="點位詳情地圖"></div>
      </aside>
    </section>
  `;

  if (window.L) {
  const detailMap = L.map("detail-map", {
    zoomControl: false,
    scrollWheelZoom: true,
    attributionControl: true,
  }).setView(stop.location, stop.focusZoom || 16.6);
  L.control.zoom({zoomInTitle:"放大地圖",zoomOutTitle:"縮小地圖"}).addTo(detailMap);

  L.tileLayer(data.map.tileUrl, {
    attribution: data.map.tileAttribution,
    subdomains: "abcd",
    maxZoom: 20,
    maxNativeZoom: 19,
  }).addTo(detailMap);

  const routePoints = data.routeOrder.map((id) => sortedStops.find((item) => item.id === id)?.location).filter(Boolean);
  L.polyline(routePoints, {
    color: "#5f9369",
    weight: 2,
    opacity: 0.35,
    dashArray: "4 6",
  }).addTo(detailMap);

  sortedStops.forEach((item) => {
    const isActive = item.id === stop.id;
    L.circleMarker(item.location, {
      radius: isActive ? 8 : 5,
      color: isActive ? "#fff" : "rgba(95, 147, 105, 0.35)",
      weight: isActive ? 2 : 1,
      fillColor: isActive ? "#5f9369" : "#b8d0bd",
      fillOpacity: isActive ? 1 : 0.85,
    })
      .bindTooltip(item.order.toString(), {
        permanent: true,
        direction: "center",
        className: isActive ? "detail-map-label active" : "detail-map-label",
      })
      .on("click", () => { location.href = `./detail.html?stop=${encodeURIComponent(item.id)}`; })
      .addTo(detailMap);
  });
  } else {
    document.getElementById("detail-map").innerHTML = '<p class="map-caption">地圖暫時未能載入，請檢查網絡連線。</p>';
  }

  const currentThumbs = Array.from(document.querySelectorAll(".media-thumb"));
  const mainImage = document.getElementById("detail-main-image");
  const sideContainer = document.getElementById("detail-gallery-side");
  const videoEl = document.getElementById("detail-video");
  const thumbVideos = Array.from(document.querySelectorAll(".media-thumb-video-preview"));
  const videoStage = document.querySelector('[data-stage="video"]');
  const photoStage = document.querySelector('[data-stage="photo"]');

  function setStage(mode, activeIndex) {
    if (videoStage) {
      videoStage.hidden = mode !== "video";
    }
    if (mode !== "video" && videoEl) videoEl.pause();
    if (photoStage) {
      photoStage.hidden = mode !== "photo";
    }
    currentThumbs.forEach((thumb, thumbIndex) => {
      thumb.classList.toggle("is-active", thumbIndex === activeIndex);
    });
  }

  function renderStage(index) {
    if (!detailImages.length || !mainImage || !sideContainer) return;
    const imageIndexBase = mediaVideo ? index - 1 : index;
    const safeIndex = ((imageIndexBase % detailImages.length) + detailImages.length) % detailImages.length;
    mainImage.src = detailImages[safeIndex];
    mainImage.alt = `${stop.title} 主圖 ${safeIndex + 1}`;
    setStage("photo", index);

    const sideIndexes = [1, 2].map((offset) => (safeIndex + offset) % detailImages.length);
    sideContainer.innerHTML = sideIndexes
      .map((imgIndex) => {
        const src = detailImages[imgIndex];
        return `<span class="media-side-photo"><img src="${src}" alt="${stop.title} 圖片 ${imgIndex + 1}" loading="lazy" /></span>`;
      })
      .join("");
  }

  currentThumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => {
      const type = thumb.dataset.mediaType;
      if (type === "video" && videoEl) {
        setStage("video", index);
        videoEl.currentTime = 0;
        videoEl.play().catch(() => {});
        return;
      }
      if (detailImages.length) {
        renderStage(index);
      }
    });
  });

  thumbVideos.forEach((thumbVideo) => {
    thumbVideo.addEventListener("loadedmetadata", () => {
      try {
        thumbVideo.currentTime = Math.min(0.1, Math.max(0, thumbVideo.duration || 0));
      } catch {
        // Ignore browsers that disallow programmatic seeking before interaction.
      }
    });
    thumbVideo.addEventListener("seeked", () => {
      thumbVideo.pause();
    });
  });

  if (videoEl && mediaVideo) {
    videoEl.muted = false;
    setStage("video", 0);
    videoEl.addEventListener("ended", () => {
      if (detailImages.length) {
        renderStage(1);
      }
    });
  } else {
    renderStage(0);
  }
})();
