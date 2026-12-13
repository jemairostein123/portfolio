const url = "https://api.open-meteo.com/v1/forecast?latitude=51.22&longitude=4.40&current=temperature_2m,wind_speed_10m&timezone=Europe%2FBrussels";
const kopie = document.getElementById("weer-sjabloon").content.cloneNode(true);

fetch(url)
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(response.status);
        }
    })
    .then(data => {
        const nu = data.current;
        const eenheid = data.current_units;

        kopie.querySelector('[data-veld="temperatuur"]').textContent = nu.temperature_2m + " " + eenheid.temperature_2m;
        kopie.querySelector('[data-veld="wind"]').textContent = "Wind: " + nu.wind_speed_10m + " " + eenheid.wind_speed_10m;

        document.getElementById("weer").append(kopie);
        document.getElementById("weer-melding").textContent = "";
    })
    .catch(fout => {
        document.getElementById("weer-melding")
        console.error("Fout bij het ophalen: " + fout);
});
