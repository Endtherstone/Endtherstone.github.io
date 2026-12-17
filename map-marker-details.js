(function () {
    const map = typeof unmined === "undefined" ? null : unmined;
    if (!map) return;

    const card = document.createElement("article");
    card.className = "marker-detail";
    card.innerHTML = '<div class="marker-detail-handle"></div><button class="marker-detail-close" aria-label="ปิด">×</button><div class="marker-detail-body"></div>';
    const body = card.querySelector(".marker-detail-body");
    document.body.appendChild(card);

    const list = document.createElement("aside");
    list.className = "marker-list";
    list.classList.add("is-collapsed", "is-visible");
    list.innerHTML = '<button class="marker-list-toggle" type="button" aria-expanded="false"><span>สถานที่</span><span class="marker-list-count">0</span><span class="marker-list-chevron">⌄</span></button><div class="marker-list-items"></div>';
    const listItems = list.querySelector(".marker-list-items");
    const listToggle = list.querySelector(".marker-list-toggle");
    document.body.appendChild(list);
    listToggle.addEventListener("click", () => {
        const collapsed = list.classList.toggle("is-collapsed");
        listToggle.setAttribute("aria-expanded", String(!collapsed));
    });

    const style = document.createElement("style");
    style.textContent = `
      .marker-detail { display:none; position:fixed; z-index:3000; top:54px; right:16px; left:auto; width:min(390px,calc(100vw - 32px)); max-height:calc(100vh - 72px); overflow:auto; border:1px solid #ffffffc7; border-radius:22px; background:rgba(255,255,255,.97); color:#1d1d1f; box-shadow:0 14px 46px rgba(0,0,0,.28); backdrop-filter:blur(24px); font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; transform-origin:top right; }
      .marker-detail.is-visible { display:block; }
      .marker-detail.is-entering { animation:place-card-in .48s cubic-bezier(.22,1,.36,1) both; }
      .marker-detail.is-closing { display:block; pointer-events:none; animation:place-card-out .34s cubic-bezier(.32,0,.67,0) both; }
      @keyframes place-card-in { from { opacity:0; filter:blur(12px); transform:translateY(9px) scale(.975); } to { opacity:1; filter:blur(0); transform:translateY(0) scale(1); } }
      @keyframes place-card-out { from { opacity:1; filter:blur(0); transform:translateY(0) scale(1); } to { opacity:0; filter:blur(14px); transform:translateY(5px) scale(.965); } }
      .marker-detail-handle { display:none; } .marker-detail-body { padding:21px; } .marker-detail .place-title { margin:0 34px 4px 0; font-size:24px; line-height:1.12; letter-spacing:-.55px; } .marker-detail .place-subtitle { margin:0 0 15px; color:#73737b; font-size:14px; }
      .marker-detail .marker-detail-close { position:absolute; top:12px; right:12px; width:32px; height:32px; border:0; border-radius:50%; background:#f2f2f7; color:#55555d; font-size:23px; line-height:28px; cursor:pointer; transition:transform .16s ease,background .16s ease; }
      .marker-detail .marker-detail-close:hover { transform:rotate(90deg); background:rgba(255,255,255,.7); }
      .marker-detail-actions { display:flex; gap:10px; margin:0 0 16px; } .marker-detail-actions button { min-height:44px; flex:1; border:0; border-radius:13px; background:#087cff; color:white; font:600 13px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; cursor:pointer; transition:transform .16s ease,box-shadow .16s ease,filter .16s ease; } .marker-detail-actions button:hover { transform:translateY(-1px); filter:brightness(1.04); box-shadow:0 5px 14px rgba(8,124,255,.2); } .marker-detail-actions button:active { transform:scale(.98); } .marker-detail-actions button.secondary { background:#f0f0f5; color:#087cff; }
      .marker-detail .place-photo { display:block; width:100%; height:185px; margin:0 0 18px; border-radius:15px; object-fit:cover; background:#f0f0f5; } .marker-detail .place-photo-placeholder { display:grid; place-items:center; height:122px; margin:0 0 16px; border-radius:15px; background:linear-gradient(140deg,#f6f7fb,#e8ebf3); color:#81838c; font-size:13px; }
      .marker-detail .section-title { margin:0 0 6px; font-size:15px; font-weight:700; } .marker-detail .place-description { margin:0 0 16px; color:#4c4c53; font-size:14px; line-height:1.5; white-space:pre-wrap; } .marker-detail .place-coordinates { display:flex; gap:8px; padding-top:14px; border-top:1px solid #e7e7eb; } .marker-detail .coordinate-chip { flex:1; padding:9px 11px; border-radius:11px; background:#f5f5f8; color:#55555d; font-size:12px; } .marker-detail .coordinate-chip b { display:block; margin-bottom:2px; color:#888891; font-size:10px; font-weight:600; }
      .marker-list { position:fixed; bottom:52px; left:12px; z-index:1001; width:min(270px,calc(100vw - 24px)); overflow:hidden; border:1px solid #ffffffbb; border-radius:16px; background:#ffffffeb; box-shadow:0 8px 28px rgba(0,0,0,.2); backdrop-filter:blur(18px); font:13px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; color:#1d1d1f; transition:box-shadow .2s ease,border-radius .2s ease; } .marker-list.is-hidden { display:none; } .marker-list.is-visible { display:block; }
      .marker-list.is-closing { pointer-events:none; animation:place-card-out .3s cubic-bezier(.32,0,.67,0) both; }
      .marker-detail.is-entering,.marker-list.is-entering { animation:place-card-in .42s cubic-bezier(.22,1,.36,1) both; }
      .marker-list strong { display:block; padding:12px 14px 8px; font-size:15px; } .marker-list-items { max-height:190px; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:rgba(49,102,82,.42) transparent; opacity:1; transition:max-height .24s cubic-bezier(.2,.75,.25,1),opacity .18s ease; } .marker-list-items::-webkit-scrollbar { width:8px; height:8px; } .marker-list-items::-webkit-scrollbar-track { background:transparent; margin:9px 2px; } .marker-list-items::-webkit-scrollbar-thumb { min-height:30px; border:2px solid transparent; border-radius:10px; background:rgba(49,102,82,.34); background-clip:padding-box; } .marker-list-items::-webkit-scrollbar-thumb:hover { background:rgba(35,119,91,.62); background-clip:padding-box; } .marker-list button { display:block; width:100%; padding:10px 14px; border:0; border-top:1px solid #e8e8ed; background:transparent; text-align:left; cursor:pointer; color:#1d1d1f; transition:background .16s ease,transform .16s ease; } .marker-list button:hover { background:#f5f5f8; transform:translateX(2px); } .marker-list .category { display:block; margin-top:3px; color:#74747c; font-size:11px; }
      .marker-list .marker-category-group { border-top:1px solid rgba(49,102,82,.10); }
      .marker-list .marker-category-toggle { display:flex; align-items:center; gap:8px; padding:9px 12px; border:0; color:#23483a; font-weight:700; }
      .marker-list .marker-category-toggle:hover { background:rgba(255,255,255,.42); transform:none; }
      .marker-list .marker-category-dot { width:8px; height:8px; flex:none; border-radius:50%; box-shadow:0 0 0 3px rgba(49,102,82,.08); }
      .marker-list .marker-category-label { min-width:0; flex:1; }
      .marker-list .marker-category-count { min-width:20px; padding:2px 6px; border-radius:9px; background:rgba(49,102,82,.09); color:#356b55; text-align:center; font-size:10px; }
      .marker-list .marker-category-chevron { color:#71877c; transition:transform .24s cubic-bezier(.22,1,.36,1); }
      .marker-list .marker-category-toggle[aria-expanded="false"] .marker-category-chevron { transform:rotate(-90deg); }
      .marker-list .marker-category-items { display:grid; grid-template-rows:1fr; opacity:1; transition:grid-template-rows .26s cubic-bezier(.22,1,.36,1),opacity .2s ease; }
      .marker-list .marker-category-content { min-height:0; overflow:hidden; }
      .marker-list .marker-category-items.is-collapsed { grid-template-rows:0fr; opacity:0; }
      .marker-list .marker-category-items.is-collapsed .marker-category-content { min-height:0; }
      .marker-list .marker-place { padding:9px 12px 9px 28px; border-top:1px solid rgba(49,102,82,.07); }
      .marker-list .marker-list-toggle { display:flex; align-items:center; gap:9px; width:100%; padding:11px 14px; border:0; text-align:left; font-weight:750; color:#204c3d; transition:background .16s ease; }
      .marker-list .marker-list-toggle:hover { background:rgba(255,255,255,.24); }
      .marker-list .marker-list-count { min-width:20px; padding:2px 6px; border-radius:9px; background:#16866a18; color:#247452; text-align:center; font-size:11px; }
      .marker-list .marker-list-chevron { margin-left:auto; color:#648074; transition:transform .15s ease; }
      .marker-list.is-collapsed { width:auto; min-width:145px; border-radius:14px; }
      .marker-list.is-collapsed .marker-list-items { max-height:0; opacity:0; pointer-events:none; }
      .marker-list:not(.is-collapsed) .marker-list-chevron { transform:rotate(180deg); }
      @media (prefers-reduced-motion: reduce) { .marker-detail,.marker-detail-close,.marker-detail-actions button,.marker-list,.marker-list-items,.marker-list button,.marker-list-toggle { animation-duration:.01ms !important; transition-duration:.01ms !important; } }
      @media (max-width:640px) { .marker-detail { top:auto; right:10px; bottom:10px; left:10px; width:auto; max-height:72vh; border-radius:22px; } .marker-detail-handle { display:block; width:36px; height:5px; margin:9px auto 0; border-radius:5px; background:#d1d1d6; } .marker-detail-body { padding:16px 18px 20px; } .marker-detail .place-title { font-size:22px; } .marker-detail .place-photo { height:160px; } .marker-detail-close { top:13px; } .marker-list { bottom:42px; left:10px; width:min(250px,calc(100vw - 20px)); } }
    `;
    document.head.appendChild(style);

    const finishAfterAnimation = (element, className, callback) => {
        const finish = event => {
            if (event.target !== element) return;
            element.removeEventListener("animationend", finish);
            if (element.classList.contains(className)) callback();
        };
        element.addEventListener("animationend", finish);
    };
    const hideWithDissolve = (element, hideClass, visibleClass, callback) => {
        if (element.classList.contains("is-hidden") || element.classList.contains(hideClass)) return;
        element.classList.remove(visibleClass, "is-entering");
        element.classList.add(hideClass);
        finishAfterAnimation(element, hideClass, () => {
            element.classList.remove(hideClass);
            element.classList.add("is-hidden");
            callback?.();
        });
    };
    const showWithDissolve = (element, visibleClass, enterClass = "is-entering") => {
        if (element.classList.contains(visibleClass) && !element.classList.contains("is-closing")) return;
        element.classList.remove("is-hidden", "is-closing");
        element.classList.add(visibleClass);
        element.classList.remove(enterClass);
        void element.offsetWidth;
        element.classList.add(enterClass);
        finishAfterAnimation(element, enterClass, () => element.classList.remove(enterClass));
    };
    const close = () => {
        if (!card.classList.contains("is-visible")) return;
        hideWithDissolve(card, "is-closing", "is-visible", () => {
            if (listItems.children.length) showWithDissolve(list, "is-visible");
        });
    };
    card.querySelector("button").addEventListener("click", close);
    function showInfo(info) {
        const markerStyle = (window.MapMarkerStyles || {})[info.type] || {};
        body.replaceChildren();
        const title = document.createElement("h2"); title.className = "place-title"; title.textContent = info.text || markerStyle.label || "หมุด"; body.appendChild(title);
        const subtitle = document.createElement("div"); subtitle.className = "place-subtitle"; subtitle.textContent = markerStyle.label || "สถานที่บนแผนที่"; body.appendChild(subtitle);

        const actions = document.createElement("div"); actions.className = "marker-detail-actions";
        const goButton = document.createElement("button"); goButton.textContent = "ไปยังตำแหน่ง";
        goButton.addEventListener("click", () => centerOnMarker(info));
        const copyButton = document.createElement("button"); copyButton.className = "secondary"; copyButton.textContent = "คัดลอกคำสั่ง /tp";
        copyButton.addEventListener("click", () => Unmined.copyToClipboard(`/tp ${info.x} ~ ${info.z}`, "คัดลอกพิกัดแล้ว"));
        actions.append(goButton, copyButton); body.appendChild(actions);

        if (info.imageUrl) {
            const image = document.createElement("img"); image.className = "place-photo"; image.src = info.imageUrl; image.alt = info.text || markerStyle.label || "รูปสถานที่";
            image.addEventListener("error", () => image.remove(), { once: true });
            body.appendChild(image);
        } else {
            const placeholder = document.createElement("div"); placeholder.className = "place-photo-placeholder"; placeholder.textContent = "ยังไม่มีรูปสถานที่"; body.appendChild(placeholder);
        }
        const sectionTitle = document.createElement("h3"); sectionTitle.className = "section-title"; sectionTitle.textContent = "รายละเอียด"; body.appendChild(sectionTitle);
        const description = document.createElement("p"); description.className = "place-description"; description.textContent = info.description || "ยังไม่มีรายละเอียดสำหรับสถานที่นี้"; body.appendChild(description);
        const coordinates = document.createElement("div"); coordinates.className = "place-coordinates";
        const xChip = document.createElement("div"); xChip.className = "coordinate-chip"; xChip.innerHTML = `<b>พิกัด X</b>${info.x}`;
        const zChip = document.createElement("div"); zChip.className = "coordinate-chip"; zChip.innerHTML = `<b>พิกัด Z</b>${info.z}`;
        coordinates.append(xChip, zChip); body.appendChild(coordinates);
        showWithDissolve(card, "is-visible");
        if (!list.classList.contains("is-hidden")) hideWithDissolve(list, "is-closing", "is-visible");
    }

    function centerOnMarker(info) {
        const view = map.olMap.getView();
        view.animate({ center: ol.proj.transform([info.x, info.z], map.dataProjection, map.viewProjection), zoom: Math.max(view.getZoom(), view.getMaxZoom() - 1), duration: 420 });
    }

    const markerGroups = new Map();
    (window.UnminedCustomMarkers?.markers || []).forEach(info => {
        const markerStyle = (window.MapMarkerStyles || {})[info.type] || {};
        const button = document.createElement("button"); button.className = "marker-place";
        const label = document.createElement("div"); label.textContent = info.text || markerStyle.label || "หมุด";
        const category = document.createElement("span"); category.className = "category"; category.textContent = `X ${info.x}, Z ${info.z}`;
        button.append(label, category);
        button.addEventListener("click", () => { centerOnMarker(info); showInfo(info); });
        const groupKey = info.type || "other";
        if (!markerGroups.has(groupKey)) markerGroups.set(groupKey, { label: markerStyle.label || "อื่น ๆ", color: markerStyle.color || "#648074", buttons: [] });
        markerGroups.get(groupKey).buttons.push(button);
    });
    markerGroups.forEach(group => {
        const section = document.createElement("section"); section.className = "marker-category-group";
        const heading = document.createElement("button"); heading.className = "marker-category-toggle"; heading.type = "button"; heading.setAttribute("aria-expanded", "true");
        const dot = document.createElement("span"); dot.className = "marker-category-dot"; dot.style.backgroundColor = group.color;
        const title = document.createElement("span"); title.className = "marker-category-label"; title.textContent = group.label;
        const count = document.createElement("span"); count.className = "marker-category-count"; count.textContent = String(group.buttons.length);
        const chevron = document.createElement("span"); chevron.className = "marker-category-chevron"; chevron.textContent = "⌄";
        heading.append(dot, title, count, chevron);
        const items = document.createElement("div"); items.className = "marker-category-items";
        const content = document.createElement("div"); content.className = "marker-category-content";
        group.buttons.forEach(button => content.appendChild(button));
        items.appendChild(content); section.append(heading, items); listItems.appendChild(section);
        heading.addEventListener("click", () => {
            const collapsed = items.classList.toggle("is-collapsed");
            heading.setAttribute("aria-expanded", String(!collapsed));
        });
    });
    list.querySelector(".marker-list-count").textContent = String([...markerGroups.values()].reduce((total, group) => total + group.buttons.length, 0));
    if (!listItems.children.length) list.style.display = "none";

    const updateMarkerLabels = () => {
        const zoomDistance = Math.max(0, map.olMap.getView().getMaxZoom() - map.olMap.getView().getZoom());
        map.markersLayer?.getSource().getFeatures().forEach(feature => {
            const coordinate = feature.getGeometry()?.getCoordinates();
            if (!coordinate) return;
            const point = ol.proj.transform(coordinate, map.viewProjection, map.dataProjection);
            const info = (window.UnminedCustomMarkers?.markers || []).find(item => item.x === Math.round(point[0]) && item.z === Math.round(point[1]));
            if (!info) return;
            const markerStyle = feature.getStyle();
            const label = markerStyle?.getText();
            if (!label) return;
            label.setText(zoomDistance <= 1 ? (info.text || MapMarkerStyles[info.type]?.label || "หมุด") : undefined);
            feature.changed();
        });
    };
    map.olMap.getView().on("change:resolution", updateMarkerLabels);
    updateMarkerLabels();

    map.olMap.on("singleclick", event => {
        const marker = map.olMap.forEachFeatureAtPixel(event.pixel, candidate => {
            const geometry = candidate.getGeometry();
            if (!geometry || !geometry.getCoordinates) return undefined;
            const point = ol.proj.transform(geometry.getCoordinates(), map.viewProjection, map.dataProjection);
            const x = Math.round(point[0]);
            const z = Math.round(point[1]);
            const info = (window.UnminedCustomMarkers?.markers || []).find(item => item.x === x && item.z === z);
            return info ? { info, coordinate: geometry.getCoordinates() } : undefined;
        });
        if (!marker) return close();
        showInfo(marker.info);
    });
})();
