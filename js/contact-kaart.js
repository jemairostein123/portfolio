const kaart = L.map("kaart").setView([51.16468822554966, 4.386604718853107], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const logo = L.icon({
    iconUrl: "/Portfolio/icon.svg",
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});

//L.marker([51.16468822554966, 4.386604718853107]).addTo(kaart).bindPopup("Wilrijk, Antwerpen");
L.marker([51.16468822554966,  4.386604718853107], { icon: logo, alt: "Wilrijk", title: "Wilrijk, Antwerpen" })
    .addTo(kaart)
    .bindPopup("Wilrijk, Antwerpen");