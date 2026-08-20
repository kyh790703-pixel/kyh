// ============================================================================
// 🗺️ Daejeon Taste - Leaflet Map Integration Module
// ============================================================================

let daejeonMapInstance = null;
let mapMarkersGroup = null;

// Initialize Map
function initDaejeonMap() {
    const mapElement = document.getElementById('daejeonMap');
    if (!mapElement) return;

    // Center coordinates: Daejeon City Center (around City Hall / Dunsan)
    const DAEJEON_CENTER = [36.3504, 127.3845];

    daejeonMapInstance = L.map('daejeonMap', {
        center: DAEJEON_CENTER,
        zoom: 12,
        zoomControl: true,
        scrollWheelZoom: false
    });

    // CartoDB Positron Tile Layer (Clean & Modern)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(daejeonMapInstance);

    mapMarkersGroup = L.layerGroup().addTo(daejeonMapInstance);

    // Initial Marker Population
    updateMapMarkers(DAEJEON_RESTAURANTS);
}

// Update Markers on Filter/Search
function updateMapMarkers(restaurants) {
    if (!daejeonMapInstance || !mapMarkersGroup) return;

    mapMarkersGroup.clearLayers();

    if (!restaurants || restaurants.length === 0) return;

    const bounds = [];

    restaurants.forEach(rest => {
        if (!rest.lat || !rest.lng) return;

        bounds.push([rest.lat, rest.lng]);

        // Category icon mapping
        let iconChar = '🍜';
        let catClass = 'noodle';
        if (rest.category === 'soup') { iconChar = '🍲'; catClass = 'soup'; }
        else if (rest.category === 'bakery') { iconChar = '🍞'; catClass = 'bakery'; }
        else if (rest.category === 'meat') { iconChar = '🥩'; catClass = 'meat'; }
        else if (rest.category === 'trendy') { iconChar = '🍝'; catClass = 'trendy'; }

        // Custom HTML Marker Icon
        const customIcon = L.divIcon({
            className: 'custom-map-marker',
            html: `
                <div class="marker-pin ${catClass}">
                    <span>${iconChar}</span>
                    <span>${rest.name}</span>
                </div>
            `,
            iconSize: [110, 34],
            iconAnchor: [55, 34],
            popupAnchor: [0, -34]
        });

        const marker = L.marker([rest.lat, rest.lng], { icon: customIcon });

        // Popup Content
        const popupContent = `
            <div style="font-family: 'Pretendard', sans-serif; min-width: 220px; padding: 4px;">
                <div style="width: 100%; height: 110px; border-radius: 8px; overflow: hidden; margin-bottom: 8px;">
                    <img src="${rest.heroImage}" alt="${rest.name}" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
                <div style="font-size: 15px; font-weight: 800; color: #1E2022; margin-bottom: 2px;">
                    ${rest.name} <span style="font-size: 11px; font-weight: 600; color: #8C93A0;">${rest.district}</span>
                </div>
                <div style="font-size: 12px; color: #FF4713; font-weight: 700; margin-bottom: 6px;">
                    ⭐ ${rest.rating} (${rest.reviewCount.toLocaleString()}+ 리뷰)
                </div>
                <div style="font-size: 12px; color: #525866; margin-bottom: 10px; line-height: 1.4;">
                    ${rest.shortDesc}
                </div>
                <button onclick="openRestaurantModal('${rest.id}')" style="width: 100%; background: #FF4713; color: white; border: none; padding: 8px 0; border-radius: 6px; font-weight: 700; font-size: 12px; cursor: pointer;">
                    상세보기 & 메뉴 ➜
                </button>
            </div>
        `;

        marker.bindPopup(popupContent);
        mapMarkersGroup.addLayer(marker);
    });

    // Auto-fit map to fit existing filtered markers
    if (bounds.length > 0) {
        daejeonMapInstance.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
    }
}

// Focus on a specific restaurant on map
function focusRestaurantOnMap(lat, lng) {
    if (!daejeonMapInstance) return;

    // Scroll to map section smoothly
    const mapSec = document.getElementById('map');
    if (mapSec) {
        mapSec.scrollIntoView({ behavior: 'smooth' });
    }

    setTimeout(() => {
        daejeonMapInstance.setView([lat, lng], 15, { animate: true });
    }, 400);
}
