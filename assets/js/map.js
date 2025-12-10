map = L.map('map', {
 center: [-11.866956651915443, -77.07789218184823],
 zoom: 18,
 minZoom: 10,
 maxZoom: 20,
});
var basemapOSM = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
 attribution: '&copy; <ahref="http://osm.org/copyright"> OpenStreetMap</a> contributor'
});
basemapOSM.addTo(map);

var googleSat = L.tileLayer('https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {maxZoom: 18, subdomains:['mt0','mt1','mt2','mt3'] });
googleSat.addTo(map);

var googleTerrain = L.tileLayer('https://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', {maxZoom: 18, subdomains:['mt0','mt1','mt2','mt3'] });
googleTerrain.addTo(map);

var googleHybrid = L.tileLayer('https://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}', {maxZoom: 18, subdomains:['mt0','mt1','mt2','mt3'] });
googleHybrid.addTo(map);

var googleStreets = L.tileLayer('https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {maxZoom: 18, subdomains:['mt0','mt1','mt2','mt3'] });
googleStreets.addTo(map);

var bancos = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_puente_piedra/wms?", {
 layers: "webgis_puente_piedra:bancos en puente_piedra", //gisweb:bancos
 format: 'image/png',
 transparent: true,
 version: '1.1.1',
 attribution: "SENCICO"
});
bancos.addTo(map);

var colegios = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_puente_piedra/wms?", {
 layers: "webgis_puente_piedra:colegios en puente_piedra", //gisweb:colegios
 format: 'image/png',
 transparent: true,
 version: '1.1.1',
 attribution: "SENCICO"
});
colegios.addTo(map);

var comida_rapida = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_puente_piedra/wms?", {
 layers: "webgis_puente_piedra:comida rapida en puente_piedra", //gisweb:comida rapida
 format: 'image/png',
 transparent: true,
 version: '1.1.1',
 attribution: "SENCICO"
});
comida_rapida.addTo(map);

var estacion_de_servicios = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_puente_piedra/wms?", {
 layers: "webgis_puente_piedra:estacion de servicios en puente_piedra", //gisweb:estacion de servicios
 format: 'image/png',
 transparent: true,
 version: '1.1.1',
 attribution: "SENCICO"
});
estacion_de_servicios.addTo(map);

var farmacias = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_puente_piedra/wms?", {
 layers: "webgis_puente_piedra:farmacias puente_piedra", //gisweb:farmacias
 format: 'image/png',
 transparent: true,
 version: '1.1.1',
 attribution: "SENCICO"
});
farmacias.addTo(map);

var hospitales = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_puente_piedra/wms?", {
 layers: "webgis_puente_piedra:hospitales en puente_piedra", //gisweb:hospitales
 format: 'image/png',
 transparent: true,
 version: '1.1.1',
 attribution: "SENCICO"
});
hospitales.addTo(map);

var hoteles = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_puente_piedra/wms?", {
 layers: "webgis_puente_piedra:hoteles en puente_piedra", //gisweb:hoteles
 format: 'image/png',
 transparent: true,
 version: '1.1.1',
 attribution: "SENCICO"
});
hoteles.addTo(map);

var restaurantes = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_puente_piedra/wms?", {
 layers: "webgis_puente_piedra:restaurantes en puente_piedra", //gisweb:restaurantes
 format: 'image/png',
 transparent: true,
 version: '1.1.1',
 attribution: "SENCICO"
});
restaurantes.addTo(map);

var supermercados = L.tileLayer.wms("http://localhost:8080/geoserver/webgis_puente_piedra/wms?", {
 layers: "webgis_puente_piedra:supermercados en puente_piedra", //gisweb:supermercados
 format: 'image/png',
 transparent: true,
 version: '1.1.1',
 attribution: "SENCICO"
});
supermercados.addTo(map);

baseMaps = {
 "OSM": basemapOSM,
 "Satellite": googleSat,
 "Terrain": googleTerrain,
 "Hybrid": googleHybrid,
 "Streets": googleStreets
};

var overlayMaps = {
 "Bancos": bancos,
 "Colegios": colegios,
 "Comida_rapida": comida_rapida,
 "Estacion_de_servicios": estacion_de_servicios,
 "Farmacias": farmacias,
 "Hospitales": hospitales,
 "Hoteles": hoteles,
 "Restaurantes": restaurantes,
 "Supermercados": supermercados
};
L.control.layers(baseMaps, overlayMaps,{
 position: 'topright', // 'topleft', 'bottomleft', 'bottomright'
 collapsed: false // true
}).addTo(map);

L.control.scale({imperial: false}).addTo(map);

