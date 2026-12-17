(function () {
    function escapeHtml(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
        }[character]));
    }

    function roadColor(value, alpha) {
        const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value || ""))?.[1];
        if (!hex) return `rgba(53,199,160,${alpha})`;
        const expanded = hex.length === 3 ? [...hex].map(part => part + part).join("") : hex;
        const channels = expanded.match(/.{2}/g).map(part => parseInt(part, 16));
        return `rgba(${channels.join(",")},${alpha})`;
    }

    function attach(map, { editable = false } = {}) {
        if (!map?.olMap || document.querySelector(".road-panel")) return;
        let roads = Array.isArray(window.MapRoads?.roads) ? window.MapRoads.roads : [];
        let drawInteraction = null;
        const source = new ol.source.Vector();
        const layer = new ol.layer.Vector({
            source,
            style: feature => {
                const strokeOptions = { lineCap: "round", lineJoin: "round" };
                const styles = [
                    new ol.style.Style({ stroke: new ol.style.Stroke({ ...strokeOptions, color: "rgba(255,255,255,.28)", width: 3.5 }) }),
                    new ol.style.Style({ stroke: new ol.style.Stroke({ ...strokeOptions, color: roadColor(feature.get("color"), .42), width: 2 }) })
                ];
                if (feature.get("name")) {
                    styles.push(new ol.style.Style({
                        text: new ol.style.Text({
                            text: feature.get("name"),
                            placement: "line",
                            repeat: 220,
                            overflow: false,
                            font: "600 12px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                            fill: new ol.style.Fill({ color: "rgba(28,48,41,.92)" }),
                            stroke: new ol.style.Stroke({ color: "rgba(255,255,255,.82)", width: 2.5 })
                        })
                    }));
                }
                return styles;
            }
        });
        layer.setZIndex(18000);
        map.olMap.addLayer(layer);

        const panel = document.createElement("aside");
        panel.className = "road-panel";
        panel.innerHTML = `
            <div class="road-panel-head"><div><h2>ถนน</h2><p class="road-subtitle">แสดงเส้นทางในเมือง</p></div><button id="road-close" type="button" aria-label="ปิดแผงถนน">×</button></div>
            ${editable ? `<input id="road-name" type="text" maxlength="64" placeholder="ชื่อถนน เช่น ถนนตลาด">
                <div class="road-actions"><input id="road-color" type="color" value="#35c7a0" aria-label="สีถนน"><button id="road-draw" class="primary" type="button">＋ วาดถนน</button><button id="road-cancel" type="button" hidden>ยกเลิก</button></div>` : ""}
            <small class="road-hint" id="road-hint">${editable ? "คลิกวางจุดตามแนวถนน แล้วดับเบิลคลิกเพื่อจบเส้น" : "เลือกชื่อถนนเพื่อเลื่อนไปยังตำแหน่ง"}</small>
            <div class="road-count" id="road-count"></div>
            <div id="road-list"></div>`;
        document.body.appendChild(panel);
        const toggle = document.createElement("button");
        toggle.className = "road-toggle";
        toggle.type = "button";
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = `<span class="road-toggle-icon">⌁</span><span>ถนน</span><span class="road-toggle-count">0</span>`;
        document.body.appendChild(toggle);
        function setPanelOpen(open) {
            if (open === panel.classList.contains("is-open") && !panel.classList.contains("is-closing")) return;
            panel.classList.remove("is-closing");
            if (open) {
                panel.classList.add("is-open");
            } else if (panel.classList.contains("is-open")) {
                panel.classList.remove("is-open");
                panel.classList.add("is-closing");
                panel.addEventListener("animationend", event => {
                    if (event.target === panel && panel.classList.contains("is-closing")) panel.classList.remove("is-closing");
                }, { once: true });
            }
            toggle.setAttribute("aria-expanded", String(open));
        }
        toggle.addEventListener("click", () => setPanelOpen(!panel.classList.contains("is-open")));
        panel.querySelector("#road-close").addEventListener("click", () => setPanelOpen(false));
        const list = panel.querySelector("#road-list");
        const hint = panel.querySelector("#road-hint");

        function renderRoads() {
            source.clear(true);
            roads.forEach(road => {
                const geometry = new ol.geom.LineString(road.coordinates).transform(map.dataProjection, map.viewProjection);
                source.addFeature(new ol.Feature({ geometry, color: road.color, name: road.name }));
            });
            panel.querySelector("#road-count").textContent = `${roads.length} เส้น`;
            toggle.querySelector(".road-toggle-count").textContent = String(roads.length);
            list.innerHTML = roads.map(road => `
                <div class="road-row" data-road-id="${escapeHtml(road.id)}" title="เลื่อนไปยังถนนนี้">
                    <span class="road-swatch" style="background:${escapeHtml(road.color)}"></span>
                    <span class="road-name">${escapeHtml(road.name)}</span>
                    ${editable ? `<button type="button" data-road-delete="${escapeHtml(road.id)}" aria-label="ลบ ${escapeHtml(road.name)}">ลบ</button>` : ""}
                </div>`).join("") || `<div class="road-empty">ยังไม่มีเส้นถนนที่บันทึก</div>`;
            list.querySelectorAll(".road-row").forEach(row => row.addEventListener("click", event => {
                if (event.target.closest("button")) return;
                const road = roads.find(item => item.id === row.dataset.roadId);
                if (!road) return;
                const midpoint = road.coordinates[Math.floor(road.coordinates.length / 2)];
                map.center(midpoint);
            }));
            list.querySelectorAll("[data-road-delete]").forEach(button => button.addEventListener("click", () => {
                roads = roads.filter(road => road.id !== button.dataset.roadDelete);
                renderRoads();
                saveRoads();
            }));
        }

        async function saveRoads() {
            try {
                const response = await fetch("/api/roads", {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ roads })
                });
                const result = await response.json();
                if (!response.ok || result.ok === false) throw new Error(result.error || response.statusText);
                roads = result.roads;
                window.MapRoads = { roads };
                renderRoads();
                hint.textContent = "บันทึกเส้นถนนแล้ว";
            } catch (error) {
                hint.textContent = `บันทึกไม่สำเร็จ: ${error.message} · เปิดผ่าน run-map-editor.bat`;
            }
        }

        function stopDrawing() {
            if (drawInteraction) map.olMap.removeInteraction(drawInteraction);
            drawInteraction = null;
            const start = panel.querySelector("#road-draw");
            const cancel = panel.querySelector("#road-cancel");
            if (start) start.hidden = false;
            if (cancel) cancel.hidden = true;
        }

        if (editable) {
            panel.querySelector("#road-draw").addEventListener("click", () => {
                const name = panel.querySelector("#road-name").value.trim();
                if (!name) {
                    hint.textContent = "ใส่ชื่อถนนก่อนเริ่มวาด";
                    panel.querySelector("#road-name").focus();
                    return;
                }
                stopDrawing();
                drawInteraction = new ol.interaction.Draw({ source, type: "LineString", stopClick: true });
                map.olMap.addInteraction(drawInteraction);
                panel.querySelector("#road-draw").hidden = true;
                panel.querySelector("#road-cancel").hidden = false;
                hint.textContent = "คลิกเพิ่มจุดตามถนน แล้วดับเบิลคลิกเพื่อบันทึก";
                drawInteraction.once("drawend", async event => {
                    const coordinates = event.feature.getGeometry().clone()
                        .transform(map.viewProjection, map.dataProjection).getCoordinates();
                    roads.push({
                        id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
                        name,
                        color: panel.querySelector("#road-color").value,
                        coordinates
                    });
                    stopDrawing();
                    renderRoads();
                    await saveRoads();
                });
            });
            panel.querySelector("#road-cancel").addEventListener("click", stopDrawing);
        }
        renderRoads();
    }

    window.MapRoadsUI = { attach };
})();
