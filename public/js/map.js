(function () {
  try {
    const coordInput = document.getElementById('coordinates-data');
    const locationInput = document.getElementById('location-data');

    if (!coordInput) return;

    const coordinates = JSON.parse(coordInput.value);
    const listingLocation = locationInput ? locationInput.value : "";

    if (Array.isArray(coordinates) && coordinates.length === 2) {
      // Reversing GeoJSON [long, lat] to Leaflet [lat, long]
      const leafletCoordinates = [...coordinates].reverse();

      const map = L.map('map', {
        attributionControl: false
      }).setView(leafletCoordinates, 9);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19
      }).addTo(map);

      const redIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      L.marker(leafletCoordinates, { icon: redIcon }).addTo(map)
        .bindPopup(`<h4>${listingLocation}</h4><p>Exact location will be showed after booking</p>`)
        .openPopup();
    }
  } catch (err) {
    console.error("Map Initialization Error:", err);
  }
})();
