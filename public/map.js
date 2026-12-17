// Approximate service limits from the business owner's marked map, in latitude and longitude.
const boundary = [
  [53.495,-2.509], [53.551,-2.509], [53.631,-2.495],
  [53.668,-2.478], [53.696,-2.445], [53.719,-2.404],
  [53.734,-2.348], [53.742,-2.278], [53.746,-2.218],
  [53.741,-2.145], [53.733,-2.111], [53.715,-2.079],
  [53.687,-2.045], [53.650,-2.023], [53.584,-2.024],
  [53.524,-2.030], [53.491,-2.048], [53.467,-2.097],
  [53.447,-2.196], [53.444,-2.310], [53.452,-2.418],
  [53.468,-2.482]
];
const map = L.map('map', {zoomAnimation:false, scrollWheelZoom:false, zoomSnap:0.1, minZoom:8, maxZoom:18});
const purple = getComputedStyle(document.body).getPropertyValue('--purple').trim();
const area = L.polygon(boundary, {
  color:purple, weight:3, fillOpacity:0.16, interactive:false
}).addTo(map);
function fitArea() {
  map.fitBounds(area.getBounds(), {padding:[20,25], animate:false});
}
fitArea();
document.querySelector('#reset-map').onclick = fitArea;
new ResizeObserver(() => {
  map.invalidateSize();
  fitArea();
}).observe(map.getContainer());

const places = L.layerGroup().addTo(map);
for (const [name, lat, lng] of [
  ['Rawtenstall',53.701,-2.288], ['Rochdale',53.616,-2.158],
  ['Bolton',53.579,-2.429], ['Bury',53.593,-2.298],
  ['Oldham',53.541,-2.113], ['Manchester',53.48,-2.242]
]) {
  L.circleMarker([lat,lng], {radius:3, color:purple, fillOpacity:1, interactive:false})
    .bindTooltip(name,{permanent:true, direction:'top', offset:[0,-3]}).addTo(places);
}
const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
  attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom:19
});
tiles.on('load', () => {
  const visible = [...map.getContainer().querySelectorAll('.leaflet-tile')];
  const loaded = visible.length && visible.every(tile => tile.naturalWidth);
  if (loaded) places.remove();
  else places.addTo(map);
});
tiles.addTo(map);
