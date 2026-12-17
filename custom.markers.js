/*
 * ไฟล์นี้ uNmINeD จะไม่เขียนทับ
 * ข้อมูลหมุดจริงอยู่ระหว่าง MAP_MARKERS_START / MAP_MARKERS_END ด้านล่าง
 * จึงแสดงได้ทั้งการเปิด map.html ตรง ๆ และ GitHub Pages
 */
function mapPinSvg(color, icon) {
    const pin = "M20 46S3 28.8 3 18A17 17 0 1 1 37 18C37 28.8 20 46 20 46Z";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="48" viewBox="0 0 40 48"><defs><filter id="shadow" x="-35%" y="-25%" width="170%" height="170%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-color="#172033" flood-opacity=".28"/></filter></defs><path d="${pin}" fill="#fff" filter="url(#shadow)"/><path d="M20 43.5S5.5 28 5.5 18A14.5 14.5 0 1 1 34.5 18C34.5 28 20 43.5 20 43.5Z" fill="${color}"/><circle cx="20" cy="18" r="9.5" fill="#fff"/>${icon}</svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

var MapMarkerStyles = {
    warp: { label: "จุดวาป", color: "#7c3aed", icon: '<path d="m23.7 13.3-2.4 7.1-7 2.3 2.3-7z" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-linejoin="round"/><circle cx="20" cy="18" r="6.5" fill="none" stroke="#7c3aed" stroke-width="1.3" opacity=".55"/>' },
    station: { label: "สถานีรถไฟ", color: "#1565c0", icon: '<path d="M15.5 14.5h9a2 2 0 0 1 2 2v5a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3v-5a2 2 0 0 1 2-2Z" fill="none" stroke="#1565c0" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.5 18h2.3m2.4 0h2.3m-7.2 8 2-2.5m5.2 2.5-2-2.5" fill="none" stroke="#1565c0" stroke-width="1.6" stroke-linecap="round"/>' },
    attraction: { label: "ที่ท่องเที่ยว", color: "#e65100", icon: '<path d="m20 12.2 1.8 3.7 4.1.6-3 2.9.7 4.1-3.6-1.9-3.7 1.9.7-4.1-3-2.9 4.1-.6z" fill="none" stroke="#e65100" stroke-width="1.7" stroke-linejoin="round"/>' }
};

var MapMarkerData = /* MAP_MARKERS_START */
{
  "markers": [
    {
      "x": -1471,
      "z": 10909,
      "text": "เทศบาล",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": -1333,
      "z": 10858,
      "text": "หมู่บ้าน1 สถานีรถไฟ",
      "type": "station",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": -598,
      "z": 10922,
      "text": "หมู่บ้าน2 สถานีรถไฟ",
      "type": "station",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": -795,
      "z": 11225,
      "text": "หมู่บ้าน2 เทศกาลสงกรานต์",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 0,
      "z": 10354,
      "text": "หมู่บ้าน3 สถานีรถไฟฟ้า ข้างโรงบาล",
      "type": "station",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": -1687,
      "z": 9550,
      "text": "หมู่บ้าน4 สถานีรถไฟฟ้า",
      "type": "station",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": -1643,
      "z": 10244,
      "text": "เส้นทางผ่านหมู่บ้าน1",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 796,
      "z": 10172,
      "text": "สถานีรถไฟข้างโรงเรียนเตรียมอุดม",
      "type": "station",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 2,
      "z": 9675,
      "text": "สถานีรถไฟหมู่บ้าน3 โซนบน",
      "type": "station",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": -249,
      "z": 9597,
      "text": "หมู่บ้าน3 หน้าคาเฟ่ดอกไม้",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": -692,
      "z": 9531,
      "text": "หมู่บ้าน4 หน้าหอพักราคาถูก",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 832,
      "z": 10129,
      "text": "หมู่บ้าน3 สี่แยกปราสาท",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 273,
      "z": 10788,
      "text": "หมู่บ้าน3 สะพาน",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 950,
      "z": 10569,
      "text": "หมู่บ้าน6 หน้าสภา",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 418,
      "z": 9975,
      "text": "หมู่บ้าน6",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": -1309,
      "z": 9028,
      "text": "หมู่บ้าน5 หน้ารร กว",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": -1647,
      "z": 7901,
      "text": "หมู่บ้าน 5 หน้าสนามบิน",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": -1687,
      "z": 7896,
      "text": "หมู่บ้าน5 สถานีรถไฟ",
      "type": "station",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 1450,
      "z": 9921,
      "text": "เส้นทางไปหมู่บ้านใหม่",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 1452,
      "z": 6110,
      "text": "หมู่บ้าน8",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 1884,
      "z": 9202,
      "text": "หมู่บ้านใหม่",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 1844,
      "z": 9330,
      "text": "สถานีหมู่บ้านใหม่",
      "type": "station",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 1608,
      "z": 8393,
      "text": "สถานีรถไฟหมู่บ้านใหม่ ก่อนถึงอุโมง",
      "type": "station",
      "description": "",
      "imageUrl": ""
    },
    {
      "x": 569,
      "z": 5902,
      "text": "หมู่บ้าน8 หน้าหมู่บ้านญี่ปุ่น",
      "type": "warp",
      "description": "",
      "imageUrl": ""
    }
  ]
}
    /* MAP_MARKERS_END */;

var UnminedCustomMarkers = {
    isEnabled: true,
    markers: Array.isArray(MapMarkerData.markers) ? MapMarkerData.markers.map(marker => {
        const style = MapMarkerStyles[marker.type] || MapMarkerStyles.attraction;
        return {
            ...marker,
            image: mapPinSvg(style.color, style.icon),
            imageAnchor: [0.5, 1],
            imageScale: 0.68,
            hideLabelWhenZoomedOut: true,
            text: marker.text || style.label,
            textColor: "#18382e",
            textBackgroundColor: null,
            textStrokeColor: "rgba(255,255,255,.92)",
            textStrokeWidth: 3,
            textPadding: [3, 6, 3, 6],
            offsetY: 26,
            font: "600 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
        };
    }) : []
};
